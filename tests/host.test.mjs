import test, { after } from 'node:test'
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import fsp from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

let currentWorkspace = ''
let currentRoots = null
let api
const temporaryRoots = []

async function versionOf(file) {
  const content = await fsp.readFile(file)
  return crypto.createHash('sha256').update(content).digest('hex')
}

function makeFs() {
  const resolve = async (input, options = {}) => {
    const absolute = path.resolve(options.cwd ?? currentWorkspace, input)
    return { abs: absolute, targetKey: absolute }
  }
  const typeOf = stats => stats.isDirectory() ? 'directory' : stats.isFile() ? 'file' : 'other'
  return {
    resolve,
    contains: (root, target) => target.abs === root.abs || target.abs.startsWith(`${root.abs}${path.sep}`),
    processPath: target => target.abs,
    stat: async target => {
      try {
        const stats = await fsp.stat(target.abs)
        return { type: typeOf(stats), size: stats.size, version: stats.isFile() ? await versionOf(target.abs) : '' }
      } catch (error) {
        if (error.code === 'ENOENT') return undefined
        throw error
      }
    },
    lstat: async (input, options = {}) => {
      try {
        const stats = await fsp.lstat(path.resolve(options.cwd ?? currentWorkspace, input))
        return { type: stats.isSymbolicLink() ? 'symlink' : typeOf(stats) }
      } catch (error) {
        if (error.code === 'ENOENT') return undefined
        throw error
      }
    },
    readText: target => fsp.readFile(target.abs, 'utf8'),
    writeText: async (target, content, options = {}) => {
      if (options.kind === 'replaceIfVersion') {
        const current = await versionOf(target.abs).catch(() => undefined)
        if (current !== options.version) {
          const error = new Error('stale version')
          error.code = 'FS_STALE_VERSION'
          throw error
        }
      }
      await fsp.writeFile(target.abs, content)
      return { version: await versionOf(target.abs) }
    },
  }
}

const ctx = {
  effect: effect => effect(),
  fs: makeFs(),
  workspaceFiles: {
    scopeOf: async sessionId => sessionId === 's1'
      ? { sessionId, roots: currentRoots ?? [{ host: { kind: 'local' }, rootDir: currentWorkspace }] }
      : undefined,
  },
  provide: (_serviceKey, service) => {
    api = service
    return () => {}
  },
}

const plugin = await import('../index.js')
plugin.apply(ctx)

after(async () => {
  await Promise.all(temporaryRoots.map(root => fsp.rm(root, { recursive: true, force: true })))
})

async function workspace(files = {}) {
  const root = await fsp.mkdtemp(path.join(os.tmpdir(), 'workspace-md-test-'))
  temporaryRoots.push(root)
  currentWorkspace = root
  currentRoots = null
  for (const [relative, spec] of Object.entries(files)) {
    const absolute = path.join(root, relative)
    await fsp.mkdir(path.dirname(absolute), { recursive: true })
    if (spec?.directory) await fsp.mkdir(absolute, { recursive: true })
    else if (spec?.symlink !== undefined) await fsp.symlink(spec.symlink, absolute)
    else await fsp.writeFile(absolute, spec ?? '')
  }
  return root
}

const relative = (root, file) => path.relative(root, file)
const codeOf = result => result.ok ? undefined : result.code

test('workspaceInfo returns the Session workspace', async () => {
  const root = await workspace()
  const result = await api.workspaceInfo('s1')
  assert.equal(result.ok, true)
  assert.equal(result.value.root, root)
  assert.equal(result.value.sessionId, 's1')
  assert.equal(codeOf(await api.workspaceInfo('unknown')), 'workspace-md/no-workspace')
  assert.equal(codeOf(await api.workspaceInfo('')), 'workspace-md/bad-request')
})

