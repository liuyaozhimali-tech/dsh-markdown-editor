/**
 * Host half of the workspace Markdown editor.
 *
 * The Client owns the visual editor and its local document state. This service
 * owns the workspace filesystem operations: read a Markdown file, save it with
 * a version check, and create, rename, move, or delete folders. It is a
 * source-mode Typert Remote service, so the Client calls it through the shared
 * authenticated `/api` RPC carrier rather than bundling Host dependencies.
 *
 * Expected failures are returned in the `{ ok: false, code, message }` value
 * envelope. That keeps the package self-contained (only Node's built-in fs is
 * imported) while still giving the Client stable codes for conflict handling.
 */
import { mkdir as mkdirHostPath, rename as renameHostPath, rm as rmHostPath, writeFile as writeFileHostPath } from 'node:fs/promises'
import { basename as basenameHostPath, dirname as dirnameHostPath } from 'node:path'

const REMOTE_METHOD_DESCRIPTOR = '@deepseek-ai/dsh-typert-protocol/remote-methods'
const MAX_MARKDOWN_BYTES = 4 * 1024 * 1024
const SERVICE_KEY = 'workspaceMarkdownEditor'

function errorText(error) {
  return error instanceof Error ? error.message : String(error)
}

function fail(code, message, details = {}) {
  const error = new Error(message)
  error.code = code
  error.details = details
  error.workspaceMarkdown = true
  return error
}

async function respond(fallbackCode, details, operation) {
  try {
    return { ok: true, value: await operation() }
  } catch (error) {
    return {
      ok: false,
      code: error !== null && typeof error === 'object' && error.workspaceMarkdown === true
        ? error.code
        : fallbackCode,
      message: errorText(error),
      details: error !== null && typeof error === 'object' && error.details !== undefined
        ? error.details
        : details,
    }
  }
}

function checkName(name) {
  if (typeof name !== 'string') return false
  if (name.trim() === '' || name !== name.trim()) return false
  if (name === '.' || name === '..') return false
  if (/[\\/:\u0000-\u001f\u007f]/.test(name)) return false
  return true
}

/** Return the local directories this Session is allowed to edit. */
function localRootDirs(scope) {
  const dirs = []
  for (const binding of Array.isArray(scope?.roots) ? scope.roots : []) {
    if (binding?.host?.kind === 'local' && typeof binding.rootDir === 'string' && binding.rootDir !== '') {
      dirs.push(binding.rootDir)
    }
  }
  return [...new Set(dirs)]
}

/** Plain Host object backing the workspaceMarkdownEditor Remote namespace. */
class WorkspaceMarkdownApi {
  constructor(ctx) {
    this.ctx = ctx
  }

  /**
   * Resolve the Session workspace and one canonical target inside it.
   * Escaping the workspace, including through a symbolic link, is refused.
   */
  async locate(sessionId, path, signal) {
    if (typeof sessionId !== 'string' || sessionId === '') {
      throw fail('workspace-md/bad-request', 'sessionId must be a non-empty string', {})
    }
    if (typeof path !== 'string' || path === '') {
      throw fail('workspace-md/bad-request', 'path must be a non-empty string', {})
    }
    const scope = await this.ctx.workspaceFiles.scopeOf(sessionId, signal)
    if (scope === undefined) {
      throw fail('workspace-md/no-workspace', 'This Session has no workspace.', { sessionId })
    }
    const rootDirs = localRootDirs(scope)
    if (rootDirs.length === 0) {
      throw fail('workspace-md/no-workspace', 'This Session has no local workspace.', { sessionId })
    }
    const roots = await Promise.all(rootDirs.map(rootDir => this.ctx.fs.resolve(rootDir, { signal })))
    const target = await this.ctx.fs.resolve(path, { cwd: rootDirs[0], signal })
    const root = roots.find(candidate => this.ctx.fs.contains(candidate, target))
    if (root === undefined) {
      throw fail('workspace-md/outside-workspace', 'That path is outside this workspace.', { path })
    }
    return { scope, root, roots, target }
  }

