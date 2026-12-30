/**
 * Markdown input rules for the contenteditable editor.
 *
 * These convert commonly typed Markdown shorthand while the user types:
 * headings, lists, task lists, quotes, fenced code blocks, horizontal rules,
 * bold, italic, strikethrough, inline code, and links.
 */

const BLOCK_TAGS = new Set([
  'P', 'DIV', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'LI', 'BLOCKQUOTE', 'PRE', 'TD', 'TH',
])
const CODE_TAGS = new Set(['PRE', 'CODE'])

function selectionOf(root) {
  const selection = window.getSelection()
  if (selection === null || selection.rangeCount === 0) return undefined
  if (selection.anchorNode === null || selection.focusNode === null) return undefined
  if (!root.contains(selection.anchorNode) || !root.contains(selection.focusNode)) return undefined
  if (!selection.isCollapsed) return undefined
  return { selection, range: selection.getRangeAt(0) }
}

function closestUp(root, node, test) {
  let element = node !== null && node.nodeType === 1 ? node : node?.parentElement ?? null
  while (element !== null && element !== root) {
    if (test(element)) return element
    element = element.parentElement
  }
  return null
}

function nearestBlock(root, node) {
  return closestUp(root, node, element => BLOCK_TAGS.has(element.tagName))
}

/**
 * A brand-new, empty editor lets Chrome type directly under the contenteditable
 * root, outside any paragraph. Wrap that top-level text in a paragraph before
 * matching a block shortcut so `# ` still becomes a heading in a new file.
 */
function ensureTopLevelBlock(root, range) {
  const existing = nearestBlock(root, range.startContainer)
  if (existing !== null) return existing
  const start = range.startContainer
  if (start === root || start.parentNode === null) return null
  let top = start
  while (top.parentNode !== null && top.parentNode !== root) top = top.parentNode
  if (top.parentNode !== root) return null
  const paragraph = document.createElement('p')
  root.insertBefore(paragraph, top)
  paragraph.appendChild(top)
  return paragraph
}

function isInside(root, node, names) {
  return closestUp(root, node, element => names.has(element.tagName)) !== null
}

function textBefore(block, range) {
  const before = document.createRange()
  before.selectNodeContents(block)
  before.setEnd(range.startContainer, range.startOffset)
  return before.toString()
}

function textAfter(block, range) {
  const after = document.createRange()
  after.setStart(range.endContainer, range.endOffset)
  after.setEnd(block, block.childNodes.length)
  return after.toString()
}

function removePrefix(block, range) {
  const prefix = document.createRange()
  prefix.setStart(block, 0)
  prefix.setEnd(range.endContainer, range.endOffset)
  prefix.deleteContents()
}

/** Mark the caret boundary so a task conversion can restore it after moving nodes. */
function markCaretPosition(range) {
  const marker = document.createTextNode('\u200b')
  const insertion = range.cloneRange()
  insertion.collapse(true)
  insertion.insertNode(marker)
  return marker
}

function removePrefixBeforeMarker(block, marker) {
  const prefix = document.createRange()
  prefix.setStart(block, 0)
  prefix.setEnd(marker, 0)
  prefix.deleteContents()
}

function restoreCaretBeforeMarker(marker) {
  const parent = marker.parentNode
  if (parent === null) {
    marker.remove()
    return
  }
  const index = Array.prototype.indexOf.call(parent.childNodes, marker)
  const next = marker.nextSibling
  marker.remove()
  const selection = window.getSelection()
  if (selection === null) return
  const range = document.createRange()
  if (next !== null && next.nodeType === Node.TEXT_NODE) range.setStart(next, 0)
  else if (next !== null && next.nodeType === Node.ELEMENT_NODE) {
    const text = document.createTreeWalker(next, NodeFilter.SHOW_TEXT).nextNode()
    if (text === null) range.setStart(parent, index)
    else range.setStart(text, 0)
  } else range.setStart(parent, index)
  range.collapse(true)
  selection.removeAllRanges()
  selection.addRange(range)
}

