import { JSDOM } from 'jsdom'

/** Install one jsdom browser-like global set before importing DOM modules. */
export function installDom(html = '<!doctype html><html><body></body></html>') {
  const dom = new JSDOM(html, { url: 'http://localhost/' })
  globalThis.window = dom.window
  globalThis.document = dom.window.document
  for (const name of [
    'Node', 'NodeFilter', 'Element', 'HTMLElement', 'HTMLInputElement', 'HTMLTextAreaElement',
    'DocumentFragment', 'MutationObserver', 'Selection', 'Range', 'Event', 'InputEvent',
    'KeyboardEvent', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame',
  ]) {
    if (dom.window[name] !== undefined) globalThis[name] = dom.window[name]
  }
  if (globalThis.requestAnimationFrame === undefined) {
    globalThis.requestAnimationFrame = callback => setTimeout(() => callback(Date.now()), 0)
  }
  if (globalThis.cancelAnimationFrame === undefined) globalThis.cancelAnimationFrame = clearTimeout
  return dom
}

/** Put `html` in a fresh contenteditable root and place a collapsed caret. */
export function setEditable(html, caretNodeSelector, caretOffset = 0) {
  document.body.innerHTML = `<div id="ed" contenteditable="true">${html}</div>`
  const root = document.getElementById('ed')
  const node = caretNodeSelector === undefined ? root : root.querySelector(caretNodeSelector)
  const target = node === null ? root : (node.nodeType === 3 ? node : node.firstChild)
  const range = document.createRange()
  range.setStart(target, caretOffset)
  range.collapse(true)
  const selection = window.getSelection()
  selection.removeAllRanges()
  selection.addRange(range)
  return root
}

/** Collapse the selection at a text-node offset inside the editable root. */
export function putCaret(node, offset = 0) {
  const range = document.createRange()
  range.setStart(node, offset)
  range.collapse(true)
  const selection = window.getSelection()
  selection.removeAllRanges()
  selection.addRange(range)
}

export function textNodeOf(root, text) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let node
  while ((node = walker.nextNode()) !== null) {
    if (node.nodeValue.includes(text)) return node
  }
  throw new Error(`Text not found: ${text}`)
}
