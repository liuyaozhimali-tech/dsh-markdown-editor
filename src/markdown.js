/**
 * Markdown <-> editable HTML helpers shared by the visual editor.
 *
 * marked produces candidate HTML, DOMPurify removes active content, and
 * Turndown turns the edited result back into GFM Markdown. Relative image
 * destinations are displayed through DSH's authenticated `/api/file` route;
 * their authored spelling is kept in `data-md-src` so saving does not leak that
 * runtime URL back into the document.
 */
import { marked } from 'marked'
import TurndownService from 'turndown'
import { gfm } from 'turndown-plugin-gfm'
import DOMPurify from 'dompurify'
import { diffChars } from 'diff'
import { MERMAID_PREVIEW_ATTRIBUTE, MERMAID_SPACER_ATTRIBUTE } from './mermaid.js'

const ALLOWED_TAGS = [
  'p', 'br', 'div',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'strong', 'b', 'em', 'i', 's', 'del', 'strike',
  'code', 'pre', 'blockquote',
  'ul', 'ol', 'li',
  'a', 'img', 'hr',
  'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
  'input', 'span',
]

const ALLOWED_ATTRIBUTES = [
  'href', 'title', 'src', 'alt', 'class', 'type', 'checked', 'disabled',
  'align', 'colspan', 'rowspan', 'start', 'data-md-src', 'data-md-marker', 'data-md-delimiter',
]

export const SANITIZE_OPTIONS = {
  ALLOWED_TAGS,
  ALLOWED_ATTR: ALLOWED_ATTRIBUTES,
  ALLOW_DATA_ATTR: false,
  ALLOW_ARIA_ATTR: false,
  FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'form', 'button', 'textarea', 'select', 'option'],
  FORBID_ATTR: ['style', 'id', 'name', 'srcset', 'formaction'],
}

/** Remove active content from one HTML fragment before it enters the editor. */
export function sanitizeFragment(html) {
  return DOMPurify.sanitize(html, SANITIZE_OPTIONS)
}

/** Split a leading YAML frontmatter fence from the editable Markdown body. */
export function splitFrontmatter(text) {
  let value = text
  let bom = ''
  if (value.charCodeAt(0) === 0xfeff) {
    bom = '\ufeff'
    value = value.slice(1)
  }
  const match = /^---[ \t]*\n[\s\S]*?\n(?:---|\.\.\.)[ \t]*(?:\n|$)/.exec(value)
  if (match === null) return { bom, frontmatter: '', body: value }
  return { bom, frontmatter: match[0], body: value.slice(match[0].length) }
}

function isAbsolutePath(value) {
  return value.startsWith('/') || /^[A-Za-z]:[\\/]/.test(value) || value.startsWith('\\\\')
}

/** Decode percent escapes only when they stand for non-ASCII text. */
function decodeUnicodeEscapes(value) {
  return value.replace(/(?:%[0-9A-Fa-f]{2})+/gu, (sequence) => {
    try {
      const decoded = decodeURIComponent(sequence)
      return /[^\x00-\x7f]/u.test(decoded) ? decoded : sequence
    } catch {
      return sequence
    }
  })
}