function stripPlaceholderBreaks(block) {
  for (const br of [...block.querySelectorAll('br')]) br.remove()
}

function putCaretInText(node, offset = node.nodeValue?.length ?? 0) {
  const selection = window.getSelection()
  if (selection === null) return
  const range = document.createRange()
  range.setStart(node, offset)
  range.collapse(true)
  selection.removeAllRanges()
  selection.addRange(range)
}

/**
 * Give a fresh block a text-node caret instead of an element-boundary caret.
 * Chrome's Chinese IME starts composition only from a text node; an
 * element-level caret lets the first pinyin letter (e.g. "g") leak out before
 * the composed characters. The zero-width space is stripped when saving.
 */
function seedEditable(element) {
  const seed = document.createTextNode('\u200b')
  element.appendChild(seed)
  putCaretInText(seed)
  return seed
}

function replaceBlock(block, tagName) {
  const wrapper = document.createElement(tagName)
  while (block.firstChild !== null) wrapper.appendChild(block.firstChild)
  block.replaceWith(wrapper)
  seedEditable(wrapper)
  return wrapper
}

function replaceWithList(block, ordered, startNumber) {
  const list = document.createElement(ordered ? 'ol' : 'ul')
  if (ordered && startNumber !== 1) list.setAttribute('start', String(startNumber))
  const item = document.createElement('li')
  while (block.firstChild !== null) item.appendChild(block.firstChild)
  list.appendChild(item)
  block.replaceWith(list)
  seedEditable(item)
  return list
}

function replaceWithTask(block, checked, preserveCaret = false) {
  const list = document.createElement('ul')
  const item = document.createElement('li')
  item.className = 'wm-task-item'
  while (block.firstChild !== null) item.appendChild(block.firstChild)
  const checkbox = document.createElement('input')
  checkbox.type = 'checkbox'
  checkbox.checked = checked
  if (checked) checkbox.setAttribute('checked', '')
  item.insertBefore(checkbox, item.firstChild)
  item.insertBefore(document.createTextNode(' '), checkbox.nextSibling)
  list.appendChild(item)
  block.replaceWith(list)
  if (!preserveCaret) seedEditable(item)
  return list
}

function replaceWithFence(block, language) {
  const pre = document.createElement('pre')
  const code = document.createElement('code')
  if (language !== '') code.className = `language-${language.replace(/[^A-Za-z0-9_+-]/gu, '')}`
  pre.appendChild(code)
  block.replaceWith(pre)
  seedEditable(code)
  return pre
}

function replaceWithRule(block) {
  const rule = document.createElement('hr')
  const paragraph = document.createElement('p')
  block.replaceWith(rule)
  rule.after(paragraph)
  seedEditable(paragraph)
  return rule
}

function canApplyBlockShortcut(root, block, node) {
  return (block.tagName === 'P' || block.tagName === 'DIV')
    && !isInside(root, node, new Set(['LI', 'PRE', 'BLOCKQUOTE', 'TD', 'TH']))
}