test('workspaceFileScope roots govern containment and ignore remote-only roots', async () => {
  const root = await workspace({ 'note.md': '# root\n' })
  const extra = await fsp.mkdtemp(path.join(os.tmpdir(), 'workspace-md-extra-'))
  temporaryRoots.push(extra)
  await fsp.writeFile(path.join(extra, 'extra.md'), '# extra\n')
  currentRoots = [
    { host: { kind: 'local' }, rootDir: root },
    { host: { kind: 'local' }, rootDir: extra },
  ]

  const info = await api.workspaceInfo('s1')
  assert.deepEqual(info.value.roots, [root, extra])
  const loaded = await api.readMarkdown('s1', path.join(extra, 'extra.md'))
  assert.equal(loaded.ok, true)
  assert.equal(loaded.value.text, '# extra\n')
  assert.equal(loaded.value.root, extra)

  currentRoots = [{ host: { kind: 'exec-host', id: 'ssh:example' }, rootDir: '/remote' }]
  const remoteOnly = await api.workspaceInfo('s1')
  assert.equal(remoteOnly.ok, false)
  assert.equal(codeOf(remoteOnly), 'workspace-md/no-workspace')
})

test('readMarkdown reads Markdown with an opaque version and rejects other paths', async () => {
  const root = await workspace({ 'note.md': '# 标题\n', 'plain.txt': 'x', 'folder/.keep': '' })
  const result = await api.readMarkdown('s1', 'note.md')
  assert.equal(result.ok, true)
  assert.equal(result.value.text, '# 标题\n')
  assert.equal(result.value.absolutePath, path.join(root, 'note.md'))
  assert.equal(result.value.root, root)
  assert.match(result.value.version, /^[a-f0-9]{64}$/u)

  assert.equal(codeOf(await api.readMarkdown('s1', 'missing.md')), 'workspace-md/not-found')
  assert.equal(codeOf(await api.readMarkdown('s1', 'plain.txt')), 'workspace-md/not-markdown')
  assert.equal(codeOf(await api.readMarkdown('s1', 'folder')), 'workspace-md/not-file')
  assert.equal(codeOf(await api.readMarkdown('s1', '../outside.md')), 'workspace-md/outside-workspace')
})

test('saveMarkdown writes, bumps the version, and reports conflicts', async () => {
  const root = await workspace({ 'note.md': 'first\n' })
  const loaded = await api.readMarkdown('s1', 'note.md')
  const saved = await api.saveMarkdown('s1', 'note.md', 'second\n', loaded.value.version)
  assert.equal(saved.ok, true)
  assert.notEqual(saved.value.version, loaded.value.version)
  assert.equal(await fsp.readFile(path.join(root, 'note.md'), 'utf8'), 'second\n')

  const stale = await api.saveMarkdown('s1', 'note.md', 'third\n', loaded.value.version)
  assert.equal(codeOf(stale), 'workspace-md/conflict')
  assert.equal(await fsp.readFile(path.join(root, 'note.md'), 'utf8'), 'second\n')

  assert.equal(codeOf(await api.saveMarkdown('s1', 'note.md', 'x', '')), 'workspace-md/bad-request')
  assert.equal(codeOf(await api.saveMarkdown('s1', 'note.md', 3, loaded.value.version)), 'workspace-md/bad-request')
  assert.equal(codeOf(await api.saveMarkdown('s1', 'plain.txt', 'x', loaded.value.version)), 'workspace-md/not-markdown')
})

test('createDirectory creates one folder and validates names and parents', async () => {
  const root = await workspace({ 'alpha/.keep': '', 'file.md': '' })
  const created = await api.createDirectory('s1', root, '新文件夹')
  assert.equal(created.ok, true)
  assert.equal(created.value.name, '新文件夹')
  assert.equal(await fsp.stat(path.join(root, '新文件夹')).then(s => s.isDirectory()), true)
  assert.equal(codeOf(await api.createDirectory('s1', root, '新文件夹')), 'workspace-md/exists')
  assert.equal(codeOf(await api.createDirectory('s1', root, 'a/b')), 'workspace-md/name-invalid')
  assert.equal(codeOf(await api.createDirectory('s1', root, '..')), 'workspace-md/name-invalid')
  assert.equal(codeOf(await api.createDirectory('s1', root, 'x:y')), 'workspace-md/name-invalid')
  assert.equal(codeOf(await api.createDirectory('s1', 'file.md', 'child')), 'workspace-md/not-directory')
  assert.equal(codeOf(await api.createDirectory('s1', 'missing', 'child')), 'workspace-md/not-found')
})