  /**
   * Read one Markdown file and return its current version token.
   * @param sessionId - Session whose workspace resolves a relative path.
   * @param path - Absolute or workspace-relative path.
   * @param signal - Caller cancellation.
   */
  async readMarkdown(sessionId, path, signal) {
    return respond('workspace-md/read-failed', { path }, async () => {
      const { root, target } = await this.locate(sessionId, path, signal)
      const info = await this.ctx.fs.stat(target, signal)
      if (info === undefined) {
        throw fail('workspace-md/not-found', 'The Markdown file does not exist.', { path })
      }
      if (info.type !== 'file') {
        throw fail('workspace-md/not-file', 'That path is not a regular file.', { path })
      }
      if (info.size !== undefined && info.size > MAX_MARKDOWN_BYTES) {
        throw fail('workspace-md/too-large', `Markdown files larger than ${MAX_MARKDOWN_BYTES} bytes are not edited here.`, { path })
      }
      if (!/\.(md|markdown)$/iu.test(this.ctx.fs.processPath(target))) {
        throw fail('workspace-md/not-markdown', 'Only .md and .markdown files open in the visual editor.', { path })
      }
      const text = await this.ctx.fs.readText(target, signal)
      return {
        text,
        version: info.version,
        absolutePath: this.ctx.fs.processPath(target),
        root: this.ctx.fs.processPath(root),
      }
    })
  }

  /**
   * Save one Markdown file only when its version still matches the editor's
   * loaded snapshot. The write goes through the composed filesystem's
   * workspace-write policy and atomic replace path.
   */
  async saveMarkdown(sessionId, path, content, expectedVersion, signal) {
    return respond('workspace-md/save-failed', { path }, async () => {
      if (typeof content !== 'string') {
        throw fail('workspace-md/bad-request', 'content must be a string', {})
      }
      if (typeof expectedVersion !== 'string' || expectedVersion === '') {
        throw fail('workspace-md/bad-request', 'expectedVersion is required for a version-checked save', {})
      }
      if (Buffer.byteLength(content, 'utf8') > MAX_MARKDOWN_BYTES) {
        throw fail('workspace-md/too-large', `Markdown files larger than ${MAX_MARKDOWN_BYTES} bytes are not saved here.`, { path })
      }
      const { root, target } = await this.locate(sessionId, path, signal)
      if (!/\.(md|markdown)$/iu.test(this.ctx.fs.processPath(target))) {
        throw fail('workspace-md/not-markdown', 'Only .md and .markdown files open in the visual editor.', { path })
      }
      const info = await this.ctx.fs.stat(target, signal)
      if (info === undefined) {
        throw fail('workspace-md/not-found', 'The Markdown file no longer exists.', { path })
      }
      if (info.type !== 'file') {
        throw fail('workspace-md/not-file', 'That path is not a regular file.', { path })
      }
      if (info.version !== expectedVersion) {
        throw fail('workspace-md/conflict', 'The file changed on disk after the editor loaded it.', {
          path,
          currentVersion: info.version,
        })
      }
      try {
        const outcome = await this.ctx.fs.writeText(
          target,
          content,
          { kind: 'replaceIfVersion', version: expectedVersion },
          signal,
          { mode: 'workspace-write', workspaceRoot: this.ctx.fs.processPath(root), sessionId },
        )
        return { version: outcome.version }
      } catch (error) {
        if (error !== null && typeof error === 'object' && error.code === 'FS_STALE_VERSION') {
          throw fail('workspace-md/conflict', 'The file changed on disk before this save completed.', { path })
        }
        throw fail('workspace-md/save-failed', errorText(error), { path })
      }
    })
  }

