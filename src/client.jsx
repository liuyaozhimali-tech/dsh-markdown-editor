import React, { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { STYLES } from './styles.js'
import {
  editorHtmlToMarkdown,
  markdownToEditorHtml,
  rebaseMarkdownEdit,
  sanitizeFragment,
  splitFrontmatter,
} from './markdown.js'
import {
  applyMarkdownBackspaceShortcut,
  applyMarkdownEnterShortcut,
  applyMarkdownInputShortcut,
  applyMarkdownListEnterShortcut,
  applyMarkdownListTab,
  applyMarkdownSourceListTab,
  applyMarkdownSourceTaskShortcut,
} from './shortcuts.js'
import {
  currentMermaidTheme,
  createMermaidPreview,
  MERMAID_PREVIEW_ATTRIBUTE,
  MERMAID_SPACER_ATTRIBUTE,
  mermaidSourceOf,
  renderMermaidSvg,
} from './mermaid.js'

const NS = 'workspaceMarkdownEditor'
const SERVICE = 'workspaceMarkdownEditor'
const TAB_KIND = 'workspace-markdown'
const TAB_ID = '@liuyaozhimali-tech/dsh-markdown-editor'
const EMPTY_FORMAT = Object.freeze({
  bold: false, italic: false, strike: false, unordered: false, ordered: false, block: '',
})
const OUTLINE_SELECTOR = 'h1,h2,h3,h4,h5,h6'
const OUTLINE_STORAGE_KEY = 'dsh.workspaceMarkdownEditor.outline.v1'
const mermaidPreviewMeta = new WeakMap()
let mermaidRequestCounter = 0

function isInsideMermaidPreview(node) {
  const element = node?.nodeType === Node.ELEMENT_NODE ? node : node?.parentElement ?? null
  return (element?.closest?.(`[${MERMAID_PREVIEW_ATTRIBUTE}]`) ?? null) !== null
}

function mermaidCodeAfterPreview(preview) {
  const pre = preview.previousElementSibling
  if (pre === null || pre.tagName !== 'PRE') return null
  return pre.querySelector(':scope > code')
}

function isEmptyMermaidSpacer(spacer) {
  return spacer.textContent.replace(/\u200b/gu, '').trim() === ''
    && spacer.querySelector('img,hr') === null
}

function cleanupMermaidSpacers(host) {
  for (const spacer of [...host.querySelectorAll(`[${MERMAID_SPACER_ATTRIBUTE}]`)]) {
    if (!isEmptyMermaidSpacer(spacer)) continue
    const previous = spacer.previousElementSibling
    if (previous?.matches(`[${MERMAID_PREVIEW_ATTRIBUTE}]`) === true && spacer === host.lastElementChild) continue
    spacer.remove()
  }
}

function ensureMermaidTrailingSpacer(host, preview) {
  if (preview.nextElementSibling !== null) return
  const spacer = document.createElement('p')
  spacer.setAttribute(MERMAID_SPACER_ATTRIBUTE, '')
  spacer.appendChild(document.createElement('br'))
  preview.after(spacer)
}

function loadOutlinePreference() {
  try {
    return window.localStorage.getItem(OUTLINE_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

function saveOutlinePreference(open) {
  try {
    window.localStorage.setItem(OUTLINE_STORAGE_KEY, open ? '1' : '0')
  } catch {
    // Storage can be unavailable in a private or embedded context; the toggle still works in this tab.
  }
}

function readOutline(surface) {
  return [...surface.querySelectorAll(OUTLINE_SELECTOR)].map((heading, index) => ({
    index,
    level: Number(heading.tagName.slice(1)),
    text: (heading.textContent ?? '').replace(/\u200b/gu, '').replace(/\s+/gu, ' ').trim(),
  }))
}

function sameOutline(left, right) {
  return left.length === right.length && left.every((item, index) => (
    item.level === right[index].level && item.text === right[index].text
  ))
}

export const inject = ['slots', 'locale', 'sidebarRightTabs', 'sidebarRight', 'connection', 'contextMenus']

const ZH = {
  'type.label': 'Markdown 编辑器',
  'header.reload': '重新载入',
  'header.save': '保存',
  'header.saveTip': '保存（⌘/Ctrl + S）',
  'status.saving': '保存中…',
  'status.unsaved': '未保存',
  'status.saved': '已保存',
  'view.label': '编辑视图',
  'view.split': '编辑+预览',
  'view.source': '编辑',
  'view.preview': '预览',
  'view.rich': '富文本',
  'view.sourceLabel': 'Markdown 源码',
  'view.previewLabel': '渲染预览',
  'view.previewEmpty': '渲染预览会显示在这里',
  'state.loading': '正在读取 Markdown…',
  'state.loadFailed': '无法读取这个 Markdown 文件',
  'state.noFileTitle': '请从工作区文件打开一个 Markdown 文件',
  'state.noFileDetail': '在右侧栏的“工作区文件”页中，点击任意 .md 或 .markdown 文件即可进入可视化编辑。',
  'state.retry': '重试',
  'editor.placeholder': '开始写点什么…',
  'editor.label': 'Markdown 正文',
  'editor.frontmatter': 'YAML 元数据',
  'editor.frontmatterHint': '元数据按原文编辑；下方正文使用可视化编辑器。',
  'editor.linkHint': '⌘/Ctrl + 点击打开链接',
  'mermaid.loading': '正在渲染 Mermaid…',
  'mermaid.error': 'Mermaid 图表渲染失败，请检查语法。',
  'mermaid.label': 'Mermaid 图表',
  'toolbar.undo': '撤销',
  'toolbar.redo': '重做',
  'toolbar.paragraph': '正文',
  'toolbar.h1': '一级标题',
  'toolbar.h2': '二级标题',
  'toolbar.h3': '三级标题',
  'toolbar.bold': '加粗',
  'toolbar.italic': '斜体',
  'toolbar.strike': '删除线',
  'toolbar.inlineCode': '行内代码',
  'toolbar.bulletList': '项目符号列表',
  'toolbar.orderedList': '编号列表',
  'toolbar.taskList': '任务列表',
  'toolbar.quote': '引用',
  'toolbar.codeBlock': '代码块',
  'toolbar.link': '链接',
  'toolbar.table': '表格',
  'toolbar.divider': '分隔线',
  'toolbar.taskPlaceholder': '新任务',
  'toolbar.codePlaceholder': '代码',
  'toolbar.tableHeader1': '列 1',
  'toolbar.tableHeader2': '列 2',
  'toolbar.tableCell1': '内容',
  'toolbar.tableCell2': '内容',
  'toolbar.label': '格式工具栏',
  'toolbar.outline': '大纲',
  'toolbar.outlineShow': '显示文档大纲',
  'toolbar.outlineHide': '隐藏文档大纲',
  'outline.label': '文档大纲',
  'outline.empty': '当前文档没有标题',
  'outline.untitled': '（空标题）',
  'link.title': '编辑链接',
  'link.label': '链接地址',
  'link.placeholder': 'https://example.com 或 ./其他文件.md',
  'link.invalid': '请输入 http / https / mailto、页面内锚点或相对路径链接。',
  'link.selectionRequired': '请先把光标放在正文中，再插入链接。',
  'notice.conflict': '文件已在外部修改，当前内容没有保存。先复制你的 Markdown 版本，或重新载入最新文件。',
  'notice.copyDraft': '复制我的 Markdown',
  'notice.copied': '已复制',
  'notice.copyFailed': '无法写入剪贴板，请手动选择并复制正文。',
  'notice.saveFailed': '保存失败：{message}',
  'notice.readFailed': '读取失败：{message}',
  'notice.detailReadFailed': '读取文件时出错：{message}',
  'notice.detailSaveFailed': '写入文件时出错：{message}',
  'notice.saveFailedShort': '保存失败，请检查文件权限或磁盘状态。',
  'error.notFound': '文件或目录不存在。',
  'error.notFile': '这个路径不是普通文件。',
  'error.notMarkdown': '这里只打开 .md 或 .markdown 文件。',
  'error.tooLarge': '这个 Markdown 文件超过 4 MB，无法在这里编辑。',
  'error.noWorkspace': '这个会话没有可用的工作区目录。',
  'error.outsideWorkspace': '这个路径在工作区之外，已拒绝操作。',
  'error.generic': '发生了未知错误。',
  'dialog.cancel': '取消',
  'dialog.reloadTitle': '重新载入文件',
  'dialog.reloadCopy': '重新载入会丢弃当前未保存的修改。继续吗？',
  'dialog.discardAndReload': '丢弃修改并重新载入',
  'dialog.closeTitle': '有未保存的修改',
  'dialog.closeCopy': '关闭标签页前，要先保存这份 Markdown 吗？',
  'dialog.saveAndClose': '保存并关闭',
  'dialog.discardAndClose': '不保存并关闭',
  'dialog.closeBlocked': '这个 Markdown 文件有未保存的修改，请先保存或放弃修改。',
  'close.confirm': '这个 Markdown 文件有未保存的修改。仍要关闭吗？',
  'folder.dialogTitle': '新建文件夹',
  'folder.newHere': '在此新建文件夹',
  'folder.rename': '重命名文件夹',
  'folder.renameConfirm': '重命名',
  'folder.renamePreview': '重命名为：{path}',
  'folder.renameTitle': '重命名文件夹',
  'folder.delete': '删除文件夹',
  'folder.deleteTitle': '删除文件夹',
  'folder.deleteCopy': '“{name}”及其中的全部内容将被永久删除，无法恢复。',
  'folder.deleteConfirm': '永久删除',
  'folder.nameLabel': '文件夹名称',
  'folder.namePlaceholder': '例如：新方案',
  'folder.location': '位置：{path}',
  'folder.preview': '将创建：{path}',
  'folder.create': '创建',
  'folder.creating': '正在创建…',
  'folder.working': '处理中…',
  'folder.invalid': '请输入一个不含斜杠、冒号或控制字符的名称。',
  'folder.exists': '已经有同名的文件或文件夹。',
  'folder.notDirectory': '当前父路径不是文件夹。',
  'folder.failed': '创建失败：{message}',
  'folder.renameFailed': '重命名失败：{message}',
  'folder.deleteFailed': '删除失败：{message}',
  'folder.moveFailed': '移动失败：{message}',
  'folder.moveTo': '移动到…',
  'folder.moveTitle': '移动文件夹',
  'folder.moveTargetLabel': '目标文件夹（相对工作区；留空 = 根目录）',
  'folder.moveTargetPlaceholder': '例如：餐饮/正餐',
  'folder.moveHint': '目标文件夹必须已存在；不能移动到它自身或它的子目录里。',
  'folder.moveConfirm': '移动到此处',
  'folder.unsavedTabs': '该文件夹中有未保存的 Markdown 标签页。请先保存或关闭它们，再重命名、移动或删除文件夹。',
  'folder.retargetFailed': '文件夹操作成功，但部分已打开的 Markdown 标签页未能改址，请关闭后重新打开。',
  'folder.intoSelf': '不能把文件夹移动到它自己或它的子目录里。',
  'folder.protectedRoot': '不能重命名、移动或删除工作区根目录。',
  'folder.symlink': '这里不支持重命名、移动或删除符号链接。',
  'folder.created': '已创建文件夹：{name}',
  'folder.renamed': '已重命名文件夹：{name}',
  'folder.deleted': '已删除文件夹：{name}',
  'folder.moved': '已移动文件夹：{name}',
  'file.newTitle': '新建 Markdown 文件',
  'file.newHere': '在此新建 Markdown 文件',
  'file.rename': '重命名文件',
  'file.renameConfirm': '重命名',
  'file.renameTitle': '重命名文件',
  'file.moveTo': '移动文件到…',
  'file.moveTitle': '移动文件',
  'file.moveTargetLabel': '目标文件夹（相对工作区；留空 = 根目录）',
  'file.moveTargetPlaceholder': '例如：餐饮/正餐',
  'file.moveHint': '目标文件夹必须已存在。',
  'file.moveConfirm': '移动到此处',
  'file.delete': '删除文件',
  'file.deleteTitle': '删除文件',
  'file.deleteCopy': '“{name}”将被永久删除，无法恢复。',
  'file.deleteConfirm': '永久删除',
  'file.nameLabel': '文件名',
  'file.namePlaceholder': '例如：新方案.md',
  'file.newPreview': '将创建：{path}',
  'file.renamePreview': '重命名为：{path}',
  'file.created': '已创建文件：{name}',
  'file.renamed': '已重命名文件：{name}',
  'file.moved': '已移动文件：{name}',
  'file.deleted': '已删除文件：{name}',
  'file.createFailed': '创建文件失败：{message}',
  'file.renameFailed': '重命名失败：{message}',
  'file.moveFailed': '移动失败：{message}',
  'file.deleteFailed': '删除失败：{message}',
  'link.confirm': '应用链接',
}

const EN = {
  'type.label': 'Markdown editor',
  'header.reload': 'Reload',
  'header.save': 'Save',
  'header.saveTip': 'Save (⌘/Ctrl + S)',
  'status.saving': 'Saving…',
  'status.unsaved': 'Unsaved',
  'status.saved': 'Saved',
  'view.label': 'Editor view',
  'view.split': 'Edit + preview',
  'view.source': 'Markdown source',
  'view.preview': 'Preview',
  'view.rich': 'Rich text',
  'view.sourceLabel': 'Markdown source',
  'view.previewLabel': 'Rendered preview',
  'view.previewEmpty': 'The rendered preview appears here',
  'state.loading': 'Reading Markdown…',
  'state.loadFailed': 'Could not read this Markdown file',
  'state.noFileTitle': 'Open a Markdown file from Workspace files',
  'state.noFileDetail': 'In the right sidebar’s Workspace files page, click any .md or .markdown file to edit it visually.',
  'state.retry': 'Retry',
  'editor.placeholder': 'Start writing…',
  'editor.label': 'Markdown body',
  'editor.frontmatter': 'YAML metadata',
  'editor.frontmatterHint': 'Edit metadata as raw text; the body below uses the visual editor.',
  'editor.linkHint': '⌘/Ctrl + click to open link',
  'mermaid.loading': 'Rendering Mermaid…',
  'mermaid.error': 'Mermaid diagram failed to render. Check its syntax.',
  'mermaid.label': 'Mermaid diagram',
  'toolbar.undo': 'Undo',
  'toolbar.redo': 'Redo',
  'toolbar.paragraph': 'Body text',
  'toolbar.h1': 'Heading 1',
  'toolbar.h2': 'Heading 2',
  'toolbar.h3': 'Heading 3',
  'toolbar.bold': 'Bold',
  'toolbar.italic': 'Italic',
  'toolbar.strike': 'Strikethrough',
  'toolbar.inlineCode': 'Inline code',
  'toolbar.bulletList': 'Bulleted list',
  'toolbar.orderedList': 'Numbered list',
  'toolbar.taskList': 'Task list',
  'toolbar.quote': 'Blockquote',
  'toolbar.codeBlock': 'Code block',
  'toolbar.link': 'Link',
  'toolbar.table': 'Table',
  'toolbar.divider': 'Divider',
  'toolbar.taskPlaceholder': 'New task',
  'toolbar.codePlaceholder': 'code',
  'toolbar.tableHeader1': 'Column 1',
  'toolbar.tableHeader2': 'Column 2',
  'toolbar.tableCell1': 'Cell',
  'toolbar.tableCell2': 'Cell',
  'toolbar.label': 'Formatting toolbar',
  'toolbar.outline': 'Outline',
  'toolbar.outlineShow': 'Show document outline',
  'toolbar.outlineHide': 'Hide document outline',
  'outline.label': 'Document outline',
  'outline.empty': 'No headings in this document',
  'outline.untitled': '(Untitled heading)',
  'link.title': 'Edit link',
  'link.label': 'Link address',
  'link.placeholder': 'https://example.com or ./other-file.md',
  'link.invalid': 'Use an http, https, mailto, in-page anchor, or relative-path link.',
  'link.selectionRequired': 'Place the caret in the Markdown body before inserting a link.',
  'notice.conflict': 'This file changed on disk and your text was not saved. Copy your Markdown version first, or reload the latest file.',
  'notice.copyDraft': 'Copy my Markdown',
  'notice.copied': 'Copied',
  'notice.copyFailed': 'Could not write to the clipboard. Select and copy the text manually.',
  'notice.saveFailed': 'Save failed: {message}',
  'notice.readFailed': 'Read failed: {message}',
  'notice.detailReadFailed': 'Error reading the file: {message}',
  'notice.detailSaveFailed': 'Error writing the file: {message}',
  'notice.saveFailedShort': 'Save failed. Check the file permissions or disk state.',
  'error.notFound': 'The file or folder does not exist.',
  'error.notFile': 'That path is not a regular file.',
  'error.notMarkdown': 'Only .md and .markdown files open here.',
  'error.tooLarge': 'This Markdown file is larger than 4 MB and cannot be edited here.',
  'error.noWorkspace': 'This session has no available workspace directory.',
  'error.outsideWorkspace': 'That path is outside the workspace and was refused.',
  'error.generic': 'An unknown error occurred.',
  'dialog.cancel': 'Cancel',
  'dialog.reloadTitle': 'Reload file',
  'dialog.reloadCopy': 'Reloading discards your unsaved edits. Continue?',
  'dialog.discardAndReload': 'Discard edits and reload',
  'dialog.closeTitle': 'Unsaved changes',
  'dialog.closeCopy': 'Save this Markdown file before closing the tab?',
  'dialog.saveAndClose': 'Save and close',
  'dialog.discardAndClose': 'Close without saving',
  'dialog.closeBlocked': 'This Markdown file has unsaved changes. Save or discard them first.',
  'close.confirm': 'This Markdown file has unsaved changes. Close it anyway?',
  'folder.dialogTitle': 'New folder',
  'folder.newHere': 'New folder here',
  'folder.rename': 'Rename folder',
  'folder.renameConfirm': 'Rename',
  'folder.renamePreview': 'Rename to: {path}',
  'folder.renameTitle': 'Rename folder',
  'folder.delete': 'Delete folder',
  'folder.deleteTitle': 'Delete folder',
  'folder.deleteCopy': '“{name}” and everything inside it will be permanently deleted and cannot be recovered.',
  'folder.deleteConfirm': 'Delete permanently',
  'folder.nameLabel': 'Folder name',
  'folder.namePlaceholder': 'e.g. New proposal',
  'folder.location': 'Location: {path}',
  'folder.preview': 'Will create: {path}',
  'folder.create': 'Create',
  'folder.creating': 'Creating…',
  'folder.working': 'Working…',
  'folder.invalid': 'Enter a name without slashes, colons, or control characters.',
  'folder.exists': 'A file or folder with that name already exists.',
  'folder.notDirectory': 'The current parent path is not a folder.',
  'folder.failed': 'Create failed: {message}',
  'folder.renameFailed': 'Rename failed: {message}',
  'folder.deleteFailed': 'Delete failed: {message}',
  'folder.moveFailed': 'Move failed: {message}',
  'folder.moveTo': 'Move to…',
  'folder.moveTitle': 'Move folder',
  'folder.moveTargetLabel': 'Destination folder (workspace-relative; blank = root)',
  'folder.moveTargetPlaceholder': 'e.g. Teams/Design',
  'folder.moveHint': 'The destination must already exist. A folder cannot be moved inside itself.',
  'folder.moveConfirm': 'Move here',
  'folder.unsavedTabs': 'This folder contains unsaved Markdown tabs. Save or close them before renaming, moving, or deleting the folder.',
  'folder.retargetFailed': 'Folder operation succeeded, but some open Markdown tabs could not be moved to the new path. Close and reopen them.',
  'folder.intoSelf': 'A folder cannot be moved inside itself.',
  'folder.protectedRoot': 'The workspace root cannot be renamed, moved, or deleted.',
  'folder.symlink': 'Renaming, moving, or deleting symbolic links is not supported here.',
  'folder.created': 'Created folder: {name}',
  'folder.renamed': 'Renamed folder: {name}',
  'folder.deleted': 'Deleted folder: {name}',
  'folder.moved': 'Moved folder: {name}',
  'file.newTitle': 'New Markdown file',
  'file.newHere': 'New Markdown file here',
  'file.rename': 'Rename file',
  'file.renameConfirm': 'Rename',
  'file.renameTitle': 'Rename file',
  'file.moveTo': 'Move file to…',
  'file.moveTitle': 'Move file',
  'file.moveTargetLabel': 'Destination folder (workspace-relative; blank = root)',
  'file.moveTargetPlaceholder': 'e.g. Teams/Design',
  'file.moveHint': 'The destination folder must already exist.',
  'file.moveConfirm': 'Move here',
  'file.delete': 'Delete file',
  'file.deleteTitle': 'Delete file',
  'file.deleteCopy': '“{name}” will be permanently deleted and cannot be recovered.',
  'file.deleteConfirm': 'Delete permanently',
  'file.nameLabel': 'File name',
  'file.namePlaceholder': 'e.g. New proposal.md',
  'file.newPreview': 'Will create: {path}',
  'file.renamePreview': 'Rename to: {path}',
  'file.created': 'Created file: {name}',
  'file.renamed': 'Renamed file: {name}',
  'file.moved': 'Moved file: {name}',
  'file.deleted': 'Deleted file: {name}',
  'file.createFailed': 'Create file failed: {message}',
  'file.renameFailed': 'Rename failed: {message}',
  'file.moveFailed': 'Move failed: {message}',
  'file.deleteFailed': 'Delete failed: {message}',
  'link.confirm': 'Apply link',
}

const LOCALES = { zh: ZH, en: EN, ja: EN, es: EN, fr: EN, de: EN, ru: EN, pt: EN }

/** Parse the file address without loading the workspace path helper package. */
function parseFileAddress(address) {
  const prefix = 'dsh-resource://file/'
  try {
    if (typeof address !== 'string' || !address.startsWith(prefix)) return undefined
    const end = address.search(/[?#]/u)
    const [scope, ...rest] = address.slice(prefix.length, end === -1 ? undefined : end).split('/')
    if (scope === 'session') {
      const [id, ...segments] = rest
      if (id === undefined || id === '' || segments.length === 0) return undefined
      return {
        scope,
        sessionId: decodeURIComponent(id),
        path: segments.map(decodeURIComponent).join('/'),
      }
    }
    if (scope === 'absolute') {
      const unc = rest[0] === '' && rest.length > 1
      const segments = (unc ? rest.slice(1) : rest).map(decodeURIComponent)
      if (segments.length === 0 || segments[0] === '') return undefined
      if (unc) return { scope, path: `//${segments.join('/')}` }
      return { scope, path: /^[A-Za-z]:$/u.test(segments[0]) ? segments.join('/') : `/${segments.join('/')}` }
    }
    return undefined
  } catch {
    return undefined
  }
}

function fileNameFromAddress(address) {
  const parsed = parseFileAddress(address)
  if (parsed === undefined) return ''
  const name = parsed.path.split('/').pop() ?? ''
  return name
}

function displayPathOf(absolutePath, root) {
  if (typeof absolutePath !== 'string') return ''
  if (typeof root !== 'string' || root === '') return absolutePath
  const absolute = absolutePath.replace(/\\/gu, '/')
  const base = root.replace(/\\/gu, '/').replace(/\/+$/u, '')
  if (absolute === base) return ''
  if (absolute.startsWith(`${base}/`)) {
    return absolute.slice(base.length + 1)
  }
  return absolutePath
}

function errorCodeOf(error) {
  return error !== null && typeof error === 'object' && typeof error.code === 'string' ? error.code : undefined
}

function errorMessageOf(error) {
  if (error instanceof Error) return error.message
  if (error !== null && typeof error === 'object' && typeof error.message === 'string') return error.message
  return String(error)
}

function describeError(error, t) {
  switch (errorCodeOf(error)) {
    case 'workspace-md/not-found': return t('error.notFound')
    case 'workspace-md/not-file': return t('error.notFile')
    case 'workspace-md/not-markdown': return t('error.notMarkdown')
    case 'workspace-md/too-large': return t('error.tooLarge')
    case 'workspace-md/no-workspace': return t('error.noWorkspace')
    case 'workspace-md/outside-workspace': return t('error.outsideWorkspace')
    case 'workspace-md/conflict': return t('notice.conflict')
    case 'workspace-md/read-failed': return t('notice.detailReadFailed', { message: errorMessageOf(error) })
    case 'workspace-md/save-failed': return t('notice.detailSaveFailed', { message: errorMessageOf(error) })
    default: return errorMessageOf(error) || t('error.generic')
  }
}

function folderErrorMessage(error, t) {
  switch (errorCodeOf(error)) {
    case 'workspace-md/name-invalid': return t('folder.invalid')
    case 'workspace-md/exists': return t('folder.exists')
    case 'workspace-md/not-directory': return t('folder.notDirectory')
    case 'workspace-md/into-self': return t('folder.intoSelf')
    case 'workspace-md/protected-root': return t('folder.protectedRoot')
    case 'workspace-md/symlink': return t('folder.symlink')
    case 'workspace-md/outside-workspace': return t('error.outsideWorkspace')
    default: return describeError(error, t)
  }
}

function tabKeyOf(sessionId, tabId) {
  return `${sessionId}:${tabId}`
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/gu, '&amp;')
    .replace(/</gu, '&lt;')
    .replace(/>/gu, '&gt;')
    .replace(/"/gu, '&quot;')
    .replace(/'/gu, '&#39;')
}

function normalizeHref(value) {
  const href = value.trim()
  if (href === '') return null
  if (href.startsWith('#')) return href
  if (/^[A-Za-z][A-Za-z\d+.-]*:/u.test(href)) {
    const scheme = href.slice(0, href.indexOf(':') + 1).toLowerCase()
    return scheme === 'http:' || scheme === 'https:' || scheme === 'mailto:' ? href : null
  }
  if (href.startsWith('//')) return `https:${href}`
  if (/^www\./iu.test(href)) return `https://${href}`
  return href
}

function isValidFolderName(value) {
  if (typeof value !== 'string' || value === '' || value !== value.trim()) return false
  if (value === '.' || value === '..') return false
  return !/[\\/:\u0000-\u001f\u007f]/u.test(value)
}

function normalizeClickPath(value) {
  const slash = value.replace(/\\/gu, '/')
  const unc = slash.startsWith('//')
  const drive = /^[A-Za-z]:\//u.test(slash)
  const prefix = unc ? '//' : drive ? slash.slice(0, 3) : slash.startsWith('/') ? '/' : ''
  const rest = unc ? slash.slice(2) : drive ? slash.slice(3) : slash.replace(/^\/+/u, '')
  const parts = []
  for (const part of rest.split('/')) {
    if (part === '' || part === '.') continue
    if (part === '..') parts.pop()
    else parts.push(part)
  }
  return prefix + parts.join('/')
}

function localLinkPath(documentPath, href) {
  const end = href.search(/[?#]/u)
  let decoded
  try {
    decoded = decodeURIComponent(end === -1 ? href : href.slice(0, end))
  } catch {
    return undefined
  }
  if (decoded === '' || decoded.startsWith('#')) return undefined
  if (/^(?:\/|[A-Za-z]:[\\/]|\\\\)/u.test(decoded)) return normalizeClickPath(decoded)
  const base = documentPath.replace(/[^\\/]*$/u, '')
  return normalizeClickPath(`${base}${decoded}`)
}

function sessionFileAddress(sessionId, path) {
  const encodedPath = path.replace(/\\/gu, '/').replace(/^(?:\.\/)+/u, '')
    .split('/')
    .map(segment => encodeURIComponent(segment).replace(/%3A/giu, ':'))
    .join('/')
  return `dsh-resource://file/session/${encodeURIComponent(sessionId)}/${encodedPath}`
}

async function copyMarkdownText(text) {
  try {
    if (navigator.clipboard !== undefined && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text)
      return
    }
  } catch {
    // Fall through to the DOM copy path below.
  }
  const scratch = document.createElement('textarea')
  scratch.value = text
  scratch.setAttribute('readonly', '')
  scratch.style.position = 'fixed'
  scratch.style.opacity = '0'
  document.body.appendChild(scratch)
  try {
    scratch.select()
    if (!document.execCommand('copy')) throw new Error('copy command refused')
  } finally {
    scratch.remove()
  }
}

function trimDirectoryPath(value) {
  const normalized = value.replace(/\\/gu, '/')
  return normalized.length > 1 ? normalized.replace(/\/+$/u, '') : normalized
}

function isWithinDirectory(root, path) {
  const base = trimDirectoryPath(root)
  const target = trimDirectoryPath(path)
  return target === base || target.startsWith(base.endsWith('/') ? base : `${base}/`)
}

function parentDirectoryOf(value) {
  const normalized = trimDirectoryPath(value)
  const slash = Math.max(normalized.lastIndexOf('/'), normalized.lastIndexOf('\\'))
  if (slash < 0) return ''
  return slash === 0 ? normalized.slice(0, 1) : normalized.slice(0, slash)
}

function resolveFolderTargetPath(root, value) {
  const input = value.trim()
  if (input === '') return trimDirectoryPath(root)
  if (/^(?:\/|[A-Za-z]:[\\/]|\\\\)/u.test(input)) return normalizeClickPath(input)
  const base = trimDirectoryPath(root)
  return normalizeClickPath(base.endsWith('/') ? `${base}${input}` : `${base}/${input}`)
}

const knownRoots = new Map()

function rememberWorkspaceRoot(sessionId, root) {
  if (typeof sessionId === 'string' && typeof root === 'string' && root !== '') {
    knownRoots.set(sessionId, trimDirectoryPath(root))
  }
}

let folderDialogRequest = null
let folderDialogSerial = 0
const folderDialogListeners = new Set()

function notifyFolderDialogChanged() {
  for (const listener of folderDialogListeners) {
    try {
      listener()
    } catch {
      // Ignore a stale mounted dialog subscriber.
    }
  }
}

function subscribeFolderDialog(listener) {
  folderDialogListeners.add(listener)
  return () => folderDialogListeners.delete(listener)
}

function getFolderDialogSnapshot() {
  return folderDialogRequest
}

function openFolderDialog(request) {
  folderDialogSerial += 1
  folderDialogRequest = { ...request, serial: folderDialogSerial }
  notifyFolderDialogChanged()
}

function closeFolderDialog() {
  if (folderDialogRequest === null) return
  folderDialogRequest = null
  notifyFolderDialogChanged()
}

function closestAnchor(node) {
  if (node === null || node === undefined) return null
  const element = node.nodeType === 1 ? node : node.parentElement
  return element && typeof element.closest === 'function' ? element.closest('a') : null
}

function Modal({ title, children, onDismiss }) {
  const ref = useRef(null)
  const dismissRef = useRef(onDismiss)
  dismissRef.current = onDismiss
  useEffect(() => {
    const dialog = ref.current
    const previous = document.activeElement
    const focusable = dialog !== null
      ? [...dialog.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')]
      : []
    const preferred = dialog?.querySelector('[data-autofocus]') ?? focusable[0] ?? dialog
    if (preferred !== null && typeof preferred.focus === 'function') preferred.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        dismissRef.current()
        return
      }
      if (event.key !== 'Tab') return
      const nodes = [...(ref.current?.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])') ?? [])]
      if (nodes.length === 0) {
        event.preventDefault()
        return
      }
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (event.shiftKey && (document.activeElement === first || !ref.current?.contains(document.activeElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      document.removeEventListener('keydown', onKeyDown, true)
      if (previous !== null && typeof previous.focus === 'function' && document.contains(previous)) previous.focus()
    }
  }, [])
  return createPortal(
    <div className="wm-modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onDismiss()
    }}>
      <div ref={ref} className="wm-modal" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}>
        <h2 className="wm-modal-title">{title}</h2>
        {children}
      </div>
    </div>,
    document.body,
  )
}

function MarkdownFileIcon({ size = 16 }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} aria-hidden="true" focusable="false">
      <path d="M4 2.5h8l4 4v11H4z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M12 2.5v4h4M6.5 11.5h7M6.5 14.5h4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function makeRpc(connection) {
  return async function rpc(method, args, signal) {
    const result = await connection.rpc.call('/api', `${SERVICE}/${method}`, { args }, signal)
    if (!result.ok) {
      const error = new Error(result.error.message)
      error.code = result.error.code
      error.details = result.error.details
      throw error
    }
    const value = result.value
    if (value !== null && typeof value === 'object' && typeof value.ok === 'boolean') {
      if (value.ok) return value.value
      const error = new Error(typeof value.message === 'string' ? value.message : 'Workspace Markdown request failed')
      error.code = value.code
      error.details = value.details
      throw error
    }
    return value
  }
}

function createEditorComponent(rpc) {
  return function WorkspaceMarkdownEditor(props) {
    const { sessionId, useTabInfo, t: translate, renderFactorySlot } = props
    const { tab } = useTabInfo()
    const file = useMemo(() => parseFileAddress(tab.contentId), [tab.contentId])
    const path = file?.path
    const [doc, setDoc] = useState(null)
    const [loading, setLoading] = useState(true)
    const [loadError, setLoadError] = useState(null)
    const [frontmatterText, setFrontmatterText] = useState('')
    const [sourceText, setSourceText] = useState('')
    const [viewMode, setViewMode] = useState('rich')
    const [dirty, setDirty] = useState(false)
    const [mermaidTheme, setMermaidTheme] = useState(currentMermaidTheme)
    const [format, setFormat] = useState(EMPTY_FORMAT)
    const [outlineOpen, setOutlineOpen] = useState(loadOutlinePreference)
    const [outlineItems, setOutlineItems] = useState([])
    const [outlineActive, setOutlineActive] = useState(-1)
    const [saving, setSaving] = useState(false)
    const [notice, setNotice] = useState(null)
    const [copied, setCopied] = useState(false)
    const [dialog, setDialog] = useState(null)
    const [linkOpen, setLinkOpen] = useState(false)
    const [linkValue, setLinkValue] = useState('')
    const [linkError, setLinkError] = useState('')
    const linkInputId = useId()
    const linkErrorId = useId()
    const [reloadKey, setReloadKey] = useState(0)
    const rootRef = useRef(null)
    const toolbarRef = useRef(null)
    const surfaceRef = useRef(null)
    const previewRef = useRef(null)
    const sourceRef = useRef(null)
    const sourceCaretRef = useRef(null)
    const focusAfterViewChangeRef = useRef(false)
    const lastRangeRef = useRef(null)
    const linkRangeRef = useRef(null)
    const savingRef = useRef(false)
    const editSerialRef = useRef(0)
    const saveRef = useRef(null)
    const formatRef = useRef(EMPTY_FORMAT)
    const composingRef = useRef(false)
    const richBaselineRef = useRef('')
    const key = tabKeyOf(sessionId, tab.id)

    const markChanged = useCallback(() => {
      editSerialRef.current += 1
      setDirty(true)
    }, [])

    const toggleOutline = useCallback(() => {
      setOutlineOpen(open => {
        const next = !open
        saveOutlinePreference(next)
        return next
      })
    }, [])

    const jumpToOutline = useCallback(index => {
      const surface = surfaceRef.current
      if (surface === null) return
      const heading = [...surface.querySelectorAll(OUTLINE_SELECTOR)][index]
      if (heading === undefined) return
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
      heading.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' })
      setOutlineActive(index)
    }, [])

    const openFromFileNavigator = useCallback(address => {
      tab.actions.openResource(address, { replaceTab: true })
    }, [tab.actions])

    useEffect(() => {
      if (path === undefined) {
        setDoc(null)
        setLoadError(null)
        setLoading(false)
        return undefined
      }
      const controller = new AbortController()
      setLoading(true)
      setLoadError(null)
      setDoc(null)
      setSourceText('')
      setDirty(false)
      setNotice(null)
      setDialog(null)
      setLinkOpen(false)
      setFormat(EMPTY_FORMAT)
      formatRef.current = EMPTY_FORMAT
      setOutlineItems([])
      setOutlineActive(-1)
      lastRangeRef.current = null
      ;(async () => {
        try {
          const result = await rpc('readMarkdown', { sessionId, path }, controller.signal)
          if (controller.signal.aborted) return
          const eol = result.text.includes('\r\n') ? '\r\n' : '\n'
          const normalized = result.text.replace(/\r\n?/gu, '\n')
          const split = splitFrontmatter(normalized)
          const html = markdownToEditorHtml(split.body, {
            absolutePath: result.absolutePath,
            baseUri: document.baseURI,
          })
          setFrontmatterText(split.frontmatter)
          setSourceText(split.body)
          setDoc({
            html,
            absolutePath: result.absolutePath,
            root: result.root,
            version: result.version,
            bom: split.bom,
            eol,
            loadId: `${reloadKey}:${Date.now()}`,
          })
          setLoading(false)
          editSerialRef.current = 0
          focusAfterViewChangeRef.current = true
        } catch (error) {
          if (controller.signal.aborted) return
          setLoadError(error)
          setLoading(false)
        }
      })()
      return () => controller.abort()
    }, [sessionId, path, reloadKey, rpc])

    useLayoutEffect(() => {
      ensureMarkdownStyle()
      const surface = surfaceRef.current
      if (surface === null || doc === null) return
      surface.innerHTML = doc.html
      for (const anchor of surface.querySelectorAll('a')) {
        const existing = anchor.getAttribute('title')
        const hint = translate('editor.linkHint')
        anchor.setAttribute('title', existing === null || existing === '' ? hint : `${existing} · ${hint}`)
      }
      try {
        document.execCommand('styleWithCSS', false, false)
      } catch {
        // Some engines do not implement styleWithCSS; formatting commands still work.
      }
      richBaselineRef.current = surface.innerHTML
      lastRangeRef.current = null
    }, [doc?.loadId])

    useEffect(() => {
      if (viewMode !== 'rich' || !outlineOpen) return undefined
      const surface = surfaceRef.current
      if (surface === null) return undefined
      const update = () => setOutlineItems(current => {
        const next = readOutline(surface)
        return sameOutline(current, next) ? current : next
      })
      update()
      const observer = new MutationObserver(update)
      observer.observe(surface, { childList: true, subtree: true, characterData: true })
      return () => observer.disconnect()
    }, [doc?.loadId, outlineOpen, viewMode])

    useEffect(() => {
      if (viewMode !== 'rich' || !outlineOpen) return undefined
      const surface = surfaceRef.current
      const scroller = surface?.closest?.('.wm-content')
      if (surface === null || scroller === null || scroller === undefined) return undefined
      const updateActive = () => {
        const headings = [...surface.querySelectorAll(OUTLINE_SELECTOR)]
        const threshold = scroller.getBoundingClientRect().top + 24
        let active = -1
        for (let index = 0; index < headings.length; index += 1) {
          if (headings[index].getBoundingClientRect().top <= threshold) active = index
        }
        setOutlineActive(active)
      }
      updateActive()
      scroller.addEventListener('scroll', updateActive, { passive: true })
      return () => scroller.removeEventListener('scroll', updateActive)
    }, [doc?.loadId, outlineItems, outlineOpen, viewMode])

    useEffect(() => {
      if (!dirty) return undefined
      const entry = {
        sessionId,
        path: path === undefined ? undefined : trimDirectoryPath(path),
        requestClose: () => setDialog('close'),
        allowClose: false,
      }
      dirtyTabs.set(key, entry)
      notifyDirtyChanged()
      return () => {
        if (dirtyTabs.get(key) === entry) {
          dirtyTabs.delete(key)
          notifyDirtyChanged()
        }
      }
    }, [dirty, key, path, sessionId])

    useEffect(() => {
      if (!copied) return undefined
      const timer = setTimeout(() => setCopied(false), 2000)
      return () => clearTimeout(timer)
    }, [copied])

    useEffect(() => {
      if (!dirty) return undefined
      const onBeforeUnload = (event) => {
        event.preventDefault()
        event.returnValue = ''
      }
      window.addEventListener('beforeunload', onBeforeUnload)
      return () => window.removeEventListener('beforeunload', onBeforeUnload)
    }, [dirty])

    const refreshFormatState = useCallback(() => {
      const surface = surfaceRef.current
      const selection = window.getSelection()
      if (surface === null || selection === null || selection.rangeCount === 0
        || selection.anchorNode === null || !surface.contains(selection.anchorNode)) return
      const queryState = (command) => {
        try {
          return typeof document.queryCommandState === 'function' && document.queryCommandState(command)
        } catch {
          return false
        }
      }
      let block = ''
      try {
        block = String(document.queryCommandValue?.('formatBlock') ?? '').toLowerCase()
      } catch {
        block = ''
      }
      const next = {
        bold: queryState('bold'),
        italic: queryState('italic'),
        strike: queryState('strikeThrough'),
        unordered: queryState('insertUnorderedList'),
        ordered: queryState('insertOrderedList'),
        block,
      }
      if (next.bold === formatRef.current.bold
        && next.italic === formatRef.current.italic
        && next.strike === formatRef.current.strike
        && next.unordered === formatRef.current.unordered
        && next.ordered === formatRef.current.ordered
        && next.block === formatRef.current.block) return
      formatRef.current = next
      setFormat(next)
    }, [])

    useEffect(() => {
      const onSelectionChange = () => {
        const selection = window.getSelection()
        const surface = surfaceRef.current
        if (selection === null || selection.rangeCount === 0 || surface === null) return
        const range = selection.getRangeAt(0)
        if (surface.contains(range.commonAncestorContainer)) lastRangeRef.current = range.cloneRange()
        refreshFormatState()
      }
      document.addEventListener('selectionchange', onSelectionChange)
      return () => document.removeEventListener('selectionchange', onSelectionChange)
    }, [refreshFormatState])

    const restoreSelection = useCallback(() => {
      const surface = surfaceRef.current
      if (surface === null) return null
      const selection = window.getSelection()
      if (selection !== null && selection.rangeCount > 0 && surface.contains(selection.anchorNode)) {
        return selection.getRangeAt(0)
      }
      const saved = lastRangeRef.current
      if (saved !== null && surface.contains(saved.commonAncestorContainer)) {
        surface.focus()
        selection.removeAllRanges()
        selection.addRange(saved)
        return saved
      }
      surface.focus()
      const range = document.createRange()
      range.selectNodeContents(surface)
      range.collapse(false)
      selection.removeAllRanges()
      selection.addRange(range)
      return range
    }, [])

    const runCommand = useCallback((command, value) => {
      restoreSelection()
      try {
        document.execCommand(command, false, value)
      } catch {
        // A missing browser command should not tear down the editor.
      }
      markChanged()
      refreshFormatState()
    }, [markChanged, refreshFormatState, restoreSelection])

    const insertInlineCode = useCallback(() => {
      const range = restoreSelection()
      if (range === null) return
      const code = document.createElement('code')
      code.textContent = range.collapsed
        ? translate('toolbar.codePlaceholder')
        : range.toString()
      if (!range.collapsed) range.deleteContents()
      range.insertNode(code)
      const selection = window.getSelection()
      const after = document.createRange()
      after.setStartAfter(code)
      after.collapse(true)
      selection.removeAllRanges()
      selection.addRange(after)
      markChanged()
    }, [markChanged, restoreSelection, translate])

    const insertTaskList = useCallback(() => {
      restoreSelection()
      const placeholder = escapeHtmlText(translate('toolbar.taskPlaceholder'))
      try {
        document.execCommand('insertHTML', false, `<ul><li><input type="checkbox"> ${placeholder}</li></ul>`)
      } catch {
        // No-op: an engine that rejects insertHTML still keeps the rest of the toolbar usable.
      }
      markChanged()
    }, [markChanged, restoreSelection, translate])

    const insertTable = useCallback(() => {
      restoreSelection()
      const a = escapeHtmlText(translate('toolbar.tableHeader1'))
      const b = escapeHtmlText(translate('toolbar.tableHeader2'))
      const c = escapeHtmlText(translate('toolbar.tableCell1'))
      const d = escapeHtmlText(translate('toolbar.tableCell2'))
      const table = `<table><thead><tr><th>${a}</th><th>${b}</th></tr></thead><tbody><tr><td>${c}</td><td>${d}</td></tr></tbody></table><p><br></p>`
      try {
        document.execCommand('insertHTML', false, table)
      } catch {
        // Leave the document untouched when the command is unavailable.
      }
      markChanged()
    }, [markChanged, restoreSelection, translate])

    const openLinkDialog = useCallback(() => {
      const range = restoreSelection()
      if (range === null) return
      linkRangeRef.current = range.cloneRange()
      const existing = closestAnchor(range.commonAncestorContainer)
      setLinkValue(existing?.getAttribute('href') ?? 'https://')
      setLinkError('')
      setLinkOpen(true)
    }, [restoreSelection])

    const applyLink = useCallback(() => {
      const href = normalizeHref(linkValue)
      if (href === null) {
        setLinkError(translate('link.invalid'))
        return
      }
      const surface = surfaceRef.current
      if (surface === null) {
        setLinkError(translate('link.selectionRequired'))
        return
      }
      const saved = linkRangeRef.current
      const range = saved !== null && surface.contains(saved.commonAncestorContainer)
        ? saved
        : null
      if (range === null) {
        setLinkError(translate('link.selectionRequired'))
        return
      }
      setLinkOpen(false)
      setLinkError('')
      surface.focus()
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      const existing = closestAnchor(range.commonAncestorContainer)
      if (existing !== null) {
        existing.setAttribute('href', href)
        existing.setAttribute('rel', 'noopener noreferrer')
      } else if (!range.collapsed) {
        try {
          document.execCommand('createLink', false, href)
        } catch {
          // The selection stays usable even if this command is unavailable.
        }
      } else {
        const anchor = document.createElement('a')
        anchor.setAttribute('href', href)
        anchor.setAttribute('rel', 'noopener noreferrer')
        anchor.textContent = href
        range.insertNode(anchor)
        const after = document.createRange()
        after.setStartAfter(anchor)
        after.collapse(true)
        selection.removeAllRanges()
        selection.addRange(after)
      }
      markChanged()
    }, [linkValue, markChanged, translate])

    const composeMarkdownText = useCallback((frontmatter, bodyText, currentDoc) => {
      let body = String(bodyText ?? '').replace(/\r\n?/gu, '\n').replace(/^\n+|\n+$/gu, '')
      let fm = frontmatter.replace(/\r\n?/gu, '\n')
      if (fm !== '') fm = `${fm.replace(/\n*$/u, '')}\n`
      let text = `${currentDoc.bom}${fm}${body === '' ? '' : `${body}\n`}`
      if (currentDoc.eol === '\r\n') text = text.replace(/\n/gu, '\r\n')
      return text
    }, [])

    const richHtmlToMarkdown = useCallback((html) => {
      const template = document.createElement('template')
      template.innerHTML = html
      const hint = translate('editor.linkHint')
      for (const anchor of template.content.querySelectorAll('a')) {
        const title = anchor.getAttribute('title')
        if (title === hint) anchor.removeAttribute('title')
        else if (title !== null && title.endsWith(` · ${hint}`)) {
          anchor.setAttribute('title', title.slice(0, -hint.length - 3))
        }
      }
      return editorHtmlToMarkdown(template.innerHTML)
    }, [translate])

    const changedRichBodyText = useCallback((html) => {
      if (richBaselineRef.current === '') return richHtmlToMarkdown(html)
      const trailingNewlines = sourceText.match(/\n*$/u)?.[0] ?? ''
      const sourceBody = sourceText.slice(0, sourceText.length - trailingNewlines.length)
      const base = richHtmlToMarkdown(richBaselineRef.current).replace(/\n+$/u, '')
      const next = richHtmlToMarkdown(html).replace(/\n+$/u, '')
      return `${rebaseMarkdownEdit(sourceBody, base, next)}${trailingNewlines}`
    }, [richHtmlToMarkdown, sourceText])

    const saveDocument = useCallback(async () => {
      if (!dirty || doc === null || path === undefined || savingRef.current) return false
      const surface = surfaceRef.current
      const richUnchanged = viewMode === 'rich' && surface !== null && surface.innerHTML === richBaselineRef.current
      const bodyText = viewMode === 'rich' && !richUnchanged
        ? changedRichBodyText(surface === null ? doc.html : surface.innerHTML)
        : sourceText
      const content = composeMarkdownText(frontmatterText, bodyText, doc)
      const serialAtStart = editSerialRef.current
      savingRef.current = true
      setSaving(true)
      setNotice(null)
      setCopied(false)
      try {
        const result = await rpc('saveMarkdown', {
          sessionId,
          path,
          content,
          expectedVersion: doc.version,
        })
        setDoc(current => current === null ? current : { ...current, version: result.version })
        if (editSerialRef.current === serialAtStart) setDirty(false)
        return true
      } catch (error) {
        const conflict = errorCodeOf(error) === 'workspace-md/conflict'
        setNotice(conflict
          ? { kind: 'conflict', message: translate('notice.conflict') }
          : { kind: 'error', message: translate('notice.saveFailed', { message: describeError(error, translate) }) })
        return false
      } finally {
        savingRef.current = false
        setSaving(false)
      }
    }, [changedRichBodyText, composeMarkdownText, dirty, doc, frontmatterText, path, rpc, sessionId, sourceText, translate, viewMode])

    saveRef.current = saveDocument

    const switchViewMode = useCallback((next) => {
      if (doc === null || next === viewMode) return
      if (viewMode === 'rich') {
        const surface = surfaceRef.current
        const html = surface === null ? doc.html : surface.innerHTML
        if (surface === null || html !== richBaselineRef.current) {
          setSourceText(changedRichBodyText(html))
        }
      } else if (next === 'rich') {
        const html = markdownToEditorHtml(sourceText, {
          absolutePath: doc.absolutePath,
          baseUri: document.baseURI,
        })
        setDoc(current => current === null ? current : { ...current, html, loadId: `${reloadKey}:${Date.now()}:view` })
      }
      setViewMode(next)
      focusAfterViewChangeRef.current = next !== 'preview'
    }, [changedRichBodyText, doc, reloadKey, sourceText, viewMode])

    const copyDraft = useCallback(async () => {
      if (doc === null) return
      const surface = surfaceRef.current
      const richUnchanged = viewMode === 'rich' && surface !== null && surface.innerHTML === richBaselineRef.current
      const bodyText = viewMode === 'rich' && !richUnchanged
        ? changedRichBodyText(surface === null ? doc.html : surface.innerHTML)
        : sourceText
      try {
        await copyMarkdownText(composeMarkdownText(frontmatterText, bodyText, doc))
        setCopied(true)
      } catch {
        setNotice({ kind: 'error', message: translate('notice.copyFailed') })
      }
    }, [changedRichBodyText, composeMarkdownText, doc, frontmatterText, sourceText, translate, viewMode])

    const reloadNow = useCallback(() => {
      setDialog(null)
      const entry = dirtyTabs.get(key)
      if (entry !== undefined) {
        dirtyTabs.delete(key)
        notifyDirtyChanged()
      }
      setDirty(false)
      setReloadKey(value => value + 1)
    }, [key])

    const closeTabNow = useCallback(() => {
      const entry = dirtyTabs.get(key)
      if (entry !== undefined) entry.allowClose = true
      tab.actions.close()
    }, [key, tab.actions])

    const requestReload = useCallback(() => {
      if (dirty) setDialog('reload')
      else reloadNow()
    }, [dirty, reloadNow])

    const saveAndClose = useCallback(async () => {
      setDialog(null)
      const saved = await saveDocument()
      if (saved) closeTabNow()
    }, [closeTabNow, saveDocument])

    const discardAndClose = useCallback(() => {
      setDialog(null)
      closeTabNow()
    }, [closeTabNow])

    const setToolbarNode = useCallback((node) => {
      toolbarRef.current = node
      if (node === null) return
      const buttons = [...node.querySelectorAll('button:not([disabled])')]
      buttons.forEach((button, index) => { button.tabIndex = index === 0 ? 0 : -1 })
    }, [])

    const handleToolbarKeyDown = useCallback((event) => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
      const buttons = [...(toolbarRef.current?.querySelectorAll('button:not([disabled])') ?? [])]
      if (buttons.length === 0) return
      const current = buttons.indexOf(document.activeElement)
      if (current === -1) return
      event.preventDefault()
      let next = current
      if (event.key === 'ArrowRight') next = (current + 1) % buttons.length
      if (event.key === 'ArrowLeft') next = (current - 1 + buttons.length) % buttons.length
      if (event.key === 'Home') next = 0
      if (event.key === 'End') next = buttons.length - 1
      buttons.forEach((button, index) => { button.tabIndex = index === next ? 0 : -1 })
      buttons[next].focus()
    }, [])

    useEffect(() => {
      const onKeyDown = (event) => {
        if (!tab.visible) return
        if (event.isComposing) return
        if (rootRef.current === null || !(event.target instanceof Node) || !rootRef.current.contains(event.target)) return
        if ((event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 's') {
          event.preventDefault()
          event.stopPropagation()
          void saveRef.current?.()
        }
      }
      window.addEventListener('keydown', onKeyDown, true)
      return () => window.removeEventListener('keydown', onKeyDown, true)
    }, [tab.visible])

    const previewHtml = useMemo(() => {
      if (doc === null || viewMode === 'rich' || viewMode === 'source') return ''
      try {
        return markdownToEditorHtml(sourceText, {
          absolutePath: doc.absolutePath,
          baseUri: document.baseURI,
        })
      } catch {
        return ''
      }
    }, [doc, sourceText, viewMode])

    const syncMermaidPreviews = useCallback(async (host, hideSource, isCancelled) => {
      if (host === null) return
      for (const preview of [...host.querySelectorAll(`[${MERMAID_PREVIEW_ATTRIBUTE}]`)]) {
        if (mermaidSourceOf(mermaidCodeAfterPreview(preview)) === null) preview.remove()
      }
      if (!hideSource) cleanupMermaidSpacers(host)
      for (const code of [...host.querySelectorAll('pre > code')]) {
        if (isCancelled()) return
        const source = mermaidSourceOf(code)
        if (source === null) continue
        const pre = code.parentElement
        if (pre === null) continue
        let preview = pre.nextElementSibling
        if (preview === null || !preview.matches(`[${MERMAID_PREVIEW_ATTRIBUTE}]`)) {
          preview = createMermaidPreview()
          preview.textContent = translate('mermaid.loading')
          preview.setAttribute('aria-busy', 'true')
          pre.after(preview)
        }
        if (source === '') {
          preview.remove()
          pre.classList.remove('wm-mermaid-source-hidden')
          if (!hideSource) cleanupMermaidSpacers(host)
          continue
        }
        if (!hideSource) pre.classList.remove('wm-mermaid-source-hidden')
        if (!hideSource) ensureMermaidTrailingSpacer(host, preview)
        const key = `${mermaidTheme}\u0000${source}`
        const previous = mermaidPreviewMeta.get(preview)
        if (previous?.key === key && previous.phase === 'ready' && preview.querySelector(':scope > svg') !== null) {
          preview.setAttribute('aria-label', translate('mermaid.label'))
          continue
        }
        if (previous?.key === key && previous.phase === 'error' && preview.querySelector(':scope > .wm-mermaid-error') !== null) continue

        const request = ++mermaidRequestCounter
        mermaidPreviewMeta.set(preview, { key, phase: 'pending', request })
        preview.setAttribute('aria-busy', 'true')
        let svg
        try {
          svg = await renderMermaidSvg(source, mermaidTheme)
        } catch {
          if (isCancelled() || !preview.isConnected) continue
          if (mermaidPreviewMeta.get(preview)?.request !== request) continue
          if (mermaidSourceOf(mermaidCodeAfterPreview(preview)) !== source) continue
          preview.dataset.wmMermaidState = 'error'
          preview.removeAttribute('aria-busy')
          preview.removeAttribute('role')
          preview.removeAttribute('aria-label')
          const failure = document.createElement('p')
          failure.className = 'wm-mermaid-error'
          failure.textContent = translate('mermaid.error')
          preview.replaceChildren(failure)
          pre.classList.remove('wm-mermaid-source-hidden')
          mermaidPreviewMeta.set(preview, { key, phase: 'error', request })
          continue
        }
        if (isCancelled() || !preview.isConnected) continue
        if (mermaidPreviewMeta.get(preview)?.request !== request) continue
        if (preview.previousElementSibling !== pre) continue
        if (mermaidSourceOf(mermaidCodeAfterPreview(preview)) !== source) continue
        preview.innerHTML = svg
        preview.dataset.wmMermaidState = 'ready'
        preview.removeAttribute('aria-busy')
        preview.setAttribute('role', 'img')
        preview.setAttribute('aria-label', translate('mermaid.label'))
        if (hideSource) pre.classList.add('wm-mermaid-source-hidden')
        mermaidPreviewMeta.set(preview, { key, phase: 'ready', request })
      }
    }, [mermaidTheme, translate])

    useEffect(() => {
      const update = () => setMermaidTheme(currentMermaidTheme())
      update()
      const root = document.documentElement
      const body = document.body
      if (root === null || body === null) return undefined
      const bodyObserver = new MutationObserver(update)
      bodyObserver.observe(body, { attributes: true, attributeFilter: ['data-ds-dark-theme'] })
      const rootObserver = new MutationObserver(update)
      rootObserver.observe(root, { attributes: true, attributeFilter: ['style', 'data-ds-theme-source'] })
      const media = typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-color-scheme: dark)')
        : null
      media?.addEventListener?.('change', update)
      return () => {
        bodyObserver.disconnect()
        rootObserver.disconnect()
        media?.removeEventListener?.('change', update)
      }
    }, [])

    useEffect(() => {
      if (doc === null || (viewMode !== 'preview' && viewMode !== 'split')) return undefined
      const host = previewRef.current
      if (host === null) return undefined
      let cancelled = false
      void syncMermaidPreviews(host, true, () => cancelled)
      return () => { cancelled = true }
    }, [doc?.loadId, mermaidTheme, previewHtml, syncMermaidPreviews, viewMode])

    useEffect(() => {
      if (doc === null || viewMode !== 'rich') return undefined
      const surface = surfaceRef.current
      if (surface === null) return undefined
      let cancelled = false
      let timer
      const run = () => {
        timer = undefined
        if (cancelled || !surface.isConnected) return
        void syncMermaidPreviews(surface, false, () => cancelled)
      }
      const schedule = (delay = 180) => {
        if (cancelled) return
        if (timer !== undefined) clearTimeout(timer)
        timer = setTimeout(run, delay)
      }
      const observer = new MutationObserver(records => {
        if (records.every(record => isInsideMermaidPreview(record.target))) return
        schedule()
      })
      observer.observe(surface, { childList: true, subtree: true, characterData: true })
      schedule(0)
      return () => {
        cancelled = true
        if (timer !== undefined) clearTimeout(timer)
        observer.disconnect()
      }
    }, [doc?.loadId, mermaidTheme, syncMermaidPreviews, viewMode])

    useLayoutEffect(() => {
      const caret = sourceCaretRef.current
      if (caret === null) return
      const input = sourceRef.current
      if (input === null) {
        sourceCaretRef.current = null
        return
      }
      input.setSelectionRange(caret.start, caret.end)
      sourceCaretRef.current = null
    }, [sourceText])

    useLayoutEffect(() => {
      if (viewMode !== 'source' && viewMode !== 'split') return undefined
      const input = sourceRef.current
      if (input === null) return undefined
      const resize = () => {
        const active = sourceRef.current
        if (active === null) return
        active.style.height = 'auto'
        const available = active.parentElement?.clientHeight ?? 0
        active.style.height = `${Math.max(active.scrollHeight, available, 1)}px`
      }
      resize()
      window.addEventListener('resize', resize)
      return () => window.removeEventListener('resize', resize)
    }, [doc?.loadId, sourceText, viewMode])

    useEffect(() => {
      if (!focusAfterViewChangeRef.current) return
      focusAfterViewChangeRef.current = false
      if (viewMode === 'rich') {
        const surface = surfaceRef.current
        if (surface === null) return
        surface.focus()
        const selection = window.getSelection()
        if (selection !== null) {
          const range = document.createRange()
          range.selectNodeContents(surface)
          range.collapse(false)
          selection.removeAllRanges()
          selection.addRange(range)
        }
      } else if (viewMode === 'source' || viewMode === 'split') {
        sourceRef.current?.focus()
      }
    }, [doc?.loadId, viewMode])

    if (path === undefined) {
      return (
        <div className="wm-root">
          <div className="wm-state">
            <MarkdownFileIcon size={28} />
            <p className="wm-state-title">{translate('state.noFileTitle')}</p>
            <p className="wm-state-detail">{translate('state.noFileDetail')}</p>
          </div>
        </div>
      )
    }

    if (loading) {
      return (
        <div className="wm-root">
          <div className="wm-state" role="status" aria-live="polite">
            <MarkdownFileIcon size={28} />
            <p className="wm-state-detail">{translate('state.loading')}</p>
          </div>
        </div>
      )
    }

    if (loadError !== null || doc === null) {
      return (
        <div className="wm-root">
          <div className="wm-state">
            <MarkdownFileIcon size={28} />
            <p className="wm-state-title">{translate('state.loadFailed')}</p>
            <p className="wm-state-detail">{describeError(loadError, translate)}</p>
            <button type="button" className="wm-button wm-button-outline" onClick={() => setReloadKey(value => value + 1)}>
              {translate('state.retry')}
            </button>
          </div>
        </div>
      )
    }

    const fileName = doc.absolutePath.split(/[\\/]/u).pop() ?? ''
    const pathText = displayPathOf(doc.absolutePath, doc.root)
    const statusText = saving ? translate('status.saving') : dirty ? translate('status.unsaved') : translate('status.saved')
    const statusDot = saving ? 'wm-dot wm-dot-busy' : dirty ? 'wm-dot wm-dot-dirty' : 'wm-dot wm-dot-saved'
    const disabledForLoad = saving

    const handleContentClick = (event) => {
      const target = event.target
      if (!(target instanceof Element)) return
      if (target instanceof HTMLInputElement && target.type === 'checkbox') {
        if (viewMode === 'rich') {
          target.toggleAttribute('checked', target.checked)
          markChanged()
        } else {
          event.preventDefault()
        }
        return
      }
      const anchor = target.closest('a')
      if (anchor === null) return
      event.preventDefault()
      if (!(event.metaKey || event.ctrlKey)) return
      const href = anchor.getAttribute('href')
      if (href === null) return
      if (/^(?:https?:|mailto:)/iu.test(href)) {
        window.open(href, '_blank', 'noopener,noreferrer')
      } else if (href.startsWith('dsh-resource://')) {
        tab.actions.openResource(href)
      } else if (!href.startsWith('#')) {
        const targetPath = localLinkPath(doc.absolutePath, href)
        if (targetPath !== undefined) {
          tab.actions.openResource(sessionFileAddress(sessionId, targetPath))
        }
      }
    }

    return (
      <div ref={rootRef} className="wm-root">
        <div className="wm-header">
          <div className="wm-file">
            <span className="wm-file-icon"><MarkdownFileIcon size={18} /></span>
            <div className="wm-file-text">
              <span className="wm-file-name" title={doc.absolutePath}>{fileName}</span>
              <span className="wm-file-path" title={doc.absolutePath}>{pathText}</span>
            </div>
          </div>
          <div className="wm-actions">
            <span className="wm-status" role="status" aria-live="polite">
              <span className={statusDot} aria-hidden="true" />
              <span className="wm-status-text">{statusText}</span>
            </span>
            <button type="button" className="wm-button wm-button-outline" disabled={disabledForLoad}
              onClick={requestReload} title={translate('header.reload')} aria-label={translate('header.reload')}>
              <span className="wm-reload-icon" aria-hidden="true">↻</span>
              <span className="wm-reload-label">{translate('header.reload')}</span>
            </button>
            <button type="button" className="wm-button wm-button-primary" data-wm-save
              disabled={!dirty || saving} onClick={() => { void saveDocument() }}
              title={translate('header.saveTip')}>
              {saving ? translate('status.saving') : translate('header.save')}
            </button>
            {renderFactorySlot('sidebar.files.navigator.toggle', { useTabInfo })}
          </div>
        </div>
        <div className="wm-viewbar" role="group" aria-label={translate('view.label')}>
          {['split', 'source', 'preview', 'rich'].map(mode => (
            <button key={mode} type="button" className="wm-view-button"
              aria-pressed={viewMode === mode} disabled={saving}
              onClick={() => switchViewMode(mode)}>
              {translate(`view.${mode}`)}
            </button>
          ))}
        </div>
        {viewMode === 'rich' && (
          <div ref={setToolbarNode} className="wm-toolbar" role="toolbar" aria-label={translate('toolbar.label')}
            onKeyDown={handleToolbarKeyDown}
            onMouseDown={(event) => {
              if (event.target instanceof Element && event.target.closest('button') !== null) event.preventDefault()
            }}>
          <button type="button" className="wm-tool" title={translate('toolbar.undo')} aria-label={translate('toolbar.undo')}
            onClick={() => runCommand('undo')}>↶</button>
          <button type="button" className="wm-tool" title={translate('toolbar.redo')} aria-label={translate('toolbar.redo')}
            onClick={() => runCommand('redo')}>↷</button>
          <span className="wm-sep" aria-hidden="true" />
          <button type="button" className="wm-tool" onClick={() => runCommand('formatBlock', '<p>')}
            title={translate('toolbar.paragraph')} aria-label={translate('toolbar.paragraph')}
            aria-pressed={format.block === 'p'}>
            {translate('toolbar.paragraph')}
          </button>
          <button type="button" className="wm-tool wm-bold" onClick={() => runCommand('formatBlock', '<h1>')}
            title={translate('toolbar.h1')} aria-label={translate('toolbar.h1')}
            aria-pressed={format.block === 'h1'}>H1</button>
          <button type="button" className="wm-tool wm-bold" onClick={() => runCommand('formatBlock', '<h2>')}
            title={translate('toolbar.h2')} aria-label={translate('toolbar.h2')}
            aria-pressed={format.block === 'h2'}>H2</button>
          <button type="button" className="wm-tool wm-bold" onClick={() => runCommand('formatBlock', '<h3>')}
            title={translate('toolbar.h3')} aria-label={translate('toolbar.h3')}
            aria-pressed={format.block === 'h3'}>H3</button>
          <span className="wm-sep" aria-hidden="true" />
          <button type="button" className="wm-tool wm-bold" onClick={() => runCommand('bold')}
            title={translate('toolbar.bold')} aria-label={translate('toolbar.bold')}
            aria-pressed={format.bold}>B</button>
          <button type="button" className="wm-tool wm-italic" onClick={() => runCommand('italic')}
            title={translate('toolbar.italic')} aria-label={translate('toolbar.italic')}
            aria-pressed={format.italic}>I</button>
          <button type="button" className="wm-tool wm-strike" onClick={() => runCommand('strikeThrough')}
            title={translate('toolbar.strike')} aria-label={translate('toolbar.strike')}
            aria-pressed={format.strike}>S</button>
          <button type="button" className="wm-tool wm-mono" onClick={insertInlineCode}
            title={translate('toolbar.inlineCode')} aria-label={translate('toolbar.inlineCode')}>`code`</button>
          <span className="wm-sep" aria-hidden="true" />
          <button type="button" className="wm-tool" onClick={() => runCommand('insertUnorderedList')}
            title={translate('toolbar.bulletList')} aria-label={translate('toolbar.bulletList')}
            aria-pressed={format.unordered}>• ≡</button>
          <button type="button" className="wm-tool" onClick={() => runCommand('insertOrderedList')}
            title={translate('toolbar.orderedList')} aria-label={translate('toolbar.orderedList')}
            aria-pressed={format.ordered}>1. ≡</button>
          <button type="button" className="wm-tool" onClick={insertTaskList}
            title={translate('toolbar.taskList')} aria-label={translate('toolbar.taskList')}>☑</button>
          <button type="button" className="wm-tool" onClick={() => runCommand('formatBlock', '<blockquote>')}
            title={translate('toolbar.quote')} aria-label={translate('toolbar.quote')}
            aria-pressed={format.block === 'blockquote'}>❝</button>
          <button type="button" className="wm-tool" onClick={() => runCommand('formatBlock', '<pre>')}
            title={translate('toolbar.codeBlock')} aria-label={translate('toolbar.codeBlock')}
            aria-pressed={format.block === 'pre'}>▤</button>
          <span className="wm-sep" aria-hidden="true" />
          <button type="button" className="wm-tool" onClick={openLinkDialog}
            title={translate('toolbar.link')} aria-label={translate('toolbar.link')}>↗</button>
          <button type="button" className="wm-tool" onClick={insertTable}
            title={translate('toolbar.table')} aria-label={translate('toolbar.table')}>▦</button>
          <button type="button" className="wm-tool" onClick={() => runCommand('insertHorizontalRule')}
            title={translate('toolbar.divider')} aria-label={translate('toolbar.divider')}>―</button>
          <span className="wm-sep" aria-hidden="true" />
          <button type="button" className="wm-tool wm-outline-toggle" data-wm-outline-toggle
            onClick={toggleOutline}
            title={translate(outlineOpen ? 'toolbar.outlineHide' : 'toolbar.outlineShow')}
            aria-label={translate(outlineOpen ? 'toolbar.outlineHide' : 'toolbar.outlineShow')}
            aria-pressed={outlineOpen}>{translate('toolbar.outline')}</button>
          </div>
        )}
        {notice !== null && (
          <div className="wm-notice-wrap">
            <div className={`wm-notice ${notice.kind === 'error' ? 'wm-notice-error' : 'wm-notice-warn'}`} role="alert">
              <span className="wm-notice-text">{notice.message}</span>
              {notice.kind === 'conflict' && (
                <>
                  <button type="button" className="wm-button wm-button-outline" onClick={() => { void copyDraft() }}>
                    {copied ? translate('notice.copied') : translate('notice.copyDraft')}
                  </button>
                  <button type="button" className="wm-button wm-button-primary" onClick={requestReload}>
                    {translate('header.reload')}
                  </button>
                </>
              )}
            </div>
          </div>
        )}
        <div className="wm-layout">
        <div className="wm-content-wrap">
        <div className="wm-content">
          <div className="wm-paper">
            {frontmatterText !== '' && (
              <details className="wm-frontmatter">
                <summary>{translate('editor.frontmatter')}</summary>
                <p className="wm-frontmatter-note">{translate('editor.frontmatterHint')}</p>
                <textarea aria-label={translate('editor.frontmatter')} spellCheck={false}
                  value={frontmatterText}
                  onChange={(event) => { setFrontmatterText(event.target.value); markChanged() }} />
              </details>
            )}
            {viewMode === 'rich' ? (
            <div key={doc.loadId} ref={surfaceRef} className="wm-editor" contentEditable
              suppressContentEditableWarning data-wm-editor role="textbox" aria-multiline="true"
              aria-label={translate('editor.label')} spellCheck={false} data-placeholder={translate('editor.placeholder')}
              onInput={(event) => {
                markChanged()
                if (composingRef.current || event.nativeEvent?.isComposing === true) return
                const surface = surfaceRef.current
                if (surface !== null && applyMarkdownInputShortcut(surface)) refreshFormatState()
              }}
              onCompositionStart={() => { composingRef.current = true }}
              onCompositionEnd={() => { composingRef.current = false }}
              onKeyDown={(event) => {
                if (composingRef.current || event.nativeEvent?.isComposing === true) return
                const surface = surfaceRef.current
                if (surface === null) return
                if (event.altKey || event.ctrlKey || event.metaKey) return
                if (event.key === 'Tab') {
                  const result = applyMarkdownListTab(surface, event.shiftKey)
                  if (result.handled) {
                    event.preventDefault()
                    if (result.changed) {
                      markChanged()
                      refreshFormatState()
                    }
                  }
                  return
                }
                if (event.shiftKey) return
                if (event.key === 'Enter' && applyMarkdownListEnterShortcut(surface)) {
                  event.preventDefault()
                  markChanged()
                  refreshFormatState()
                } else if (event.key === 'Enter' && applyMarkdownEnterShortcut(surface)) {
                  event.preventDefault()
                  markChanged()
                  refreshFormatState()
                } else if (event.key === 'Backspace' && applyMarkdownBackspaceShortcut(surface)) {
                  event.preventDefault()
                  markChanged()
                  refreshFormatState()
                }
              }}
              onPaste={(event) => {
                const data = event.clipboardData
                if (data === null) return
                event.preventDefault()
                const html = data.getData('text/html')
                const text = data.getData('text/plain')
                if (html !== '') {
                  const clean = sanitizeFragment(html)
                  if (clean !== '') document.execCommand('insertHTML', false, clean)
                  else if (text !== '') document.execCommand('insertText', false, text)
                } else if (text !== '') {
                  document.execCommand('insertText', false, text)
                }
                markChanged()
              }}
              onClick={handleContentClick}
            />
            ) : (
              <div className={`wm-workbench wm-workbench-${viewMode}`}>
                {viewMode !== 'preview' && (
                  <textarea ref={sourceRef} className="wm-source" aria-label={translate('view.sourceLabel')}
                    spellCheck={false} value={sourceText}
                    onKeyDown={(event) => {
                      if (event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return
                      const input = event.target
                      const result = applyMarkdownSourceListTab(input.value, input.selectionStart, input.selectionEnd, event.shiftKey)
                      if (result === null) return
                      event.preventDefault()
                      if (!result.changed) return
                      setSourceText(result.value)
                      sourceCaretRef.current = { start: result.selectionStart, end: result.selectionEnd }
                      markChanged()
                    }}
                    onChange={(event) => {
                      const input = event.target
                      const converted = applyMarkdownSourceTaskShortcut(input.value, input.selectionStart ?? input.value.length)
                      setSourceText(converted === null ? input.value : converted.value)
                      markChanged()
                      if (converted !== null) {
                        sourceCaretRef.current = { start: converted.caret, end: converted.caret }
                      }
                    }} />
                )}
                {viewMode !== 'source' && (
                  <div ref={previewRef} className="wm-editor wm-preview" role="document"
                    aria-label={translate('view.previewLabel')}
                    data-placeholder={translate('view.previewEmpty')}
                    onClick={handleContentClick}
                    dangerouslySetInnerHTML={{ __html: previewHtml }} />
                )}
              </div>
            )}
          </div>
        </div>
        {viewMode === 'rich' && outlineOpen && (
          <nav className="wm-outline" aria-label={translate('outline.label')}>
            <div className="wm-outline-head">
              <span>{translate('outline.label')}</span>
              <button type="button" className="wm-outline-close" onClick={toggleOutline}
                aria-label={translate('toolbar.outlineHide')}>×</button>
            </div>
            {outlineItems.length === 0 ? (
              <p className="wm-outline-empty">{translate('outline.empty')}</p>
            ) : (
              <ol className="wm-outline-list">
                {outlineItems.map(item => (
                  <li key={item.index}>
                    <button type="button" className="wm-outline-link"
                      style={{ paddingLeft: `${12 + (item.level - 1) * 12}px` }}
                      aria-current={outlineActive === item.index ? 'location' : undefined}
                      onClick={() => jumpToOutline(item.index)}>
                      {item.text === '' ? translate('outline.untitled') : item.text}
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </nav>
        )}
        </div>
        {renderFactorySlot('sidebar.files.navigator', {
          useTabInfo,
          page: false,
          onOpen: openFromFileNavigator,
        })}
        </div>

        {dialog === 'reload' && (
          <Modal title={translate('dialog.reloadTitle')} onDismiss={() => setDialog(null)}>
            <p className="wm-modal-copy">{translate('dialog.reloadCopy')}</p>
            <div className="wm-modal-actions">
              <button type="button" className="wm-button wm-button-outline" data-autofocus onClick={() => setDialog(null)}>
                {translate('dialog.cancel')}
              </button>
              <button type="button" className="wm-button wm-button-primary" onClick={reloadNow}>
                {translate('dialog.discardAndReload')}
              </button>
            </div>
          </Modal>
        )}

        {dialog === 'close' && (
          <Modal title={translate('dialog.closeTitle')} onDismiss={() => setDialog(null)}>
            <p className="wm-modal-copy">{translate('dialog.closeCopy')}</p>
            <div className="wm-modal-actions">
              <button type="button" className="wm-button wm-button-outline" data-autofocus onClick={() => setDialog(null)}>
                {translate('dialog.cancel')}
              </button>
              <button type="button" className="wm-button wm-button-outline" onClick={discardAndClose}>
                {translate('dialog.discardAndClose')}
              </button>
              <button type="button" className="wm-button wm-button-primary" onClick={() => { void saveAndClose() }}>
                {translate('dialog.saveAndClose')}
              </button>
            </div>
          </Modal>
        )}

        {linkOpen && (
          <Modal title={translate('link.title')} onDismiss={() => { setLinkOpen(false); setLinkError('') }}>
            <label className="wm-field-label" htmlFor={linkInputId}>{translate('link.label')}</label>
            <input id={linkInputId} className="wm-input" data-autofocus value={linkValue}
              aria-invalid={linkError !== ''} aria-describedby={linkError !== '' ? linkErrorId : undefined}
              placeholder={translate('link.placeholder')}
              onChange={(event) => { setLinkValue(event.target.value); setLinkError('') }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  applyLink()
                }
              }} />
            {linkError !== '' && <p id={linkErrorId} className="wm-modal-error" role="alert">{linkError}</p>}
            <div className="wm-modal-actions">
              <button type="button" className="wm-button wm-button-outline" onClick={() => { setLinkOpen(false); setLinkError('') }}>
                {translate('dialog.cancel')}
              </button>
              <button type="button" className="wm-button wm-button-primary" onClick={applyLink}>
                {translate('link.confirm')}
              </button>
            </div>
          </Modal>
        )}
      </div>
    )
  }
}

function TabTitle({ useTabInfo, sessionId, t }) {
  const { tab } = useTabInfo()
  const dirty = useSyncExternalStore(
    subscribeDirtyChanged,
    () => dirtyTabs.has(tabKeyOf(sessionId, tab.id)),
    () => false,
  )
  return (
    <>
      <span className="wm-title-icon" aria-hidden="true"><MarkdownFileIcon size={15} /></span>
      {tab.title}
      {dirty && (
        <span className="wm-title-dirty" title={t('status.unsaved')}>
          <span aria-hidden="true">●</span>
          <span className="wm-sr-only">{t('status.unsaved')}</span>
        </span>
      )}
    </>
  )
}

function FolderDialog({ request, t, ctx, rpc }) {
  const isFile = request.kind === 'file'
  const isRename = request.mode === 'rename'
  const isDelete = request.mode === 'delete'
  const isMove = request.mode === 'move'
  const isNewFile = isFile && request.mode === 'new'
  const [name, setName] = useState(isRename ? request.name : '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const inputId = useId()
  const errorId = useId()
  const dialogKey = isFile ? 'file' : 'folder'

  const dismiss = useCallback(() => {
    if (!busy) closeFolderDialog()
  }, [busy])

  const notify = useCallback((message, success = true) => {
    try {
      ctx.contextMenus.notify(message, success)
    } catch {
      // A toast is secondary feedback; the folder operation already completed.
    }
  }, [ctx])

  const submit = async (event) => {
    event.preventDefault()
    if (busy) return
    if (isDelete) {
      if (hasUnsavedFolderTabs(ctx, request.sessionId, request.path)) {
        setError(t('folder.unsavedTabs'))
        return
      }
      setBusy(true)
      setError('')
      try {
        await rpc(isFile ? 'deleteFile' : 'deleteDirectory', { sessionId: request.sessionId, path: request.path })
        closeOpenFolderTabs(ctx, request.sessionId, request.path)
        setBusy(false)
        closeFolderDialog()
        notify(t(`${dialogKey}.deleted`, { name: request.name }))
      } catch (failure) {
        setBusy(false)
        setError(t(`${dialogKey}.deleteFailed`, { message: folderErrorMessage(failure, t) }))
      }
      return
    }
    if (isMove) {
      if (hasUnsavedFolderTabs(ctx, request.sessionId, request.path)) {
        setError(t('folder.unsavedTabs'))
        return
      }
      setBusy(true)
      setError('')
      try {
        const root = knownRoots.get(request.sessionId) ?? await workspaceRootFor(rpc, request.sessionId)
        const targetParentPath = resolveFolderTargetPath(root, name)
        const result = await rpc(isFile ? 'moveFile' : 'moveDirectory', {
          sessionId: request.sessionId,
          path: request.path,
          targetParentPath,
        })
        if (!result.unchanged) {
          const failed = rebaseOpenFolderTabs(ctx, request.sessionId, request.path, result.path)
          notify(t(`${dialogKey}.moved`, { name: result.name }))
          if (failed) notify(t('folder.retargetFailed'), false)
        }
        setBusy(false)
        closeFolderDialog()
      } catch (failure) {
        setBusy(false)
        setError(t(`${dialogKey}.moveFailed`, { message: folderErrorMessage(failure, t) }))
      }
      return
    }
    const trimmed = name.trim()
    if (!isValidFolderName(trimmed)) {
      setError(t('folder.invalid'))
      return
    }
    if (isRename && trimmed === request.name) {
      closeFolderDialog()
      return
    }
    if (isRename && hasUnsavedFolderTabs(ctx, request.sessionId, request.path)) {
      setError(t('folder.unsavedTabs'))
      return
    }
    setBusy(true)
    setError('')
    try {
      if (isRename) {
        const result = await rpc(isFile ? 'renameFile' : 'renameDirectory', {
          sessionId: request.sessionId,
          path: request.path,
          name: trimmed,
        })
        if (!result.unchanged) {
          const failed = rebaseOpenFolderTabs(ctx, request.sessionId, request.path, result.path)
          notify(t(`${dialogKey}.renamed`, { name: result.name ?? trimmed }))
          if (failed) notify(t('folder.retargetFailed'), false)
        }
      } else if (isNewFile) {
        const fileName = /\.(md|markdown)$/iu.test(trimmed) ? trimmed : `${trimmed}.md`
        const result = await rpc('createFile', {
          sessionId: request.sessionId,
          parentPath: request.parentPath,
          name: fileName,
        })
        notify(t('file.created', { name: result.name ?? fileName }))
        try {
          ctx.sidebarRight.openResource(sessionFileAddress(request.sessionId, result.path))
        } catch {
          // The file exists even if the editor tab could not be opened immediately.
        }
      } else {
        await rpc('createDirectory', { sessionId: request.sessionId, parentPath: request.parentPath, name: trimmed })
        notify(t('folder.created', { name: trimmed }))
      }
      setBusy(false)
      closeFolderDialog()
    } catch (failure) {
      setBusy(false)
      setError(t(`${dialogKey}.${isRename ? 'renameFailed' : isNewFile ? 'createFailed' : 'failed'}`, {
        message: folderErrorMessage(failure, t),
      }))
    }
  }

  const title = isDelete
    ? t(`${dialogKey}.deleteTitle`)
    : isRename
      ? t(`${dialogKey}.renameTitle`)
      : isMove
        ? t(`${dialogKey}.moveTitle`)
        : isNewFile
          ? t('file.newTitle')
          : t('folder.dialogTitle')
  const location = isDelete || isRename || isMove ? request.path : request.parentPath
  const inputLabel = isMove ? t(`${dialogKey}.moveTargetLabel`) : t(`${dialogKey}.nameLabel`)
  const inputPlaceholder = isMove ? t(`${dialogKey}.moveTargetPlaceholder`) : t(`${dialogKey}.namePlaceholder`)
  const parent = isRename ? parentDirectoryOf(request.path) : request.parentPath
  const shownName = isNewFile && name.trim() !== '' && !/\.(md|markdown)$/iu.test(name.trim())
    ? `${name.trim()}.md`
    : name.trim()
  const previewPath = isMove
    ? ''
    : `${trimDirectoryPath(parent ?? '')}/${shownName === '' ? '…' : shownName}`

  return (
    <Modal title={title} onDismiss={dismiss}>
      <form onSubmit={submit}>
        {isDelete ? (
          <>
            <p className="wm-modal-copy">{t(`${dialogKey}.deleteCopy`, { name: request.name })}</p>
            <p className="wm-field-hint">{request.path}</p>
          </>
        ) : (
          <>
            <p className="wm-modal-copy wm-folder-location">{t('folder.location', { path: location })}</p>
            <label className="wm-field-label" htmlFor={inputId}>{inputLabel}</label>
            <input id={inputId} className="wm-input" data-autofocus value={name}
              placeholder={inputPlaceholder} disabled={busy}
              aria-invalid={error !== ''} aria-describedby={error !== '' ? errorId : undefined}
              onChange={(event) => { setName(event.target.value); setError('') }} />
            <p className="wm-field-hint">
              {isMove
                ? t(`${dialogKey}.moveHint`)
                : isNewFile
                  ? t('file.newPreview', { path: previewPath })
                  : isRename
                    ? t(`${dialogKey}.renamePreview`, { path: previewPath })
                    : t('folder.preview', { path: previewPath })}
            </p>
          </>
        )}
        {error !== '' && <p id={errorId} className="wm-modal-error" role="alert">{error}</p>}
        <div className="wm-modal-actions">
          <button type="button" className="wm-button wm-button-outline" disabled={busy}
            data-autofocus={isDelete || undefined} onClick={dismiss}>
            {t('dialog.cancel')}
          </button>
          <button type="submit" className={isDelete ? 'wm-button wm-button-danger' : 'wm-button wm-button-primary'}
            disabled={busy || (!isDelete && !isMove && name.trim() === '')}>
            {busy
              ? t(isRename || isDelete || isMove ? 'folder.working' : 'folder.creating')
              : isDelete
                ? t(`${dialogKey}.deleteConfirm`)
                : isRename
                  ? t(`${dialogKey}.renameConfirm`)
                  : isMove
                    ? t(`${dialogKey}.moveConfirm`)
                    : t('folder.create')}
          </button>
        </div>
      </form>
    </Modal>
  )
}

function createFolderDialogHost(ctx, rpc) {
  return function FolderDialogHost(props) {
    const { t } = props
    const request = useSyncExternalStore(subscribeFolderDialog, getFolderDialogSnapshot, () => null)
    if (request === null) return null
    return <FolderDialog key={request.serial} request={request} t={t} ctx={ctx} rpc={rpc} />
  }
}

const dirtyTabs = new Map()
const dirtyListeners = new Set()

function notifyDirtyChanged() {
  for (const listener of dirtyListeners) {
    try {
      listener()
    } catch {
      // A title indicator must never break the editor's dirty-state bookkeeping.
    }
  }
}

function subscribeDirtyChanged(listener) {
  dirtyListeners.add(listener)
  return () => dirtyListeners.delete(listener)
}

function openFolderTabsUnder(ctx, sessionId, folderPath) {
  let tabs
  try {
    tabs = ctx.sidebarRight.openTabs?.getSnapshot?.() ?? []
  } catch {
    tabs = []
  }
  const folder = trimDirectoryPath(folderPath)
  const matches = []
  for (const tab of tabs) {
    if (tab.sessionId !== sessionId) continue
    const parsed = parseFileAddress(tab.contentId)
    if (parsed === undefined) continue
    const path = trimDirectoryPath(parsed.path)
    if (path === folder || path.startsWith(`${folder}/`)) matches.push({ tab, path })
  }
  return matches
}

function hasUnsavedFolderTabs(ctx, sessionId, folderPath) {
  for (const entry of dirtyTabs.values()) {
    if (entry.sessionId === sessionId && entry.path !== undefined && isWithinDirectory(folderPath, entry.path)) {
      return true
    }
  }
  return openFolderTabsUnder(ctx, sessionId, folderPath)
    .some(({ tab }) => dirtyTabs.has(tabKeyOf(sessionId, tab.tabId)))
}

/** Point tabs under a renamed or moved folder at the new file paths. */
function rebaseOpenFolderTabs(ctx, sessionId, oldFolder, newFolder) {
  const oldPrefix = trimDirectoryPath(oldFolder)
  const newPrefix = trimDirectoryPath(newFolder)
  let failed = false
  for (const { tab, path } of openFolderTabsUnder(ctx, sessionId, oldPrefix)) {
    const suffix = path.slice(oldPrefix.length)
    if (suffix !== '' && !suffix.startsWith('/')) continue
    try {
      ctx.sidebarRight.openResource(sessionFileAddress(sessionId, `${newPrefix}${suffix}`), {
        replaceTab: tab.tabId,
        revealIfOpened: false,
      })
    } catch {
      failed = true
      try {
        ctx.sidebarRight.close(tab.tabId)
      } catch {
        // The tab may already be gone.
      }
    }
  }
  return failed
}

/** Close clean tabs whose files were removed with their folder. */
function closeOpenFolderTabs(ctx, sessionId, folderPath) {
  for (const { tab } of openFolderTabsUnder(ctx, sessionId, folderPath)) {
    try {
      ctx.sidebarRight.close(tab.tabId)
    } catch {
      // The tab may already be gone.
    }
  }
}

const markdownStyleOwner = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
  ? crypto.randomUUID()
  : `wm-${Date.now()}-${Math.random().toString(36).slice(2)}`
let activeMarkdownStyleOwner = ''

/** Keep one style element alive even if a reload or HMR pass removed it. */
function ensureMarkdownStyle() {
  let style = document.querySelector('style[data-workspace-markdown-style]')
  if (style === null) {
    style = document.createElement('style')
    style.setAttribute('data-workspace-markdown-style', '')
    document.head.appendChild(style)
  }
  if (style.textContent !== STYLES) style.textContent = STYLES
  if (activeMarkdownStyleOwner !== '') {
    style.setAttribute('data-workspace-markdown-style-owner', activeMarkdownStyleOwner)
  }
  return style
}

function installStyles() {
  activeMarkdownStyleOwner = markdownStyleOwner
  const owner = markdownStyleOwner
  ensureMarkdownStyle()
  return () => {
    const style = document.querySelector('style[data-workspace-markdown-style]')
    if (style !== null && style.getAttribute('data-workspace-markdown-style-owner') === owner) style.remove()
  }
}

function createFolderInteractions(ctx, rpc, t) {
  const mountedSession = () => {
    try {
      return ctx.sidebarRight.mounted.getSnapshot()
    } catch {
      return undefined
    }
  }

  const notify = (message, success = true) => {
    try {
      ctx.contextMenus.notify(message, success)
    } catch {
      // A toast is secondary feedback; the folder operation already completed.
    }
  }

  let press
  let drag
  let suppressClick = false

  const clearDropTarget = () => {
    if (drag?.targetButton !== null && drag?.targetButton !== undefined) {
      drag.targetButton.removeAttribute('data-wm-drop-target')
    }
    if (drag !== undefined) {
      drag.targetButton = undefined
      drag.targetPath = undefined
    }
  }

  const dropTargetAt = (x, y) => {
    if (drag === undefined) return undefined
    const element = document.elementFromPoint(x, y)
    if (!(element instanceof Element)) return undefined
    const button = element.closest('button[aria-expanded]')
    if (button === null) return undefined
    const row = button.closest('[data-files-entry="directory"]')
    if (row === null) return undefined
    const aside = button.closest('[data-files-root]')
    if (aside === null || aside.getAttribute('data-files-root') !== drag.root) return undefined
    const path = row.getAttribute('data-files-path')
    if (path === null) return undefined
    const normalized = trimDirectoryPath(path)
    if (normalized === drag.path || normalized.startsWith(`${drag.path}/`)) return undefined
    return { button, path: normalized }
  }

  const updateDrag = (event) => {
    if (drag === undefined || event.pointerId !== drag.pointerId) return
    drag.ghost.style.left = `${event.clientX + 14}px`
    drag.ghost.style.top = `${event.clientY + 14}px`
    const target = dropTargetAt(event.clientX, event.clientY)
    if (target?.button !== drag.targetButton) {
      clearDropTarget()
      if (target !== undefined) {
        drag.targetButton = target.button
        drag.targetPath = target.path
        target.button.setAttribute('data-wm-drop-target', 'true')
      }
    }
  }

  const finishDrag = (event, cancelled) => {
    if (drag === undefined || event.pointerId !== drag.pointerId) return
    event.preventDefault()
    suppressClick = true
    setTimeout(() => { suppressClick = false }, 0)
    const source = drag.path
    const sessionId = drag.sessionId
    const kind = drag.kind
    const targetPath = cancelled ? undefined : drag.targetPath
    clearDropTarget()
    drag.ghost.remove()
    drag = undefined
    document.body.classList.remove('wm-folder-dragging')
    if (sessionId === undefined || targetPath === undefined) return
    if (hasUnsavedFolderTabs(ctx, sessionId, source)) {
      notify(t('folder.unsavedTabs'), false)
      return
    }
    void (async () => {
      try {
        const result = await rpc(kind === 'file' ? 'moveFile' : 'moveDirectory', {
          sessionId,
          path: source,
          targetParentPath: targetPath,
        })
        if (!result.unchanged) {
          const failed = rebaseOpenFolderTabs(ctx, sessionId, source, result.path)
          notify(t(kind === 'file' ? 'file.moved' : 'folder.moved', { name: result.name }))
          if (failed) notify(t('folder.retargetFailed'), false)
        }
      } catch (failure) {
        notify(t(kind === 'file' ? 'file.moveFailed' : 'folder.moveFailed', { message: folderErrorMessage(failure, t) }), false)
      }
    })()
  }

  const onPointerDown = (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey) return
    if (!(event.target instanceof Element)) return
    const row = event.target.closest('[data-files-entry]')
    if (row === null || event.target.closest('[data-files-entry]') !== row) return
    const kind = row.getAttribute('data-files-entry')
    if (kind !== 'directory' && kind !== 'file') return
    if (event.target.closest('button') === null) return
    const path = row.getAttribute('data-files-path')
    const aside = row.closest('[data-files-root]')
    const sessionId = mountedSession()
    if (path === null || aside === null || typeof sessionId !== 'string') return
    const root = aside.getAttribute('data-files-root') ?? ''
    rememberWorkspaceRoot(sessionId, root)
    press = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      path: trimDirectoryPath(path),
      kind,
      root,
      sessionId,
      name: trimDirectoryPath(path).split('/').pop() ?? trimDirectoryPath(path),
    }
  }

  const onPointerMove = (event) => {
    if (drag !== undefined) {
      if (event.pointerId !== drag.pointerId) return
      event.preventDefault()
      updateDrag(event)
      return
    }
    if (press === undefined || event.pointerId !== press.pointerId) return
    if (Math.hypot(event.clientX - press.x, event.clientY - press.y) < 7) return
    const ghost = document.createElement('div')
    ghost.className = 'wm-drag-ghost'
    ghost.setAttribute('aria-hidden', 'true')
    ghost.textContent = press.name
    ghost.style.left = `${event.clientX + 14}px`
    ghost.style.top = `${event.clientY + 14}px`
    document.body.appendChild(ghost)
    document.body.classList.add('wm-folder-dragging')
    drag = { ...press, ghost, targetButton: undefined, targetPath: undefined }
    press = undefined
    event.preventDefault()
    updateDrag(event)
  }

  const onPointerUp = (event) => {
    if (drag !== undefined && event.pointerId === drag.pointerId) {
      finishDrag(event, false)
      return
    }
    if (press !== undefined && event.pointerId === press.pointerId) press = undefined
  }

  const onPointerCancel = (event) => {
    if (drag !== undefined && event.pointerId === drag.pointerId) finishDrag(event, true)
    if (press !== undefined && event.pointerId === press.pointerId) press = undefined
  }

  const onClickCapture = (event) => {
    if (!suppressClick) return
    suppressClick = false
    event.preventDefault()
    event.stopPropagation()
  }

  document.addEventListener('click', onClickCapture, true)
  document.addEventListener('pointerdown', onPointerDown, true)
  document.addEventListener('pointermove', onPointerMove, { capture: true, passive: false })
  document.addEventListener('pointerup', onPointerUp, true)
  document.addEventListener('pointercancel', onPointerCancel, true)

  return () => {
    document.removeEventListener('click', onClickCapture, true)
    document.removeEventListener('pointerdown', onPointerDown, true)
    document.removeEventListener('pointermove', onPointerMove, true)
    document.removeEventListener('pointerup', onPointerUp, true)
    document.removeEventListener('pointercancel', onPointerCancel, true)
    if (drag !== undefined) {
      clearDropTarget()
      drag.ghost.remove()
      drag = undefined
    }
    document.body.classList.remove('wm-folder-dragging')
  }
}

async function workspaceRootFor(rpc, sessionId, signal) {
  const cached = knownRoots.get(sessionId)
  if (cached !== undefined) return cached
  const info = await rpc('workspaceInfo', { sessionId }, signal)
  rememberWorkspaceRoot(sessionId, info.root)
  return trimDirectoryPath(info.root)
}

export function apply(ctx) {
  const t = ctx.locale.bind(NS)
  const rpc = makeRpc(ctx.connection)
  const Editor = createEditorComponent(rpc)
  const FolderDialogHost = createFolderDialogHost(ctx, rpc)

  ctx.effect(() => ctx.locale.register(NS, LOCALES), 'workspace-markdown: dictionaries')
  ctx.effect(installStyles, 'workspace-markdown: styles')
  ctx.effect(() => createFolderInteractions(ctx, rpc, t), 'workspace-markdown: folder and file drag')
  ctx.effect(() => ctx.sidebarRightTabs.register({
    id: TAB_ID,
    kind: TAB_KIND,
    patterns: ['*.md', '*.markdown'],
    priority: 'extension',
    title: address => fileNameFromAddress(address) || t('type.label'),
    keepMounted: true,
  }), 'workspace-markdown: tab type')
  ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
    name: 'sidebar.right.pane.tab',
    key: TAB_ID,
    locale: NS,
  }, Editor)), 'workspace-markdown: editor body')
  ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
    name: 'sidebar.right.pane.tab.title',
    key: TAB_ID,
    locale: NS,
  }, TabTitle)), 'workspace-markdown: editor title')
  ctx.effect(() => ctx.slots.inject('shell.overlay', () => ctx.slots.register({
    name: 'shell.overlay',
    id: 'workspace-markdown-folder-dialog',
    order: 60,
    locale: NS,
  }, FolderDialogHost)), 'workspace-markdown: folder dialog host')
  ctx.effect(() => ctx.contextMenus.register({
    id: 'workspace-markdown-directory-actions',
    target: 'directory',
    order: 20,
    resolve: async (target, signal) => {
      if (typeof target.hostId === 'string' && target.hostId !== '') return []
      const path = trimDirectoryPath(target.path)
      let isRoot = false
      try {
        const root = await workspaceRootFor(rpc, target.sessionId, signal)
        isRoot = trimDirectoryPath(root) === path
      } catch {
        // The Host still protects the workspace root if this lookup cannot settle.
      }
      const openFromMenu = (request) => () => {
        openFolderDialog({ ...request, sessionId: target.sessionId })
      }
      const name = path.split(/[\\/]/u).pop() ?? path
      const actions = [
        {
          id: 'new-file',
          label: t('file.newHere'),
          run: openFromMenu({ kind: 'file', mode: 'new', parentPath: path }),
        },
        {
          id: 'new-folder',
          label: t('folder.newHere'),
          run: openFromMenu({ kind: 'folder', mode: 'new', parentPath: path }),
        },
      ]
      if (!isRoot) {
        actions.push(
          {
            id: 'rename-folder',
            label: t('folder.rename'),
            run: openFromMenu({ kind: 'folder', mode: 'rename', path, name }),
          },
          {
            id: 'move-folder',
            label: t('folder.moveTo'),
            run: openFromMenu({ kind: 'folder', mode: 'move', path, name }),
          },
          {
            id: 'delete-folder',
            label: t('folder.delete'),
            danger: true,
            separatorBefore: true,
            run: openFromMenu({ kind: 'folder', mode: 'delete', path, name }),
          },
        )
      }
      return actions
    },
  }), 'workspace-markdown: directory actions')
  ctx.effect(() => ctx.contextMenus.register({
    id: 'workspace-markdown-file-actions',
    target: 'file',
    order: 20,
    resolve: (target) => {
      if (typeof target.hostId === 'string' && target.hostId !== '') return []
      const path = trimDirectoryPath(target.path)
      const name = path.split(/[\\/]/u).pop() ?? path
      const openFromMenu = (request) => () => {
        openFolderDialog({ ...request, kind: 'file', sessionId: target.sessionId })
      }
      return [
        {
          id: 'rename-file',
          label: t('file.rename'),
          run: openFromMenu({ mode: 'rename', path, name }),
        },
        {
          id: 'move-file',
          label: t('file.moveTo'),
          run: openFromMenu({ mode: 'move', path, name }),
        },
        {
          id: 'delete-file',
          label: t('file.delete'),
          danger: true,
          separatorBefore: true,
          run: openFromMenu({ mode: 'delete', path, name }),
        },
      ]
    },
  }), 'workspace-markdown: file actions')
  ctx.effect(() => ctx.sidebarRight.registerCloseHandler(TAB_KIND, (sessionId, tab) => {
    const key = tabKeyOf(sessionId, tab.id)
    const entry = dirtyTabs.get(key)
    if (entry === undefined) return
    if (entry.allowClose) {
      dirtyTabs.delete(key)
      notifyDirtyChanged()
      return
    }
    entry.requestClose()
    const error = new Error(t('dialog.closeBlocked'))
    error.code = 'workspace-md/close-blocked'
    throw error
  }), 'workspace-markdown: close guard')
}
