import test from 'node:test'
import assert from 'node:assert/strict'
import { installDom, putCaret, setEditable, textNodeOf } from './helpers/dom.mjs'

installDom()
const {
  applyMarkdownBackspaceShortcut,
  applyMarkdownEnterShortcut,
  applyMarkdownInputShortcut,
  applyMarkdownListEnterShortcut,
  applyMarkdownListTab,
  applyMarkdownSourceListTab,
  applyMarkdownSourceTaskShortcut,
} = await import('../src/shortcuts.js')

const text = root => root.textContent.replace(/\u200b/gu, '')

function at(textHtml, nodeText, offset) {
  const root = setEditable(textHtml)
  const node = textNodeOf(root, nodeText)
  putCaret(node, offset ?? node.nodeValue.length)
  return root
}

test('source task shorthand recognizes [] / [ ] / [x] and skips code fences', () => {
  assert.deepEqual(applyMarkdownSourceTaskShortcut('[] ', 3), { value: '- [ ] ', caret: 6 })
  assert.deepEqual(applyMarkdownSourceTaskShortcut('[ ] ', 4), { value: '- [ ] ', caret: 6 })
  assert.deepEqual(applyMarkdownSourceTaskShortcut('[x] ', 4), { value: '- [x] ', caret: 6 })
  assert.deepEqual(applyMarkdownSourceTaskShortcut('[X] ', 4), { value: '- [x] ', caret: 6 })
  assert.deepEqual(applyMarkdownSourceTaskShortcut('hello\n[] ', 9), {
    value: 'hello\n- [ ] ', caret: 12,
  })
  assert.deepEqual(applyMarkdownSourceTaskShortcut('[] 已有文字', 3), {
    value: '- [ ] 已有文字', caret: 6,
  })
  assert.equal(applyMarkdownSourceTaskShortcut('```\n[] ', 8), null)
  assert.equal(applyMarkdownSourceTaskShortcut('[]x', 3), null)
})

test('source list Tab adds four spaces and Shift+Tab removes one indentation level', () => {
  assert.deepEqual(applyMarkdownSourceListTab('- a\n- b\n- c', 5, 5, false), {
    value: '- a\n    - b\n- c', selectionStart: 9, selectionEnd: 9, changed: true,
  })
  assert.deepEqual(applyMarkdownSourceListTab('- a\n    - b\n- c', 10, 10, true), {
    value: '- a\n- b\n- c', selectionStart: 6, selectionEnd: 6, changed: true,
  })
  const noList = applyMarkdownSourceListTab('hello', 0, 0, false)
  assert.equal(noList, null)
  const top = applyMarkdownSourceListTab('- a', 0, 0, true)
  assert.equal(top.changed, false)
  assert.equal(top.value, '- a')
})

test('source list Tab applies to every list line in a selection', () => {
  const result = applyMarkdownSourceListTab('- a\n- b\n- c', 1, 7, false)
  assert.equal(result.value, '    - a\n    - b\n- c')
  assert.equal(result.changed, true)
})

test('contenteditable block shorthands convert headings, quotes, lists, and tasks', () => {
  let root = at('<p># </p>', '# ')
  assert.equal(applyMarkdownInputShortcut(root), true)
  assert.equal(root.querySelector('h1') !== null, true)

  root = at('<p>### </p>', '### ')
  assert.equal(applyMarkdownInputShortcut(root), true)
  assert.equal(root.querySelector('h3') !== null, true)

  root = at('<p>&gt; </p>', '> ')
  assert.equal(applyMarkdownInputShortcut(root), true)
  assert.equal(root.querySelector('blockquote') !== null, true)

  root = at('<p>- </p>', '- ')
  assert.equal(applyMarkdownInputShortcut(root), true)
  assert.equal(root.querySelector('ul > li') !== null, true)

  root = at('<p>1. </p>', '1. ')
  assert.equal(applyMarkdownInputShortcut(root), true)
  assert.equal(root.querySelector('ol')?.getAttribute('start') ?? '1', '1')

  root = at('<p>[] </p>', '[] ')
  assert.equal(applyMarkdownInputShortcut(root), true)
  assert.equal(root.querySelector('li.wm-task-item input[type="checkbox"]') !== null, true)
})

test('task shorthand at the start of a non-empty line keeps the text and caret', () => {
  let root = at('<p>[] 已有文字</p>', '[] 已有文字', 3)
  assert.equal(applyMarkdownInputShortcut(root), true)
  let item = root.querySelector('li.wm-task-item')
  assert.equal(item?.querySelector('input[type="checkbox"]') !== null, true)
  assert.equal(text(item).trim(), '已有文字')
  let range = window.getSelection().getRangeAt(0)
  assert.equal(range.startContainer.nodeValue, '已有文字')
  assert.equal(range.startOffset, 0)

  root = at('<ul><li>[] 已有文字</li></ul>', '[] 已有文字', 3)
  assert.equal(applyMarkdownInputShortcut(root), true)
  item = root.querySelector('li.wm-task-item')
  assert.equal(item?.querySelector('input[type="checkbox"]') !== null, true)
  assert.equal(text(item).trim(), '已有文字')
  range = window.getSelection().getRangeAt(0)
  assert.equal(range.startContainer.nodeValue, '已有文字')
  assert.equal(range.startOffset, 0)
})