  /**
   * Create one child directory directly under an existing workspace directory.
   * The directory must not already exist; no recursive path is accepted.
   */
  async createDirectory(sessionId, parentPath, name, signal) {
    return respond('workspace-md/mkdir-failed', { name }, async () => {
      if (!checkName(name)) {
        throw fail('workspace-md/name-invalid', 'Enter one folder name without slashes or colons.', { name })
      }
      const { scope, root, target: parent } = await this.locate(sessionId, parentPath, signal)
      const parentInfo = await this.ctx.fs.stat(parent, signal)
      if (parentInfo === undefined) {
        throw fail('workspace-md/not-found', 'The parent directory no longer exists.', { path: parentPath })
      }
      if (parentInfo.type !== 'directory') {
        throw fail('workspace-md/not-directory', 'The parent path is not a directory.', { path: parentPath })
      }
      const parentHostPath = this.ctx.fs.processPath(parent)
      const child = await this.ctx.fs.resolve(name, { cwd: parentHostPath, signal })
      if (!this.ctx.fs.contains(root, child)) {
        throw fail('workspace-md/outside-workspace', 'That folder would be outside this workspace.', { name })
      }
      if (await this.ctx.fs.stat(child, signal) !== undefined) {
        throw fail('workspace-md/exists', 'A file or folder with that name already exists.', { name })
      }
      const childHostPath = this.ctx.fs.processPath(child)
      try {
        await mkdirHostPath(childHostPath)
      } catch (error) {
        if (error !== null && typeof error === 'object' && error.code === 'EEXIST') {
          throw fail('workspace-md/exists', 'A file or folder with that name already exists.', { name })
        }
        throw fail('workspace-md/mkdir-failed', errorText(error), { name })
      }
      return {
        path: childHostPath,
        name,
        parent: parentHostPath,
        root: this.ctx.fs.processPath(root),
        sessionId,
        workspaceRoot: this.ctx.fs.processPath(root),
      }
    })
  }

  /**
   * Return the Session workspace root. The Client uses it to keep workspace
   * root protection out of the folder context menu.
   */
  async workspaceInfo(sessionId, signal) {
    return respond('workspace-md/info-failed', { sessionId }, async () => {
      if (typeof sessionId !== 'string' || sessionId === '') {
        throw fail('workspace-md/bad-request', 'sessionId must be a non-empty string', {})
      }
      const scope = await this.ctx.workspaceFiles.scopeOf(sessionId, signal)
      if (scope === undefined) {
        throw fail('workspace-md/no-workspace', 'This Session has no workspace.', { sessionId })
      }
      const rootDirs = localRootDirs(scope)
      if (rootDirs.length === 0) {
        throw fail('workspace-md/no-workspace', 'This Session has no local workspace.', { sessionId })
      }
      return { root: rootDirs[0], roots: rootDirs, sessionId }
    })
  }

  /** Resolve a user-managed directory, refusing the workspace root and links. */
  async locateDirectory(sessionId, path, signal) {
    const located = await this.locate(sessionId, path, signal)
    const info = await this.ctx.fs.stat(located.target, signal)
    if (info === undefined) {
      throw fail('workspace-md/not-found', 'The folder does not exist.', { path })
    }
    if (info.type !== 'directory') {
      throw fail('workspace-md/not-directory', 'That path is not a folder.', { path })
    }
    if (located.roots.some(root => root.targetKey === located.target.targetKey)) {
      throw fail('workspace-md/protected-root', 'The workspace root cannot be changed here.', { path })
    }
    const link = await this.ctx.fs.lstat(path, { cwd: this.ctx.fs.processPath(located.root) }, signal)
    if (link !== undefined && link.type === 'symlink') {
      throw fail('workspace-md/symlink', 'Symbolic links are not moved, renamed, or deleted here.', { path })
    }
    return located
  }

  /** Resolve one user-managed file inside the workspace, refusing links. */
  async locateFile(sessionId, path, signal) {
    const located = await this.locate(sessionId, path, signal)
    const info = await this.ctx.fs.stat(located.target, signal)
    if (info === undefined) {
      throw fail('workspace-md/not-found', 'The file does not exist.', { path })
    }
    if (info.type !== 'file') {
      throw fail('workspace-md/not-file', 'That path is not a regular file.', { path })
    }
    const link = await this.ctx.fs.lstat(path, { cwd: this.ctx.fs.processPath(located.root) }, signal)
    if (link !== undefined && link.type === 'symlink') {
      throw fail('workspace-md/symlink', 'Symbolic links are not moved, renamed, or deleted here.', { path })
    }
    return located
  }