function normalizePath(value) {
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

/**
 * Turn one authored image destination into an authenticated file URL.
 * Remote URLs and data URLs are left to the browser and to DOMPurify.
 */
export function resolveImageSource(baseUri, documentPath, destination) {
  if (/^(?:https?:|data:image\/|blob:)/iu.test(destination)) return destination
  if (/^[A-Za-z][A-Za-z\d+.-]*:/u.test(destination) || destination.startsWith('//')) return undefined
  const suffixAt = destination.search(/[?#]/u)
  const suffix = suffixAt === -1 ? '' : destination.slice(suffixAt)
  const raw = suffixAt === -1 ? destination : destination.slice(0, suffixAt)
  let decoded
  try {
    decoded = decodeURIComponent(raw)
  } catch {
    return undefined
  }
  if (decoded === '') return undefined
  let resolved = decoded
  if (!isAbsolutePath(decoded)) {
    if (typeof documentPath !== 'string' || documentPath === '') return undefined
    resolved = documentPath.replace(/[^/\\]*$/u, '') + decoded
  }
  resolved = normalizePath(resolved)
  if (!isAbsolutePath(resolved)) return undefined
  try {
    return new URL(`api/file?path=${encodeURIComponent(resolved)}${suffix}`, baseUri).href
  } catch {
    return undefined
  }
}

/** Collect list tokens in the same document order as their rendered DOM lists. */
function collectMarkdownLists(tokens, result = []) {
  for (const token of tokens) {
    if (token.type === 'list') {
      result.push(token)
      for (const item of token.items ?? []) collectMarkdownLists(item.tokens ?? [], result)
    } else if (Array.isArray(token.tokens)) {
      collectMarkdownLists(token.tokens, result)
    }
  }
  return result
}

/**
 * Convert Markdown to sanitized HTML for the contenteditable surface.
 * @param markdown - body only (frontmatter is handled separately).
 * @param options - absolute document path and the application base URI.
 */
export function markdownToEditorHtml(markdown, options = {}) {
  const source = String(markdown ?? '')
  const raw = marked.parse(source, { async: false, gfm: true, breaks: false })
  const template = document.createElement('template')
  template.innerHTML = sanitizeFragment(typeof raw === 'string' ? raw : '')
  const content = template.content

  const lists = collectMarkdownLists(marked.lexer(source, { gfm: true, breaks: false }))
  const listElements = content.querySelectorAll('ul, ol')
  for (let index = 0; index < Math.min(lists.length, listElements.length); index += 1) {
    const token = lists[index]
    const list = listElements[index]
    if (token.ordered !== (list.tagName === 'OL')) continue
    const firstLine = token.raw.split(/\r?\n/u)[0]
    if (token.ordered) {
      const match = /^[ \t]*(?:>\s*)*\d+([.)])[ \t]+/u.exec(firstLine)
      if (match !== null) list.setAttribute('data-md-delimiter', match[1])
    } else {
      const match = /^[ \t]*(?:>\s*)*([-*+])[ \t]+/u.exec(firstLine)
      if (match !== null) list.setAttribute('data-md-marker', match[1])
    }
  }

  for (const image of content.querySelectorAll('img')) {
    const src = image.getAttribute('src')
    if (src === null || src === '') {
      image.remove()
      continue
    }
    if (/^(?:https?:|data:image\/|blob:)/iu.test(src) || src.startsWith('/')) continue
    const resolved = resolveImageSource(options.baseUri ?? document.baseURI, options.absolutePath, src)
    if (resolved === undefined) {
      image.remove()
      continue
    }
    image.setAttribute('data-md-src', decodeUnicodeEscapes(src))
    image.setAttribute('src', resolved)
  }

  for (const checkbox of content.querySelectorAll('input[type="checkbox"]')) {
    checkbox.removeAttribute('disabled')
    checkbox.closest('li')?.classList.add('wm-task-item')
  }

  for (const anchor of content.querySelectorAll('a')) {
    const href = anchor.getAttribute('href')
    // marked percent-encodes non-ASCII destinations. Keep the authored spelling
    // (e.g. links to Chinese-named notes) without decoding ASCII escapes such as
    // %20 or %28, which are part of a URL that needs no Markdown delimiters.
    if (href !== null) anchor.setAttribute('href', decodeUnicodeEscapes(href))
    anchor.setAttribute('rel', 'noopener noreferrer')
  }
  return template.innerHTML
}

let converter

function markdownConverter() {
  if (converter !== undefined) return converter
  converter = new TurndownService({
    headingStyle: 'atx',
    hr: '---',
    bulletListMarker: '-',
    codeBlockStyle: 'fenced',
    fence: '```',
    emDelimiter: '*',
    strongDelimiter: '**',
    linkStyle: 'inlined',
    br: '  ',
  })
  converter.use(gfm)
  converter.addRule('workspaceTaskList', {
    filter: node => node.type === 'checkbox' && (
      node.parentNode?.nodeName === 'LI'
      || (node.parentNode?.nodeName === 'P' && node.parentNode?.parentNode?.nodeName === 'LI')
    ),
    // The text following marked's checkbox starts with the single space that
    // separated it in Markdown, so the marker itself does not add another.
    replacement: (_content, node) => (node.checked ? '[x]' : '[ ]'),
  })
  converter.addRule('workspaceFencedCodeBlock', {
    filter: node => node.nodeName === 'PRE',
    replacement: (_content, node) => {
      const code = node.firstElementChild !== null && node.firstElementChild.nodeName === 'CODE'
        ? node.firstElementChild
        : node
      const text = code.textContent ?? ''
      const language = /(?:^|\s)language-([^\s]+)/u.exec(code.getAttribute('class') ?? '')?.[1] ?? ''
      const longestFence = Math.max(0, ...(text.match(/`+/gu) ?? []).map(run => run.length))
      const fence = '`'.repeat(Math.max(3, longestFence + 1))
      return `\n\n${fence}${language}\n${text.replace(/\n$/u, '')}\n${fence}\n\n`
    },
  })
  converter.addRule('workspaceListItem', {
    filter: 'li',
    replacement: (content, node) => {
      const parent = node.parentNode
      const ordered = parent?.nodeName === 'OL'
      const start = parent?.getAttribute('start')
      const position = Array.prototype.indexOf.call(parent?.children ?? [], node)
      const startNumber = start === null || start === undefined || start === '' ? 1 : Number(start)
      const orderedDelimiter = parent?.getAttribute('data-md-delimiter') ?? '.'
      const unorderedMarker = parent?.getAttribute('data-md-marker') ?? converter.options.bulletListMarker
      const marker = ordered ? `${startNumber + position}${orderedDelimiter} ` : `${unorderedMarker} `
      content = content
        .replace(/^\n+/u, '')
        .replace(/\n+$/u, '\n')
        .replace(/\n/gu, `\n${' '.repeat(marker.length)}`)
      return marker + content + (node.nextSibling !== null && !/\n$/u.test(content) ? '\n' : '')
    },
  })
  converter.addRule('workspaceImageSource', {
    filter: 'img',
    replacement: (_content, node) => {
      const src = node.getAttribute('data-md-src') ?? node.getAttribute('src') ?? ''
      if (src === '') return ''
      const alt = (node.getAttribute('alt') ?? '').replace(/[[\]]/gu, '\\$&')
      const title = (node.getAttribute('title') ?? '').replace(/"/gu, '\\"')
      const destination = /[\s()]/u.test(src) ? `<${src.replace(/>/gu, '%3E')}>` : src
      return `![${alt}](${destination}${title !== '' ? ` "${title}"` : ''})`
    },
  })
  converter.addRule('workspaceLinkDestination', {
    filter: node => node.nodeName === 'A' && node.getAttribute('href') !== null,
    replacement: (content, node) => {
      const href = node.getAttribute('href') ?? ''
      const destination = /[\s()]/u.test(href) ? `<${href.replace(/>/gu, '%3E')}>` : href
      const title = (node.getAttribute('title') ?? '').replace(/"/gu, '\\"')
      return `[${content || href}](${destination}${title !== '' ? ` "${title}"` : ''})`
    },
  })
  return converter
}

/**
 * Serialize edited HTML back to GFM Markdown.
 * The editor HTML is sanitized again so a pasted or browser-authored node
 * cannot smuggle active content into the saved file.
 */
export function editorHtmlToMarkdown(html) {
  const template = document.createElement('template')
  template.innerHTML = String(html ?? '')
  for (const checkbox of template.content.querySelectorAll('input[type="checkbox"]')) {
    let next = checkbox.nextSibling
    while (next !== null && next.nodeType === 3 && next.nodeValue === '') next = next.nextSibling
    if (next !== null && next.nodeType === 3) {
      // Chrome can turn the separator after a checkbox into an NBSP while
      // the user edits the task text. GFM needs an ordinary space.
      next.nodeValue = next.nodeValue.replace(/^[\u00a0 ]+/u, match => match.replace(/\u00a0/gu, ' '))
    }
  }
  // Rendered diagrams live inside the rich-text DOM for immediate feedback.
  // They are presentation only: never serialize their SVG or labels.
  for (const preview of template.content.querySelectorAll(`[${MERMAID_PREVIEW_ATTRIBUTE}]`)) {
    preview.remove()
  }
  for (const spacer of template.content.querySelectorAll(`[${MERMAID_SPACER_ATTRIBUTE}]`)) {
    if (spacer.textContent.replace(/\u200b/gu, '').trim() === '' && spacer.querySelector('img,hr') === null) {
      spacer.remove()
    }
  }
  const clean = sanitizeFragment(template.innerHTML.replace(/\u200b/gu, ''))
  return markdownConverter().turndown(clean)
}

function sourceBoundaryMap(base, source) {
  const map = new Array(base.length + 1)
  let basePosition = 0
  let sourcePosition = 0
  for (const part of diffChars(base, source)) {
    const length = part.value.length
    if (part.added) {
      sourcePosition += length
      continue
    }
    if (part.removed) {
      map[basePosition] = sourcePosition
      basePosition += length
      map[basePosition] = sourcePosition
      continue
    }
    for (let offset = 0; offset <= length; offset += 1) {
      map[basePosition + offset] = sourcePosition + offset
    }
    basePosition += length
    sourcePosition += length
  }
  map[base.length] = source.length
  let last = 0
  for (let position = 0; position <= base.length; position += 1) {
    if (map[position] === undefined) map[position] = last
    else last = map[position]
  }
  return map
}

/**
 * Rebase a canonical Markdown diff onto the user's originally formatted source.
 * Switching to rich text and back should not rewrite plain bullet markers,
 * emphasis delimiters, blank lines, or spacing that the user did not edit.
 */
export function rebaseMarkdownEdit(source, base, next) {
  if (base === next) return source
  const boundaryMap = sourceBoundaryMap(base, source)
  const hunks = []
  let basePosition = 0
  let pending
  for (const part of diffChars(base, next)) {
    if (part.added) {
      pending ??= { start: basePosition, end: basePosition, text: '' }
      pending.text += part.value
    } else if (part.removed) {
      pending ??= { start: basePosition, end: basePosition, text: '' }
      pending.end += part.value.length
      basePosition += part.value.length
    } else {
      if (pending !== undefined) {
        hunks.push(pending)
        pending = undefined
      }
      basePosition += part.value.length
    }
  }
  if (pending !== undefined) hunks.push(pending)

  const operations = []
  for (const hunk of hunks) {
    const start = boundaryMap[hunk.start]
    const end = boundaryMap[hunk.end]
    if (!Number.isInteger(start) || !Number.isInteger(end) || start > end) return next
    operations.push({ start, end, text: hunk.text })
  }
  operations.sort((a, b) => a.start - b.start)
  for (let index = 1; index < operations.length; index += 1) {
    if (operations[index].start < operations[index - 1].end) return next
  }

  let result = source
  for (let index = operations.length - 1; index >= 0; index -= 1) {
    const operation = operations[index]
    result = `${result.slice(0, operation.start)}${operation.text}${result.slice(operation.end)}`
  }
  return result
}