function applyBlockShortcut(root, block, range) {
  if (!canApplyBlockShortcut(root, block, range.startContainer)) return false
  const before = textBefore(block, range).replace(/\u200b/gu, '')
  const trailing = textAfter(block, range).replace(/\u200b/gu, '')

  const task = /^(?:[-*+] )?\[([ xX]?)\][ \u00a0]$/.exec(before)
  const heading = /^(#{1,6})[ \u00a0]$/.exec(before)
  const quote = /^>[ \u00a0]$/.exec(before)
  const unordered = /^[-*+][ \u00a0]$/.exec(before)
  const ordered = /^(\d+)[.)][ \u00a0]$/.exec(before)
  const fence = /^```([A-Za-z0-9_+-]*)[\s\u00a0]$/.exec(before)

  if (fence !== null) {
    if (trailing.trim() !== '') return false
    stripPlaceholderBreaks(block)
    replaceWithFence(block, fence[1])
    return true
  }
  if (task !== null) {
    const marker = trailing.trim() === '' ? null : markCaretPosition(range)
    if (marker !== null) removePrefixBeforeMarker(block, marker)
    else removePrefix(block, range)
    stripPlaceholderBreaks(block)
    replaceWithTask(block, task[1].toLowerCase() === 'x', marker !== null)
    if (marker !== null) restoreCaretBeforeMarker(marker)
    return true
  }
  if (trailing.trim() !== '') return false
  if (heading !== null || quote !== null || unordered !== null || ordered !== null) {
    removePrefix(block, range)
    stripPlaceholderBreaks(block)
    if (heading !== null) replaceBlock(block, `h${heading[1].length}`)
    else if (quote !== null) replaceBlock(block, 'blockquote')
    else if (unordered !== null) replaceWithList(block, false, 1)
    else if (ordered !== null) replaceWithList(block, true, Number(ordered[1]))
    return true
  }
  return false
}

function taskCheckboxOf(li) {
  const direct = Array.from(li.children).find(child => child.tagName === 'INPUT' && child.type === 'checkbox')
  if (direct !== undefined) return direct
  for (const child of li.children) {
    if (child.tagName !== 'P' && child.tagName !== 'DIV') continue
    const nested = child.querySelector(':scope > input[type="checkbox"]')
    if (nested !== null) return nested
  }
  return null
}

function convertListItemToTask(li, checked, preserveCaret = false) {
  let checkbox = taskCheckboxOf(li)
  if (checkbox === null) {
    checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    li.insertBefore(checkbox, li.firstChild)
    li.insertBefore(document.createTextNode(' '), checkbox.nextSibling)
  }
  checkbox.checked = checked
  checkbox.toggleAttribute('checked', checked)
  li.classList.add('wm-task-item')
  if (!preserveCaret) seedEditable(li)
  return true
}

function applyListItemShortcut(root, li, range) {
  const trailing = textAfter(li, range).replace(/\u200b/gu, '')
  let before = textBefore(li, range).replace(/\u200b/gu, '')
  const alreadyTask = taskCheckboxOf(li) !== null
  if (alreadyTask) before = before.replace(/^[ \u00a0]+/u, '')
  const task = /^(?:[-*+] )?\[([ xX]?)\][ \u00a0]$/u.exec(before)
  const heading = /^(#{1,6})[ \u00a0]$/u.exec(before)
  const quote = /^>[ \u00a0]$/u.exec(before)
  const unordered = /^[-*+][ \u00a0]$/u.exec(before)
  const ordered = /^(\d+)[.)][ \u00a0]$/u.exec(before)
  const fence = /^```([A-Za-z0-9_+-]*)[\s\u00a0]$/u.exec(before)
  if (task !== null) {
    if (alreadyTask && trailing.trim() !== '') return false
    const marker = trailing.trim() === '' ? null : markCaretPosition(range)
    if (marker !== null) removePrefixBeforeMarker(li, marker)
    else removePrefix(li, range)
    stripPlaceholderBreaks(li)
    const converted = convertListItemToTask(li, task[1].toLowerCase() === 'x', marker !== null)
    if (marker !== null) restoreCaretBeforeMarker(marker)
    return converted
  }
  if (trailing.trim() !== '') return false
  if (heading !== null || quote !== null || fence !== null) {
    const startNode = range.startContainer
    const startOffset = range.startOffset
    const endNode = range.endContainer
    const endOffset = range.endOffset
    const paragraph = liftListItem(li)
    if (paragraph === null) return false
    const clamp = (node, offset) => node.nodeType === 3 ? Math.min(offset, node.nodeValue.length) : offset
    const restored = document.createRange()
    restored.setStart(startNode, clamp(startNode, startOffset))
    restored.setEnd(endNode, clamp(endNode, endOffset))
    return applyBlockShortcut(root, paragraph, restored)
  }
  if (unordered !== null || ordered !== null) {
    removePrefix(li, range)
    stripPlaceholderBreaks(li)
    seedEditable(li)
    return true
  }
  return false
}