  /** Create one empty Markdown file under an existing workspace directory. */
  async createFile(sessionId, parentPath, name, signal) {
    return respond('workspace-md/create-file-failed', { parentPath, name }, async () => {
      if (!checkName(name)) {
        throw fail('workspace-md/name-invalid', 'Enter one file name without slashes or colons.', { name })
      }
      if (!/\.(md|markdown)$/iu.test(name)) {
        throw fail('workspace-md/not-markdown', 'Only Markdown files can be created here.', { name })
      }
      const { root, target: parent } = await this.locate(sessionId, parentPath, signal)
      const parentInfo = await this.ctx.fs.stat(parent, signal)
      if (parentInfo === undefined) {
        throw fail('workspace-md/not-found', 'The parent directory no longer exists.', { path: parentPath })
      }
      if (parentInfo.type !== 'directory') {
        throw fail('workspace-md/not-directory', 'The parent path is not a folder.', { path: parentPath })
      }
      const parentHostPath = this.ctx.fs.processPath(parent)
      const destination = await this.ctx.fs.resolve(name, { cwd: parentHostPath, signal })
      if (!this.ctx.fs.contains(root, destination)) {
        throw fail('workspace-md/outside-workspace', 'That file would be outside this workspace.', { name })
      }
      if (await this.ctx.fs.lstat(name, { cwd: parentHostPath }, signal) !== undefined) {
        throw fail('workspace-md/exists', 'A file or folder with that name already exists.', { name })
      }
      const destinationHostPath = this.ctx.fs.processPath(destination)
      try {
        await writeFileHostPath(destinationHostPath, '', { flag: 'wx' })
      } catch (error) {
        if (error !== null && typeof error === 'object' && error.code === 'EEXIST') {
          throw fail('workspace-md/exists', 'A file or folder with that name already exists.', { name })
        }
        throw fail('workspace-md/create-file-failed', errorText(error), { name })
      }
      return { path: destinationHostPath, name, parent: parentHostPath }
    })
  }

  /** Rename one directory inside its current parent. */
  async renameDirectory(sessionId, path, name, signal) {
    return respond('workspace-md/rename-failed', { path, name }, async () => {
      if (!checkName(name)) {
        throw fail('workspace-md/name-invalid', 'Enter one folder name without slashes or colons.', { name })
      }
      const { scope, root, target: source } = await this.locateDirectory(sessionId, path, signal)
      const sourceHostPath = this.ctx.fs.processPath(source)
      const parentHostPath = dirnameHostPath(sourceHostPath)
      const destination = await this.ctx.fs.resolve(name, { cwd: parentHostPath, signal })
      if (!this.ctx.fs.contains(root, destination)) {
        throw fail('workspace-md/outside-workspace', 'That folder would be outside this workspace.', { name })
      }
      if (destination.targetKey === source.targetKey) {
        return { path: sourceHostPath, name, parent: parentHostPath, unchanged: true }
      }
      if (await this.ctx.fs.lstat(name, { cwd: parentHostPath }, signal) !== undefined) {
        throw fail('workspace-md/exists', 'A file or folder with that name already exists.', { name })
      }
      const destinationHostPath = this.ctx.fs.processPath(destination)
      try {
        await renameHostPath(sourceHostPath, destinationHostPath)
      } catch (error) {
        if (error !== null && typeof error === 'object' && error.code === 'EEXIST') {
          throw fail('workspace-md/exists', 'A file or folder with that name already exists.', { name })
        }
        throw fail('workspace-md/rename-failed', errorText(error), { path, name })
      }
      return {
        path: destinationHostPath,
        name,
        parent: parentHostPath,
        root: this.ctx.fs.processPath(root),
        workspaceRoot: this.ctx.fs.processPath(root),
      }
    })
  }