test('createFile creates only Markdown files and never overwrites', async () => {
  const root = await workspace({ 'alpha/.keep': '' })
  const created = await api.createFile('s1', 'alpha', 'new.md')
  assert.equal(created.ok, true)
  assert.equal(created.value.name, 'new.md')
  assert.equal(await fsp.readFile(path.join(root, 'alpha', 'new.md'), 'utf8'), '')
  assert.equal(codeOf(await api.createFile('s1', 'alpha', 'new.md')), 'workspace-md/exists')
  assert.equal(codeOf(await api.createFile('s1', 'alpha', 'run.sh')), 'workspace-md/not-markdown')
  assert.equal(codeOf(await api.createFile('s1', 'alpha', 'bad/name.md')), 'workspace-md/name-invalid')
  assert.equal(codeOf(await api.createFile('s1', 'missing', 'new.md')), 'workspace-md/not-found')
})

test('renameDirectory renames, keeps a same-name request idempotent, and guards conflicts', async () => {
  const root = await workspace({ 'one/.keep': '', 'two/.keep': '' })
  const renamed = await api.renameDirectory('s1', 'one', 'renamed')
  assert.equal(renamed.ok, true)
  assert.equal(await fsp.stat(path.join(root, 'renamed')).then(s => s.isDirectory()), true)
  assert.equal(await fsp.stat(path.join(root, 'one')).then(() => true).catch(() => false), false)

  const same = await api.renameDirectory('s1', 'renamed', 'renamed')
  assert.equal(same.ok, true)
  assert.equal(same.value.unchanged, true)
  assert.equal(codeOf(await api.renameDirectory('s1', 'renamed', 'two')), 'workspace-md/exists')
  assert.equal(codeOf(await api.renameDirectory('s1', 'renamed', 'a\\b')), 'workspace-md/name-invalid')
  assert.equal(codeOf(await api.renameDirectory('s1', 'missing', 'x')), 'workspace-md/not-found')
  assert.equal(codeOf(await api.renameDirectory('s1', root, 'x')), 'workspace-md/protected-root')
})

test('moveDirectory moves into another folder and refuses self/conflicts', async () => {
  const root = await workspace({ 'a/source/.keep': '', 'a/source/nested/.keep': '', 'b/.keep': '' })
  const moved = await api.moveDirectory('s1', 'a/source', 'b')
  assert.equal(moved.ok, true)
  assert.equal(await fsp.stat(path.join(root, 'b', 'source')).then(s => s.isDirectory()), true)
  assert.equal(await fsp.stat(path.join(root, 'a', 'source')).then(() => true).catch(() => false), false)

  const same = await api.moveDirectory('s1', 'b/source', 'b')
  assert.equal(same.ok, true)
  assert.equal(same.value.unchanged, true)

  await fsp.mkdir(path.join(root, 'b', 'source', 'target'), { recursive: true })
  assert.equal(codeOf(await api.moveDirectory('s1', 'b/source', 'b/source/target')), 'workspace-md/into-self')
  await fsp.mkdir(path.join(root, 'a', 'other'))
  await fsp.mkdir(path.join(root, 'b', 'other'))
  await fsp.writeFile(path.join(root, 'b', 'other', 'blocker'), 'x')
  assert.equal(codeOf(await api.moveDirectory('s1', 'a/other', 'b')), 'workspace-md/exists')
  assert.equal(codeOf(await api.moveDirectory('s1', root, 'a')), 'workspace-md/protected-root')
})