const INLINE_RULES = [
  { pattern: /(?<!\\)\*\*([^*\n]+)\*\*$/u, tag: 'strong' },
  { pattern: /(?<!\\)__([^_\n]+)__$/u, tag: 'strong' },
  { pattern: /(?<!\\)~~([^~\n]+)~~$/u, tag: 'strike' },
  { pattern: /(?<!\\)\*([^*\n]+)\*$/u, tag: 'em' },
  { pattern: /(?<!\\)_([^_\n]+)_$/u, tag: 'em' },
  { pattern: /(?<!\\)`([^`\n]+)`$/u, tag: 'code' },
]

function applyInlineShortcut(root, range) {
  const node = range.startContainer
  if (node.nodeType !== Node.TEXT_NODE) return false
  if (isInside(root, node, CODE_TAGS)) return false
  if (closestUp(root, node, element => element.tagName === 'A') !== null) return false

  const text = node.nodeValue?.slice(0, range.startOffset) ?? ''
  for (const rule of INLINE_RULES) {
    const match = rule.pattern.exec(text)
    if (match === null) continue
    const start = text.length - match[0].length
    const marker = match[0][0]
    if (start > 0 && (text[start - 1] === marker || text[start - 1] === '\\')) continue

    const target = document.createRange()
    target.setStart(node, start)
    target.setEnd(node, range.startOffset)
    target.deleteContents()
    const element = document.createElement(rule.tag)
    element.textContent = match[1]
    target.insertNode(element)
    putCaretAfter(element)
    return true
  }

  const link = /(?<!\\)\[([^\]\n]+)\]\(([^)\s]+)\)$/u.exec(text)
  if (link !== null) {
    const start = text.length - link[0].length
    if (start > 0 && (text[start - 1] === '\\' || text[start - 1] === '[')) return false
    const target = document.createRange()
    target.setStart(node, start)
    target.setEnd(node, range.startOffset)
    target.deleteContents()
    const anchor = document.createElement('a')
    anchor.setAttribute('href', link[2])
    anchor.setAttribute('rel', 'noopener noreferrer')
    anchor.textContent = link[1]
    target.insertNode(anchor)
    putCaretAfter(anchor)
    return true
  }
  return false
}

function putCaretAfter(node) {
  const selection = window.getSelection()
  if (selection === null) return
  // A caret placed directly after an inline element often keeps its format in
  // contenteditable (the next Chinese character would become bold/code/link).
  // A non-visible separator keeps the caret in unformatted text.
  const separator = document.createTextNode('\u200b')
  node.after(separator)
  const range = document.createRange()
  range.setStart(separator, 1)
  range.collapse(true)
  selection.removeAllRanges()
  selection.addRange(range)
}

/**
 * Handle a Markdown block or inline shortcut after an input event.
 * @param root - the contenteditable editor surface.
 * @returns whether the DOM was rewritten.
 */
export function applyMarkdownInputShortcut(root) {
  const current = selectionOf(root)
  if (current === undefined) return false
  const element = current.range.startContainer.nodeType === 1
    ? current.range.startContainer
    : current.range.startContainer.parentElement
  if (element === null || isInside(root, element, CODE_TAGS)) return false
  const listItem = closestUp(root, current.range.startContainer, element => element.tagName === 'LI')
  if (listItem !== null && applyListItemShortcut(root, listItem, current.range)) return true
  const block = ensureTopLevelBlock(root, current.range)
  if (block === null) {
    return applyInlineShortcut(root, current.range)
  }
  return applyBlockShortcut(root, block, current.range) || applyInlineShortcut(root, current.range)
}

/**
 * Handle the Enter key for fenced-code and horizontal-rule shortcuts.
 * @param root - the contenteditable editor surface.
 * @returns whether the caller should prevent the default Enter insertion.
 */
export function applyMarkdownEnterShortcut(root) {
  const current = selectionOf(root)
  if (current === undefined) return false
  if (isInside(root, current.range.startContainer, CODE_TAGS)) return false
  const block = ensureTopLevelBlock(root, current.range)
  if (block === null) return false
  if (!canApplyBlockShortcut(root, block, current.range.startContainer)) return false
  if (textAfter(block, current.range).replace(/\u200b/gu, '').trim() !== '') return false
  const before = textBefore(block, current.range).replace(/\u200b/gu, '')

  const fence = /^```([A-Za-z0-9_+-]*)$/u.exec(before)
  if (fence !== null) {
    replaceWithFence(block, fence[1])
    return true
  }
  if (/^(?:---|\*\*\*|___)$/u.test(before)) {
    replaceWithRule(block)
    return true
  }
  return false
}