  /** Move one directory under another existing workspace directory. */
  async moveDirectory(sessionId, path, targetParentPath, signal) {
    return respond('workspace-md/move-failed', { path, targetParentPath }, async () => {
      const source = await this.locateDirectory(sessionId, path, signal)
      const { scope, root, target: parent } = await this.locate(sessionId, targetParentPath, signal)
      const parentInfo = await this.ctx.fs.stat(parent, signal)
      if (parentInfo === undefined) {
        throw fail('workspace-md/not-found', 'The destination folder does not exist.', { path: targetParentPath })
      }
      if (parentInfo.type !== 'directory') {
        throw fail('workspace-md/not-directory', 'The destination is not a folder.', { path: targetParentPath })
      }
      if (this.ctx.fs.contains(source.target, parent)) {
        throw fail('workspace-md/into-self', 'A folder cannot be moved inside itself.', { path, targetParentPath })
      }
      const sourceHostPath = this.ctx.fs.processPath(source.target)
      const parentHostPath = this.ctx.fs.processPath(parent)
      const sourceParentHostPath = dirnameHostPath(sourceHostPath)
      if (sourceParentHostPath === parentHostPath) {
        return { path: sourceHostPath, name: basenameHostPath(sourceHostPath), parent: parentHostPath, unchanged: true }
      }
      const name = basenameHostPath(sourceHostPath)
      const destination = await this.ctx.fs.resolve(name, { cwd: parentHostPath, signal })
      if (!this.ctx.fs.contains(root, destination)) {
        throw fail('workspace-md/outside-workspace', 'That folder would be outside this workspace.', { path })
      }
      if (await this.ctx.fs.lstat(name, { cwd: parentHostPath }, signal) !== undefined) {
        throw fail('workspace-md/exists', 'A file or folder with that name already exists.', { name })
      }
      const destinationHostPath = this.ctx.fs.processPath(destination)
      try {
        await renameHostPath(sourceHostPath, destinationHostPath)
      } catch (error) {
        if (error !== null && typeof error === 'object' && error.code === 'EEXIST') {
          throw fail('workspace-md/exists', 'A file or folder with that name already exists.', { name })
        }
        throw fail('workspace-md/move-failed', errorText(error), { path, targetParentPath })
      }
      return {
        path: destinationHostPath,
        name,
        parent: parentHostPath,
        root: this.ctx.fs.processPath(root),
        workspaceRoot: this.ctx.fs.processPath(root),
      }
    })
  }

  /** Recursively delete one directory after the Client's explicit confirmation. */
  async deleteDirectory(sessionId, path, signal) {
    return respond('workspace-md/delete-failed', { path }, async () => {
      const { target } = await this.locateDirectory(sessionId, path, signal)
      const targetHostPath = this.ctx.fs.processPath(target)
      try {
        await rmHostPath(targetHostPath, { recursive: true, force: false })
      } catch (error) {
        throw fail('workspace-md/delete-failed', errorText(error), { path })
      }
      return { path: targetHostPath }
    })
  }

  /** Rename one regular file inside its current parent. */
  async renameFile(sessionId, path, name, signal) {
    return respond('workspace-md/rename-failed', { path, name }, async () => {
      if (!checkName(name)) {
        throw fail('workspace-md/name-invalid', 'Enter one file name without slashes or colons.', { name })
      }
      const { scope, root, target: source } = await this.locateFile(sessionId, path, signal)
      const sourceHostPath = this.ctx.fs.processPath(source)
      const parentHostPath = dirnameHostPath(sourceHostPath)
      const destination = await this.ctx.fs.resolve(name, { cwd: parentHostPath, signal })
      if (!this.ctx.fs.contains(root, destination)) {
        throw fail('workspace-md/outside-workspace', 'That file would be outside this workspace.', { name })
      }
      if (destination.targetKey === source.targetKey) {
        return { path: sourceHostPath, name, parent: parentHostPath, unchanged: true }
      }
      if (await this.ctx.fs.lstat(name, { cwd: parentHostPath }, signal) !== undefined) {
        throw fail('workspace-md/exists', 'A file or folder with that name already exists.', { name })
      }
      const destinationHostPath = this.ctx.fs.processPath(destination)
      try {
        await renameHostPath(sourceHostPath, destinationHostPath)
      } catch (error) {
        if (error !== null && typeof error === 'object' && error.code === 'EEXIST') {
          throw fail('workspace-md/exists', 'A file or folder with that name already exists.', { name })
        }
        throw fail('workspace-md/rename-failed', errorText(error), { path, name })
      }
      return {
        path: destinationHostPath,
        name,
        parent: parentHostPath,
        root: this.ctx.fs.processPath(root),
        workspaceRoot: this.ctx.fs.processPath(root),
      }
    })
  }

