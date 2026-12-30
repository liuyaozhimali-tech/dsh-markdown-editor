import test from 'node:test'
import assert from 'node:assert/strict'
import { installDom } from './helpers/dom.mjs'

installDom()
const {
  editorHtmlToMarkdown,
  markdownToEditorHtml,
  rebaseMarkdownEdit,
  splitFrontmatter,
} = await import('../src/markdown.js')

const html = markdown => markdownToEditorHtml(markdown, {
  absolutePath: '/tmp/workspace/note.md',
  baseUri: 'http://localhost/',
})

test('splitFrontmatter keeps a BOM and separates YAML frontmatter', () => {
  const split = splitFrontmatter('\ufeff---\ntitle: 测试\n---\n正文\n')
  assert.equal(split.bom, '\ufeff')
  assert.equal(split.frontmatter, '---\ntitle: 测试\n---\n')
  assert.equal(split.body, '正文\n')
  assert.deepEqual(splitFrontmatter('普通文本'), { bom: '', frontmatter: '', body: '普通文本' })
})

test('markdownToEditorHtml renders headings, emphasis, inline code, and links safely', () => {
  const result = html('# 标题\n\n**粗体** 与 *斜体*、~~删除线~~、`code`、[链接](https://example.com/)\n')
  const template = document.createElement('template')
  template.innerHTML = result
  const content = template.content
  assert.equal(content.querySelector('h1').textContent, '标题')
  assert.equal(content.querySelector('strong').textContent, '粗体')
  assert.equal(content.querySelector('em').textContent, '斜体')
  assert.equal(content.querySelector('del')?.textContent ?? content.querySelector('s')?.textContent, '删除线')
  assert.equal(content.querySelector('code').textContent, 'code')
  const anchor = content.querySelector('a')
  assert.equal(anchor.textContent, '链接')
  assert.equal(anchor.getAttribute('href'), 'https://example.com/')
  assert.equal(anchor.getAttribute('rel'), 'noopener noreferrer')
  assert.equal(content.querySelector('script'), null)
})

test('markdownToEditorHtml resolves relative images but keeps the authored src', () => {
  const result = html('![图](images/a.png)\n')
  const template = document.createElement('template')
  template.innerHTML = result
  const image = template.content.querySelector('img')
  assert.equal(image.getAttribute('data-md-src'), 'images/a.png')
  assert.match(image.getAttribute('src'), /^http:\/\/localhost\/api\/file\?path=/u)
})

test('Markdown list markers and task checkboxes survive loading', () => {
  const result = html('* 星号\n+ 加号\n1) 序号\n\n- [ ] 待办\n\n- [x] 已完成\n')
  const template = document.createElement('template')
  template.innerHTML = result
  const lists = [...template.content.querySelectorAll('ul, ol')]
  assert.equal(lists[0].getAttribute('data-md-marker'), '*')
  assert.equal(lists[1].getAttribute('data-md-marker'), '+')
  assert.equal(lists[2].getAttribute('data-md-delimiter'), ')')
  const tasks = [...template.content.querySelectorAll('li.wm-task-item')]
  assert.equal(tasks.length, 2)
  assert.equal(tasks[0].querySelector('input[type="checkbox"]').checked, false)
  assert.equal(tasks[1].querySelector('input[type="checkbox"]').checked, true)
})

test('loose checklist items keep their checkbox when serialized', () => {
  const source = '- [ ] 待办\n\n- [x] 已完成\n'
  const back = editorHtmlToMarkdown(html(source))
  assert.match(back, /- \[ \] 待办/u)
  assert.match(back, /- \[x\] 已完成/u)
})

test('editorHtmlToMarkdown strips zero-width caret separators', () => {
  assert.equal(
    editorHtmlToMarkdown('<p><strong>粗体</strong>\u200b中文</p>'),
    '**粗体**中文',
  )
})

test('editorHtmlToMarkdown restores a task separator that Chrome converted to NBSP', () => {
  const source = '<ul><li class="wm-task-item"><input type="checkbox">\u00a0前缀已有文字</li></ul>'
  assert.equal(editorHtmlToMarkdown(source), '- [ ] 前缀已有文字')
})

test('rebaseMarkdownEdit applies only the changed span to the original formatting', () => {
  const source = '* 项目一\n* 项目二\n    - 子项\n'
  const base = '- 项目一\n- 项目二\n  - 子项\n'
  const next = base.replace('项目二', '项目乙')
  assert.equal(
    rebaseMarkdownEdit(source, base, next),
    source.replace('项目二', '项目乙'),
  )
})

test('rebaseMarkdownEdit handles checkbox and text changes without restructuring', () => {
  const source = '* 一\n* 二\n* [ ] 待办\n'
  const base = '- 一\n- 二\n- [ ] 待办\n'
  const next = base.replace('待办', '待办2').replace('- [ ] 待办2', '- [x] 待办2')
  assert.equal(
    rebaseMarkdownEdit(source, base, next),
    '* 一\n* 二\n* [x] 待办2\n',
  )
})

test('round-trip is stable and retains a fenced code language', () => {
  const source = '# 标题\n\n- a\n- b\n\n```js\nconst x = 1\n```\n\n| A | B |\n| --- | --- |\n| 1 | 2 |\n'
  const first = editorHtmlToMarkdown(html(source))
  const second = editorHtmlToMarkdown(html(first))
  assert.equal(second, first)
  assert.match(first, /```js\nconst x = 1\n```/u)
  assert.match(first, /\| A \| B \|/u)
})

test('editorHtmlToMarkdown strips rendered Mermaid previews before serializing', () => {
  const source = '# 图\n\n```mermaid\ngraph TD\n  A[开始] --> B[结束]\n```\n'
  const preview = '<div class="wm-mermaid-preview" data-wm-mermaid-preview="" data-wm-mermaid-state="ready" role="img" aria-label="Mermaid 图表"><svg><text>开始</text><text>结束</text></svg></div><p data-wm-mermaid-spacer=""><br></p>'
  const withPreview = html(source).replace('</pre>', `</pre>${preview}`)

  const serialized = editorHtmlToMarkdown(withPreview)
  assert.equal(serialized, editorHtmlToMarkdown(html(source)))
  assert.match(serialized, /```mermaid\ngraph TD\n  A\[开始\] --> B\[结束\]\n```/u)
  assert.doesNotMatch(serialized, /wm-mermaid|<svg|开始<\/text>/u)
})