function putCaretAtStart(block) {
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT)
  const first = walker.nextNode()
  if (first !== null) {
    putCaretInText(first, 0)
    return
  }
  const seed = document.createTextNode('\u200b')
  block.insertBefore(seed, block.firstChild)
  putCaretInText(seed)
}

/** Remove a task checkbox at the start of the emerging paragraph. */
function stripLeadingTaskMarker(paragraph) {
  const checkbox = paragraph.querySelector('input[type="checkbox"]')
  if (checkbox === null) return
  const before = document.createRange()
  before.setStart(paragraph, 0)
  before.setEndBefore(checkbox)
  if (before.toString().replace(/\u200b/gu, '').trim() !== '') return
  checkbox.remove()
  const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT)
  let first = walker.nextNode()
  while (first !== null) {
    const current = first.nodeValue ?? ''
    const trimmed = current.replace(/^\s+/u, '')
    if (trimmed !== current) first.nodeValue = trimmed
    if (trimmed !== '') break
    first = walker.nextNode()
  }
}

function liftListItem(li) {
  const list = li.parentElement
  if (list === null || (list.tagName !== 'UL' && list.tagName !== 'OL')) return null
  const items = Array.from(list.children).filter(child => child.tagName === 'LI')
  const index = items.indexOf(li)
  if (index < 0) return null
  const blockChildren = Array.from(li.children).filter(child =>
    /^(?:P|DIV|PRE|BLOCKQUOTE|UL|OL|TABLE)$/u.test(child.tagName))
  let paragraph
  if (blockChildren.length === 0) {
    paragraph = document.createElement('p')
    while (li.firstChild !== null) paragraph.appendChild(li.firstChild)
  } else if (blockChildren.length === 1 && blockChildren[0].tagName === 'P' && li.children.length === 1) {
    paragraph = blockChildren[0]
  } else {
    return null
  }
  stripLeadingTaskMarker(paragraph)
  const before = items.slice(0, index)
  const after = items.slice(index + 1)
  const start = Number(list.getAttribute('start')) || 1
  const fragment = document.createDocumentFragment()
  if (before.length > 0) {
    const beforeList = list.cloneNode(false)
    for (const item of before) beforeList.appendChild(item)
    fragment.appendChild(beforeList)
  }
  fragment.appendChild(paragraph)
  if (after.length > 0) {
    const afterList = list.cloneNode(false)
    if (list.tagName === 'OL') afterList.setAttribute('start', String(start + index + 1))
    for (const item of after) afterList.appendChild(item)
    fragment.appendChild(afterList)
  }
  list.replaceWith(fragment)
  return paragraph
}

/**
 * Backspace at the start of a bullet/numbered list item should remove only its
 * list marker and keep the content on its own line with the caret at its start.
 * The browser's default would merge it into the previous line instead.
 */