  /** Move one regular file under an existing workspace directory. */
  async moveFile(sessionId, path, targetParentPath, signal) {
    return respond('workspace-md/move-failed', { path, targetParentPath }, async () => {
      const source = await this.locateFile(sessionId, path, signal)
      const { root, target: parent } = await this.locate(sessionId, targetParentPath, signal)
      const parentInfo = await this.ctx.fs.stat(parent, signal)
      if (parentInfo === undefined) {
        throw fail('workspace-md/not-found', 'The destination folder does not exist.', { path: targetParentPath })
      }
      if (parentInfo.type !== 'directory') {
        throw fail('workspace-md/not-directory', 'The destination is not a folder.', { path: targetParentPath })
      }
      const sourceHostPath = this.ctx.fs.processPath(source.target)
      const parentHostPath = this.ctx.fs.processPath(parent)
      const sourceParentHostPath = dirnameHostPath(sourceHostPath)
      if (sourceParentHostPath === parentHostPath) {
        return { path: sourceHostPath, name: basenameHostPath(sourceHostPath), parent: parentHostPath, unchanged: true }
      }
      const name = basenameHostPath(sourceHostPath)
      const destination = await this.ctx.fs.resolve(name, { cwd: parentHostPath, signal })
      if (!this.ctx.fs.contains(root, destination)) {
        throw fail('workspace-md/outside-workspace', 'That file would be outside this workspace.', { path })
      }
      if (await this.ctx.fs.lstat(name, { cwd: parentHostPath }, signal) !== undefined) {
        throw fail('workspace-md/exists', 'A file or folder with that name already exists.', { name })
      }
      const destinationHostPath = this.ctx.fs.processPath(destination)
      try {
        await renameHostPath(sourceHostPath, destinationHostPath)
      } catch (error) {
        if (error !== null && typeof error === 'object' && error.code === 'EEXIST') {
          throw fail('workspace-md/exists', 'A file or folder with that name already exists.', { name })
        }
        throw fail('workspace-md/move-failed', errorText(error), { path, targetParentPath })
      }
      return { path: destinationHostPath, name, parent: parentHostPath }
    })
  }

  /** Delete one regular file after the Client's explicit confirmation. */
  async deleteFile(sessionId, path, signal) {
    return respond('workspace-md/delete-failed', { path }, async () => {
      const { target } = await this.locateFile(sessionId, path, signal)
      const targetHostPath = this.ctx.fs.processPath(target)
      try {
        await rmHostPath(targetHostPath, { force: false })
      } catch (error) {
        throw fail('workspace-md/delete-failed', errorText(error), { path })
      }
      return { path: targetHostPath }
    })
  }
}

// The shipped build normally emits this marker from @Remote decorators. A
// locally installed JavaScript bundle writes the same versioned descriptor.
Object.defineProperty(WorkspaceMarkdownApi.prototype, REMOTE_METHOD_DESCRIPTOR, {
  configurable: true,
  value: Object.freeze({
    version: 1,
    methods: Object.freeze([
      { method: 'readMarkdown', invocation: Object.freeze({ kind: 'direct' }) },
      { method: 'saveMarkdown', invocation: Object.freeze({ kind: 'direct' }) },
      { method: 'createDirectory', invocation: Object.freeze({ kind: 'direct' }) },
      { method: 'workspaceInfo', invocation: Object.freeze({ kind: 'direct' }) },
      { method: 'renameDirectory', invocation: Object.freeze({ kind: 'direct' }) },
      { method: 'moveDirectory', invocation: Object.freeze({ kind: 'direct' }) },
      { method: 'deleteDirectory', invocation: Object.freeze({ kind: 'direct' }) },
      { method: 'createFile', invocation: Object.freeze({ kind: 'direct' }) },
      { method: 'renameFile', invocation: Object.freeze({ kind: 'direct' }) },
      { method: 'moveFile', invocation: Object.freeze({ kind: 'direct' }) },
      { method: 'deleteFile', invocation: Object.freeze({ kind: 'direct' }) },
    ]),
  }),
})

export const inject = ['fs', 'workspaceFiles']

/**
 * Register the source-mode Remote service for this Host plugin's lifetime.
 * @param ctx - owning Host context.
 */
export function apply(ctx) {
  const api = new WorkspaceMarkdownApi(ctx)
  const binding = Object.freeze({ service: api, serviceKey: SERVICE_KEY, namespace: SERVICE_KEY })
  Object.defineProperty(api, 'typertRemote', { value: binding, enumerable: true })
  ctx.effect(() => ctx.provide(SERVICE_KEY, api), 'workspace-markdown: Host service')
}