test('contenteditable fence and horizontal-rule Enter shorthands', () => {
  let root = at('<p>```js</p>', '```js')
  assert.equal(applyMarkdownEnterShortcut(root), true)
  assert.equal(root.querySelector('pre > code.language-js') !== null, true)

  root = at('<p>---</p>', '---')
  assert.equal(applyMarkdownEnterShortcut(root), true)
  assert.equal(root.querySelector('hr') !== null, true)
  assert.equal(root.querySelector('p') !== null, true)
})

test('inline shorthands convert bold, italic, strike, code, and links', () => {
  for (const [source, selector, expected] of [
    ['x **bold**', 'strong', 'bold'],
    ['x *em*', 'em', 'em'],
    ['x ~~gone~~', 'strike', 'gone'],
    ['x `code`', 'code', 'code'],
  ]) {
    const root = at(`<p>${source}</p>`, source)
    assert.equal(applyMarkdownInputShortcut(root), true, source)
    assert.equal(root.querySelector(selector)?.textContent, expected)
  }
  const link = at('<p>[文字](https://example.com/)</p>', '[文字](https://example.com/)')
  assert.equal(applyMarkdownInputShortcut(link), true)
  assert.equal(link.querySelector('a')?.getAttribute('href'), 'https://example.com/')
  assert.equal(link.querySelector('a')?.textContent, '文字')
})

test('shorthands do not run inside code blocks', () => {
  const root = at('<pre><code># </code></pre>', '# ')
  assert.equal(applyMarkdownInputShortcut(root), false)
})

test('Backspace at the start of a list item removes only its marker', () => {
  const root = at('<ul><li>一</li><li>二</li><li>三</li></ul>', '二', 0)
  assert.equal(applyMarkdownBackspaceShortcut(root), true)
  const lists = [...root.querySelectorAll('ul')]
  assert.equal(lists.length, 2)
  assert.equal(lists[0].textContent, '一')
  assert.equal(lists[1].textContent, '三')
  const paragraph = root.querySelector('p')
  assert.equal(paragraph?.textContent, '二')
  assert.deepEqual([...root.children].map(child => child.tagName), ['UL', 'P', 'UL'])
})

test('Backspace also lifts a task item or a loose list item', () => {
  let root = at('<ul><li class="wm-task-item"><input type="checkbox"> x</li></ul>', 'x', 0)
  assert.equal(applyMarkdownBackspaceShortcut(root), true)
  assert.equal(root.querySelector('p')?.textContent, 'x')
  assert.equal(root.querySelector('input[type="checkbox"]'), null)

  root = at('<ul><li><p>松散项</p></li></ul>', '松散项', 0)
  assert.equal(applyMarkdownBackspaceShortcut(root), true)
  assert.equal(root.querySelector('p')?.textContent, '松散项')
})

test('Tab and Shift+Tab nest and un-nest a list item', () => {
  let root = at('<ul><li>一</li><li>二</li><li>三</li></ul>', '二', 0)
  assert.deepEqual(applyMarkdownListTab(root, false), { handled: true, changed: true })
  assert.equal(root.querySelector('li > ul > li')?.textContent, '二')
  assert.deepEqual(applyMarkdownListTab(root, true), { handled: true, changed: true })
  assert.equal(root.querySelector('li > ul'), null)
  assert.deepEqual([...root.querySelectorAll('ul > li')].map(li => li.textContent), ['一', '二', '三'])
})

test('Enter at the end of a task item creates a fresh unchecked task item', () => {
  const root = at('<ul><li class="wm-task-item"><input type="checkbox"> x</li></ul>', 'x')
  assert.equal(applyMarkdownListEnterShortcut(root), true)
  const items = root.querySelectorAll('ul > li')
  assert.equal(items.length, 2)
  assert.equal(items[1].querySelector('input[type="checkbox"]')?.checked, false)
})

test('task and heading shorthands also work inside a list item', () => {
  let root = at('<ul><li class="wm-task-item"><input type="checkbox"> \u200b[] </li></ul>', '[] ')
  assert.equal(applyMarkdownInputShortcut(root), true)
  assert.equal(root.querySelectorAll('input[type="checkbox"]').length, 1)
  assert.equal(text(root.querySelector('li')).includes('[]'), false)

  root = at('<ul><li>一</li><li class="wm-task-item"><input type="checkbox"> \u200b## </li><li>尾</li></ul>', '## ')
  assert.equal(applyMarkdownInputShortcut(root), true)
  assert.equal(root.querySelector('h2')?.textContent.replace(/\u200b/gu, ''), '')
  assert.equal(root.querySelectorAll('ul > li').length, 2)
  assert.equal(root.querySelector('input[type="checkbox"]'), null)
})