export function applyMarkdownBackspaceShortcut(root) {
  const selection = window.getSelection()
  if (selection === null || selection.rangeCount === 0 || !selection.isCollapsed) return false
  const range = selection.getRangeAt(0)
  if (!root.contains(range.startContainer)) return false
  const li = closestUp(root, range.startContainer, element => element.tagName === 'LI')
  if (li === null) return false
  const list = li.parentElement
  if (list === null || (list.tagName !== 'UL' && list.tagName !== 'OL')) return false
  if (textBefore(li, range).replace(/\u200b/gu, '').trim() !== '') return false
  const paragraph = liftListItem(li)
  if (paragraph === null) return false
  putCaretAtStart(paragraph)
  return true
}

function isInsideCodeFence(text, lineStart) {
  let fence = ''
  for (const line of text.slice(0, lineStart).split(/\r?\n/u)) {
    const match = /^\s*(`{3,}|~{3,})/u.exec(line)
    if (match === null) continue
    if (fence === '') fence = match[1]
    else if (match[1][0] === fence[0] && match[1].length >= fence.length) fence = ''
  }
  return fence !== ''
}

/**
 * Source mode's counterpart of Evernote's `[ ]` + Space shorthand. Turn the
 * bare checkbox token into a standard GFM task-list line so the preview also
 * renders it, while keeping the user's Markdown source editable.
 */
export function applyMarkdownSourceTaskShortcut(text, caret) {
  const lineStart = Math.max(0, text.lastIndexOf('\n', caret - 1) + 1)
  const line = text.slice(lineStart, caret)
  const match = /^([ \t]*)(?:[-*+][ \t]+)?\[([ xX]?)\][ \u00a0]$/u.exec(line)
  if (match === null) return null
  if (isInsideCodeFence(text, lineStart)) return null
  const checked = match[2].toLowerCase() === 'x'
  const prefix = `${match[1]}- [${checked ? 'x' : ' '}] `
  const value = `${text.slice(0, lineStart)}${prefix}${text.slice(caret)}`
  if (value === text) return null
  return { value, caret: lineStart + prefix.length }
}

/**
 * Tab / Shift+Tab for Markdown lists in the source textarea. Indent by four
 * spaces per level, or remove one leading tab / up to four spaces.
 */
export function applyMarkdownSourceListTab(text, selectionStart, selectionEnd, outdent) {
  const start = Math.max(0, Math.min(text.length, selectionStart ?? 0))
  const end = Math.max(start, Math.min(text.length, selectionEnd ?? start))
  const firstLineStart = text.lastIndexOf('\n', Math.max(0, start - 1)) + 1
  const endsAtLineStart = end > start && text[end - 1] === '\n'
  const lastProbe = endsAtLineStart ? end - 1 : end
  let lastLineEnd = text.indexOf('\n', lastProbe)
  if (lastLineEnd === -1) lastLineEnd = text.length
  if (lastLineEnd < firstLineStart) return null

  const slice = text.slice(firstLineStart, lastLineEnd)
  const lines = slice.split('\n')
  const listPattern = /^([ \t]*)(?:[-*+]|\d+[.)])[ \t]+/u
  let sawList = false
  let changed = false
  const newLines = lines.map(line => {
    const match = listPattern.exec(line)
    if (match === null) return line
    sawList = true
    if (!outdent) {
      changed = true
      return `    ${line}`
    }
    if (match[1] === '') return line
    const removed = match[1][0] === '\t' ? 1 : Math.min(4, match[1].length)
    changed = true
    return line.slice(removed)
  })
  if (!sawList) return null
  if (!changed) return { value: text, selectionStart: start, selectionEnd: end, changed: false }

  const newSlice = newLines.join('\n')
  const totalDelta = newSlice.length - slice.length
  const mapOffset = (offset) => {
    let oldStart = firstLineStart
    let newStart = firstLineStart
    for (let index = 0; index < lines.length; index += 1) {
      const oldLength = lines[index].length
      const newLength = newLines[index].length
      if (offset <= oldStart + oldLength) {
        const relative = offset - oldStart
        if (newLength >= oldLength) return newStart + relative + (newLength - oldLength)
        return newStart + Math.max(0, relative - (oldLength - newLength))
      }
      oldStart += oldLength + 1
      newStart += newLength + 1
    }
    return newStart + (offset - oldStart)
  }
  const newStart = mapOffset(start)
  const newEnd = endsAtLineStart ? end + totalDelta : mapOffset(end)
  const value = `${text.slice(0, firstLineStart)}${newSlice}${text.slice(lastLineEnd)}`
  return { value, selectionStart: newStart, selectionEnd: newEnd, changed: true }
}

function indentListItem(li) {
  const list = li.parentElement
  if (list === null || (list.tagName !== 'UL' && list.tagName !== 'OL')) return false
  const previous = li.previousElementSibling
  if (previous === null || previous.tagName !== 'LI') return false
  let sublist = previous.lastElementChild
  if (sublist === null || sublist.tagName !== list.tagName) {
    sublist = document.createElement(list.tagName)
    for (const name of ['data-md-marker', 'data-md-delimiter']) {
      const value = list.getAttribute(name)
      if (value !== null) sublist.setAttribute(name, value)
    }
    previous.appendChild(sublist)
  }
  sublist.appendChild(li)
  return true
}

function outdentListItem(li) {
  const list = li.parentElement
  if (list === null || (list.tagName !== 'UL' && list.tagName !== 'OL')) return false
  const parentItem = list.parentElement
  if (parentItem === null || parentItem.tagName !== 'LI') return false
  const outerList = parentItem.parentElement
  if (outerList === null || (outerList.tagName !== 'UL' && outerList.tagName !== 'OL')) return false
  li.remove()
  if (list.children.length === 0) list.remove()
  parentItem.after(li)
  return true
}

/**
 * Tab raises one bullet/numbered list item a level; Shift+Tab lowers it.
 * The item moves inside its previous sibling, or becomes an outer-list sibling.
 */
export function applyMarkdownListTab(root, outdent) {
  const selection = window.getSelection()
  if (selection === null || selection.rangeCount === 0) return { handled: false, changed: false }
  if (!root.contains(selection.anchorNode) || !root.contains(selection.focusNode)) {
    return { handled: false, changed: false }
  }
  const li = closestUp(root, selection.anchorNode, element => element.tagName === 'LI')
  const focusLi = closestUp(root, selection.focusNode, element => element.tagName === 'LI')
  if (li === null || li !== focusLi) return { handled: false, changed: false }
  if (li.parentElement === null || (li.parentElement.tagName !== 'UL' && li.parentElement.tagName !== 'OL')) {
    return { handled: false, changed: false }
  }
  const range = selection.getRangeAt(0)
  const startNode = range.startContainer
  const startOffset = range.startOffset
  const endNode = range.endContainer
  const endOffset = range.endOffset
  const changed = outdent ? outdentListItem(li) : indentListItem(li)
  if (changed) {
    const restored = document.createRange()
    restored.setStart(startNode, startOffset)
    restored.setEnd(endNode, endOffset)
    selection.removeAllRanges()
    selection.addRange(restored)
  }
  return { handled: true, changed }
}

/**
 * Enter at the end of a task-list item should continue with a fresh unchecked
 * task item at the same level. Chrome otherwise clones the li class without
 * its checkbox, leaving an invisible/plain line.
 */
export function applyMarkdownListEnterShortcut(root) {
  const current = selectionOf(root)
  if (current === undefined || !current.range.collapsed) return false
  const li = closestUp(root, current.range.startContainer, element => element.tagName === 'LI')
  if (li === null || taskCheckboxOf(li) === null) return false
  if (textAfter(li, current.range).replace(/\u200b/gu, '').trim() !== '') return false
  const next = document.createElement('li')
  li.after(next)
  convertListItemToTask(next, false)
  return true
}