test('deleteDirectory recursively removes only the selected folder', async () => {
  const root = await workspace({ 'gone/child/file.txt': 'x', 'keep/.keep': '' })
  const deleted = await api.deleteDirectory('s1', 'gone')
  assert.equal(deleted.ok, true)
  assert.equal(await fsp.stat(path.join(root, 'gone')).then(() => true).catch(() => false), false)
  assert.equal(await fsp.stat(path.join(root, 'keep')).then(s => s.isDirectory()), true)
  assert.equal(codeOf(await api.deleteDirectory('s1', 'gone')), 'workspace-md/not-found')
  assert.equal(codeOf(await api.deleteDirectory('s1', root)), 'workspace-md/protected-root')
})

test('renameFile, moveFile, and deleteFile handle one regular file', async () => {
  const root = await workspace({ 'dir/note.md': 'note', 'target/.keep': '' })
  const renamed = await api.renameFile('s1', 'dir/note.md', 'renamed.md')
  assert.equal(renamed.ok, true)
  assert.equal(await fsp.readFile(path.join(root, 'dir', 'renamed.md'), 'utf8'), 'note')
  const same = await api.renameFile('s1', 'dir/renamed.md', 'renamed.md')
  assert.equal(same.ok, true)
  assert.equal(same.value.unchanged, true)
  await fsp.writeFile(path.join(root, 'dir', 'other.md'), 'x')
  assert.equal(codeOf(await api.renameFile('s1', 'dir/renamed.md', 'other.md')), 'workspace-md/exists')
  assert.equal(codeOf(await api.renameFile('s1', 'dir/missing.md', 'x.md')), 'workspace-md/not-found')

  const moved = await api.moveFile('s1', 'dir/renamed.md', 'target')
  assert.equal(moved.ok, true)
  assert.equal(await fsp.readFile(path.join(root, 'target', 'renamed.md'), 'utf8'), 'note')
  const sameMove = await api.moveFile('s1', 'target/renamed.md', 'target')
  assert.equal(sameMove.ok, true)
  assert.equal(sameMove.value.unchanged, true)
  await fsp.writeFile(path.join(root, 'target', 'blocker'), 'x')
  await fsp.writeFile(path.join(root, 'dir', 'blocker'), 'x')
  // A file move only conflicts on the same basename; source and target basename are both `blocker`.
  assert.equal(codeOf(await api.moveFile('s1', 'dir/blocker', 'target')), 'workspace-md/exists')

  const deleted = await api.deleteFile('s1', 'target/renamed.md')
  assert.equal(deleted.ok, true)
  assert.equal(await fsp.stat(path.join(root, 'target', 'renamed.md')).then(() => true).catch(() => false), false)
  assert.equal(codeOf(await api.deleteFile('s1', 'target/renamed.md')), 'workspace-md/not-found')
  assert.equal(codeOf(await api.deleteFile('s1', 'target')), 'workspace-md/not-file')
})

test('symbolic links are refused for rename, move, and delete', async () => {
  const root = await workspace({ 'real/.keep': '', 'file.txt': 'x' })
  await fsp.symlink(path.join(root, 'real'), path.join(root, 'linkdir'))
  assert.equal(codeOf(await api.renameDirectory('s1', 'linkdir', 'renamed')), 'workspace-md/symlink')
  assert.equal(codeOf(await api.deleteDirectory('s1', 'linkdir')), 'workspace-md/symlink')
  await fsp.symlink(path.join(root, 'file.txt'), path.join(root, 'linkfile'))
  assert.equal(codeOf(await api.deleteFile('s1', 'linkfile')), 'workspace-md/symlink')
  assert.equal(codeOf(await api.renameFile('s1', 'linkfile', 'renamed.txt')), 'workspace-md/symlink')
})

test('all public service methods are exposed through the Remote descriptor', () => {
  const descriptor = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(api), '@deepseek-ai/dsh-typert-protocol/remote-methods')
  const methods = descriptor.value.methods.map(item => item.method).sort()
  assert.deepEqual(methods, [
    'createDirectory', 'createFile', 'deleteDirectory', 'deleteFile', 'moveDirectory',
    'moveFile', 'readMarkdown', 'renameDirectory', 'renameFile', 'saveMarkdown', 'workspaceInfo',
  ])
})
