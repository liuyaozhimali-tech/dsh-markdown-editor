import test, { after } from 'node:test'
import assert from 'node:assert/strict'
import { launchBrowser, openEditor, pressInto, saveNow, switchView } from './helpers/browser-editor.mjs'

const browser = await launchBrowser()
after(() => browser.close())
const plain = value => String(value).replace(/\u200b/gu, '')

async function setSourceSelection(page, start, end = start) {
  await page.locator('.wm-source').evaluate((input, range) => {
    input.focus()
    input.setSelectionRange(range.start, range.end)
  }, { start, end })
}

async function setRichListCaret(page, itemIndex, offset = 0) {
  await page.evaluate(({ itemIndex, offset }) => {
    const item = document.querySelectorAll('[data-wm-editor] li')[itemIndex]
    const walker = document.createTreeWalker(item, NodeFilter.SHOW_TEXT)
    const node = walker.nextNode()
    const range = document.createRange()
    range.setStart(node, offset)
    range.collapse(true)
    const selection = getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
  }, { itemIndex, offset })
}

test('view switcher exposes edit, split, preview, and rich text, opening in rich text by default', async () => {
  const page = await openEditor(browser, { initial: '# 标题\n\n正文\n' })
  try {
    assert.deepEqual(await page.locator('.wm-view-button').allTextContents(), ['编辑+预览', '编辑', '预览', '富文本'])
    assert.equal(await page.locator('[data-wm-editor]').count(), 1)
    assert.equal(await page.locator('.wm-source').count(), 0)
    assert.equal(await page.locator('.wm-toolbar').count(), 1)
    assert.equal(plain(await page.locator('[data-wm-editor] h1').textContent()), '标题')
    assert.equal(await page.getByRole('button', { name: '富文本', exact: true }).getAttribute('aria-pressed'), 'true')

    await switchView(page, '编辑+预览')
    assert.equal(await page.locator('.wm-source').count(), 1)
    assert.equal(await page.locator('.wm-preview h1').textContent(), '标题')
    assert.equal(await page.locator('.wm-toolbar').count(), 0)

    await switchView(page, '编辑')
    assert.equal(await page.locator('.wm-preview').count(), 0)
    assert.equal(await page.locator('.wm-source').count(), 1)

    await switchView(page, '预览')
    assert.equal(await page.locator('.wm-source').count(), 0)
    assert.equal(await page.locator('.wm-preview h1').textContent(), '标题')

    await switchView(page, '富文本')
    await page.waitForSelector('[data-wm-editor]')
    assert.equal(await page.locator('.wm-toolbar').count(), 1)
    assert.equal(plain(await page.locator('[data-wm-editor] h1').textContent()), '标题')
  } finally {
    await page.close()
  }
})

test('rich text editor has no focus frame and grows with its content', async () => {
  const page = await openEditor(browser, { initial: '内容\n', viewport: { width: 1000, height: 800 } })
  try {
    await page.waitForSelector('[data-wm-editor]')
    const chrome = await page.locator('[data-wm-editor]').evaluate(editor => {
      const style = getComputedStyle(editor)
      return { border: style.borderTopWidth, outline: style.outlineStyle, shadow: style.boxShadow }
    })
    assert.deepEqual(chrome, { border: '0px', outline: 'none', shadow: 'none' })
    const before = await page.locator('[data-wm-editor]').evaluate(editor => editor.clientHeight)
    assert.ok(before > 500, `rich editor height was ${before}`)

    const longHtml = Array.from({ length: 120 }, (_, index) => `<p>第 ${index} 行</p>`).join('')
    await page.evaluate(html => {
      const editor = document.querySelector('[data-wm-editor]')
      editor.innerHTML = html
      editor.dispatchEvent(new Event('input', { bubbles: true }))
    }, longHtml)
    await page.waitForTimeout(50)
    const grown = await page.locator('[data-wm-editor]').evaluate(editor => ({
      clientHeight: editor.clientHeight,
      scrollHeight: editor.scrollHeight,
    }))
    assert.ok(grown.clientHeight > 1000, JSON.stringify(grown))
    assert.ok(grown.clientHeight >= grown.scrollHeight - 1, JSON.stringify(grown))
  } finally {
    await page.close()
  }
})

test('the file navigator is hosted beside the Markdown editor and opens files in place', async () => {
  const page = await openEditor(browser, { initial: '内容\n', fileNavigator: true })
  try {
    await page.waitForSelector('[data-test-file-navigator]')
    assert.equal(await page.locator('[data-test-file-navigator-toggle]').count(), 1)
    assert.equal(await page.locator('.wm-layout > [data-test-file-navigator]').count(), 1)
    assert.equal(await page.locator('.wm-layout > .wm-content-wrap > .wm-content').count(), 1)
    assert.deepEqual(await page.evaluate(() => ({
      page: window.__fileNavigatorInputs.page,
      hasOnOpen: window.__fileNavigatorInputs.hasOnOpen,
      factories: [...new Set(window.__factoryCalls)],
    })), {
      page: false,
      hasOnOpen: true,
      factories: ['sidebar.files.navigator.toggle', 'sidebar.files.navigator'],
    })

    const address = 'dsh-resource://file/session/s1/%2Ftmp%2Fworkspace%2Fother.md'
    await page.evaluate(value => window.__openFromFileNavigator(value), address)
    assert.deepEqual(await page.evaluate(() => window.__openedResources.at(-1)), {
      address,
      options: { replaceTab: true },
    })

    await page.waitForSelector('[data-wm-editor]')
    assert.equal(await page.locator('[data-test-file-navigator]').count(), 1)
  } finally {
    await page.close()
  }
})

test('rich text outline lists headings, follows edits, and jumps to the clicked section', async () => {
  const filler = Array.from({ length: 60 }, (_, index) => `第 ${index} 段正文。`).join('\n\n')
  const initial = `# 第一章\n\n${filler}\n\n## 第二章\n\n${filler}\n\n### 2.1 小节\n\n${filler}\n`
  const page = await openEditor(browser, { initial })
  try {
    const toggle = page.locator('[data-wm-outline-toggle]')
    assert.equal(await page.locator('.wm-outline').count(), 0)
    assert.equal(await toggle.getAttribute('aria-pressed'), 'false')

    await toggle.click()
    await page.waitForSelector('.wm-outline')
    await page.waitForSelector('.wm-outline-link')
    assert.equal(await toggle.getAttribute('aria-pressed'), 'true')
    assert.deepEqual(await page.locator('.wm-outline-link').allTextContents(), ['第一章', '第二章', '2.1 小节'])
    assert.equal(await page.locator('.wm-outline-link').nth(1).getAttribute('aria-current'), null)

    const indent = await page.locator('.wm-outline-link').evaluateAll(links => links.map(link => parseFloat(getComputedStyle(link).paddingLeft)))
    assert.ok(indent[0] < indent[1] && indent[1] < indent[2], JSON.stringify(indent))

    await page.locator('.wm-outline-link').nth(1).click()
    await page.waitForFunction(() => {
      const scroller = document.querySelector('.wm-content')
      const heading = document.querySelector('[data-wm-editor] h2')
      if (scroller === null || heading === null) return false
      const offset = heading.getBoundingClientRect().top - scroller.getBoundingClientRect().top
      return scroller.scrollTop > 0 && offset >= -2 && offset < 80
    })
    await page.waitForFunction(() => document.querySelectorAll('.wm-outline-link')[1]?.getAttribute('aria-current') === 'location')
    assert.equal(await page.locator('.wm-outline-link').nth(1).getAttribute('aria-current'), 'location')

    await page.evaluate(() => {
      const editor = document.querySelector('[data-wm-editor]')
      const heading = document.createElement('h4')
      heading.textContent = '新添加的小节'
      editor.append(heading)
      editor.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await page.waitForFunction(() => document.querySelectorAll('.wm-outline-link').length === 4)
    assert.equal(await page.locator('.wm-outline-link').last().textContent(), '新添加的小节')

    await toggle.click()
    assert.equal(await page.locator('.wm-outline').count(), 0)
    assert.equal(await toggle.getAttribute('aria-pressed'), 'false')

    await switchView(page, '编辑')
    assert.equal(await page.locator('.wm-outline').count(), 0)
    await switchView(page, '富文本')
    await page.waitForSelector('[data-wm-editor]')
    assert.equal(await page.locator('.wm-outline').count(), 0)
  } finally {
    await page.close()
  }
})

test('source-mode [] shorthand converts and keeps the caret at the original line', async () => {
  const page = await openEditor(browser, { initial: '第一段\n\n第二段内容\n\n第三段内容\n' })
  try {
    await switchView(page, '编辑+预览')
    await page.waitForSelector('.wm-source')
    const source = page.locator('.wm-source')
    const start = await source.evaluate(input => input.value.indexOf('第二段内容'))
    await setSourceSelection(page, start)
    await page.keyboard.type('[] ')
    await page.waitForTimeout(50)
    const value = await source.inputValue()
    assert.match(value, /第二段内容/u)
    assert.match(value, /^第一段\n\n- \[ \] 第二段内容/mu)
    const selection = await source.evaluate(input => [input.selectionStart, input.selectionEnd])
    assert.deepEqual(selection, [start + 6, start + 6])
    assert.notEqual(selection[0], value.length)
    assert.equal(await page.locator('.wm-preview input[type="checkbox"]').count(), 1)
    assert.equal(await saveNow(page), value.endsWith('\n') ? value : `${value}\n`)
  } finally {
    await page.close()
  }
})

test('Enter on a normal bullet or numbered item continues the same-level list', async () => {
  let page = await openEditor(browser, { initial: '- 一\n- 二\n' })
  try {
    await page.waitForSelector('[data-wm-editor]')
    await setRichListCaret(page, 1, 1)
    await page.keyboard.press('Enter')
    assert.equal(await page.locator('[data-wm-editor] > ul > li').count(), 3)
    await page.keyboard.type('三')
    assert.equal((await page.locator('[data-wm-editor] > ul > li').last().innerText()).trim(), '三')
  } finally {
    await page.close()
  }

  page = await openEditor(browser, { initial: '1. 一\n2. 二\n' })
  try {
    await page.waitForSelector('[data-wm-editor]')
    await setRichListCaret(page, 1, 1)
    await page.keyboard.press('Enter')
    assert.equal(await page.locator('[data-wm-editor] > ol > li').count(), 3)
  } finally {
    await page.close()
  }
})

test('toggling a rich-text checkbox changes the saved task marker', async () => {
  const page = await openEditor(browser, { initial: '- [ ] 待办\n' })
  try {
    await page.waitForSelector('[data-wm-editor]')
    const checkbox = page.locator('[data-wm-editor] input[type="checkbox"]')
    await checkbox.click()
    assert.equal(await checkbox.isChecked(), true)
    assert.equal(await saveNow(page), '- [x] 待办\n')
  } finally {
    await page.close()
  }
})

test('rich mode handles a continuous heading/task/task/heading sequence', async () => {
  const page = await openEditor(browser, { initial: '' })
  try {
    await page.waitForSelector('[data-wm-editor]')
    const editor = page.locator('[data-wm-editor]')

    await page.keyboard.type('# 1')
    assert.equal(plain(await editor.locator('h1').textContent()), '1')
    await page.keyboard.press('Enter')
    await page.keyboard.type('## 2')
    assert.equal(plain(await editor.locator('h2').textContent()), '2')

    await page.keyboard.press('Enter')
    await page.keyboard.type('[] ')
    assert.equal(await editor.locator('input[type="checkbox"]').count(), 1)
    await page.keyboard.type('x')
    await page.keyboard.press('Enter')
    assert.equal(await editor.locator('input[type="checkbox"]').count(), 2)
    assert.equal(await editor.locator('li > input[type="checkbox"]').last().isChecked(), false)

    await page.keyboard.type('[] ')
    await page.keyboard.type('x2')
    assert.equal(await editor.locator('input[type="checkbox"]').count(), 2)
    assert.equal((await editor.locator('li').last().innerText()).includes('[]'), false)

    await page.keyboard.press('Enter')
    assert.equal(await editor.locator('input[type="checkbox"]').count(), 3)
    await page.keyboard.type('## 3')
    assert.equal(plain(await editor.locator('h2').last().textContent()), '3')
    assert.equal((await editor.innerText()).includes('## 3'), false)
    assert.equal(await editor.locator('input[type="checkbox"]').count(), 2)

    await page.keyboard.press('Enter')
    await page.keyboard.type('sf')
    const saved = await saveNow(page)
    assert.equal(saved, '# 1\n\n## 2\n\n- [ ] x\n- [ ] x2\n\n## 3\n\nsf\n')
  } finally {
    await page.close()
  }
})

test('task shorthand at the start of an existing rich-text line converts the whole line', async () => {
  const page = await openEditor(browser, { initial: '已有文字\n' })
  try {
    await page.waitForSelector('[data-wm-editor]')
    await pressInto(page, '[data-wm-editor]', '已有文字', 0, '[] ')
    const checkbox = page.locator('[data-wm-editor] input[type="checkbox"]')
    assert.equal(await checkbox.count(), 1)
    assert.equal(await checkbox.isChecked(), false)
    assert.equal((await page.locator('[data-wm-editor] li.wm-task-item').textContent()).trim(), '已有文字')

    await page.keyboard.type('前缀')
    assert.equal(await saveNow(page), '- [ ] 前缀已有文字\n')
  } finally {
    await page.close()
  }
})

test('Tab and Shift+Tab change list level in both edit and rich views', async () => {
  const page = await openEditor(browser, { initial: '- 一\n- 二\n- 三\n' })
  try {
    await page.waitForSelector('[data-wm-editor]')
    await setRichListCaret(page, 1, 0)
    await page.keyboard.press('Tab')
    assert.equal(await page.locator('[data-wm-editor] li > ul > li').textContent(), '二')
    await page.keyboard.press('Shift+Tab')
    assert.deepEqual(
      await page.locator('[data-wm-editor] > ul > li').evaluateAll(items => items.map(item => item.childNodes[0]?.textContent ?? '')),
      ['一', '二', '三'],
    )

    await switchView(page, '编辑')
    const source = page.locator('.wm-source')
    await source.fill('- 一\n- 二')
    await setSourceSelection(page, 4)
    await page.keyboard.press('Tab')
    assert.equal(await source.inputValue(), '- 一\n    - 二')
    assert.deepEqual(await source.evaluate(input => [input.selectionStart, input.selectionEnd]), [8, 8])
    await page.keyboard.press('Shift+Tab')
    assert.equal(await source.inputValue(), '- 一\n- 二')
  } finally {
    await page.close()
  }
})

test('rich edits are rebased onto the original Markdown formatting and save exactly', async () => {
  const initial = '# 标题\n\n* 项目一\n* 项目二\n\n[链接](https://example.com)\n'
  const page = await openEditor(browser, { initial })
  try {
    await page.waitForSelector('[data-wm-editor]')
    await page.evaluate(() => {
      const editor = document.querySelector('[data-wm-editor]')
      editor.innerHTML = editor.innerHTML.replace('项目一', '项目甲')
      editor.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await switchView(page, '编辑')
    const source = page.locator('.wm-source')
    assert.equal(await source.inputValue(), initial.replace('项目一', '项目甲'))
    assert.equal((await source.inputValue()).includes('点击打开链接'), false)

    await switchView(page, '富文本')
    await page.waitForSelector('[data-wm-editor]')
    await page.evaluate(() => {
      const editor = document.querySelector('[data-wm-editor]')
      editor.innerHTML = editor.innerHTML.replace('项目二', '项目乙')
      editor.dispatchEvent(new Event('input', { bubbles: true }))
    })
    assert.equal(await saveNow(page), initial.replace('项目一', '项目甲').replace('项目二', '项目乙'))
  } finally {
    await page.close()
  }
})

test('switching views focuses the editor; the source pane fills the bottom and grows without a height cap', async () => {
  const page = await openEditor(browser, { initial: '内容\n', viewport: { width: 1000, height: 800 } })
  try {
    await page.waitForSelector('[data-wm-editor]')
    assert.equal(await page.evaluate(() => document.activeElement?.matches('[data-wm-editor]') === true), true)

    await switchView(page, '编辑')
    assert.equal(await page.evaluate(() => document.activeElement?.classList.contains('wm-source') === true), true)
    const chrome = await page.locator('.wm-source').evaluate(input => {
      const style = getComputedStyle(input)
      return { border: style.borderTopWidth, background: style.backgroundColor, shadow: style.boxShadow, outline: style.outlineStyle }
    })
    assert.deepEqual(chrome, { border: '0px', background: 'rgba(0, 0, 0, 0)', shadow: 'none', outline: 'none' })
    const box = await page.evaluate(() => {
      const source = document.querySelector('.wm-source').getBoundingClientRect()
      const workbench = document.querySelector('.wm-workbench').getBoundingClientRect()
      return { sourceBottom: source.bottom, workbenchBottom: workbench.bottom, sourceHeight: source.height }
    })
    assert.ok(box.sourceHeight > 500, `source height was ${box.sourceHeight}`)
    assert.ok(Math.abs(box.sourceBottom - box.workbenchBottom) <= 1, JSON.stringify(box))

    const longText = Array.from({ length: 120 }, (_, index) => `第 ${index} 行`).join('\n')
    await page.locator('.wm-source').fill(longText)
    await page.waitForTimeout(50)
    const grown = await page.evaluate(() => {
      const input = document.querySelector('.wm-source')
      return { clientHeight: input.clientHeight, scrollHeight: input.scrollHeight }
    })
    assert.ok(grown.clientHeight > 1000, JSON.stringify(grown))
    assert.ok(grown.clientHeight >= grown.scrollHeight - 1, JSON.stringify(grown))

    await page.locator('.wm-source').fill('短')
    await page.waitForTimeout(50)
    const shrunk = await page.evaluate(() => document.querySelector('.wm-source').clientHeight)
    assert.ok(shrunk <= box.sourceHeight + 1, `expected height back near ${box.sourceHeight}, got ${shrunk}`)
  } finally {
    await page.close()
  }
})

const MERMAID_DOCUMENT = [
  '# Mermaid',
  '',
  '```mermaid',
  'flowchart LR',
  '  A[Write] --> B[Preview]',
  '  B --> C[Save]',
  '```',
  '',
  'After the diagram.',
  '',
].join('\n')

test('Mermaid renders in rich and preview views without entering saved Markdown', async () => {
  const page = await openEditor(browser, { initial: MERMAID_DOCUMENT })
  try {
    const richDiagram = '[data-wm-editor] .wm-mermaid-preview[data-wm-mermaid-state="ready"] svg'
    await page.waitForSelector(richDiagram, { timeout: 30000 })
    assert.match(plain(await page.locator('[data-wm-editor] .wm-mermaid-preview svg').textContent()), /Preview/u)
    assert.equal(await page.locator('[data-wm-editor] pre > code.language-mermaid').count(), 1)
    assert.equal(await page.locator('[data-wm-editor] pre').isVisible(), true)
    assert.equal(await page.locator('button[data-wm-save]').isDisabled(), true)

    await switchView(page, '编辑+预览')
    await page.waitForSelector('.wm-preview .wm-mermaid-preview[data-wm-mermaid-state="ready"] svg', { timeout: 30000 })
    assert.equal(await page.locator('.wm-preview pre').isVisible(), false)
    assert.match(plain(await page.locator('.wm-preview .wm-mermaid-preview svg').textContent()), /Preview/u)

    await switchView(page, '编辑')
    assert.equal(await page.locator('.wm-source').inputValue(), MERMAID_DOCUMENT)

    await switchView(page, '预览')
    await page.waitForSelector('.wm-preview .wm-mermaid-preview[data-wm-mermaid-state="ready"] svg', { timeout: 30000 })
    assert.equal(await page.locator('.wm-preview pre').isVisible(), false)

    await switchView(page, '富文本')
    await page.waitForSelector(richDiagram, { timeout: 30000 })
    await page.evaluate(() => {
      const editor = document.querySelector('[data-wm-editor]')
      const paragraph = [...editor.querySelectorAll('p')].find(node => node.textContent === 'After the diagram.')
      paragraph.textContent = 'After the diagram, edited.'
      paragraph.dispatchEvent(new Event('input', { bubbles: true }))
    })
    const saved = await saveNow(page)
    assert.equal(saved, MERMAID_DOCUMENT.replace('After the diagram.', 'After the diagram, edited.'))
    assert.doesNotMatch(saved, /wm-mermaid|data-wm-mermaid|<svg/u)
  } finally {
    await page.close()
  }
})

test('invalid Mermaid shows an error and recovers when the code is fixed', async () => {
  const initial = '```mermaid\nflowchart LR\n  A --> \n```\n'
  const page = await openEditor(browser, { initial })
  try {
    await page.waitForSelector('[data-wm-editor] .wm-mermaid-preview[data-wm-mermaid-state="error"]', { timeout: 30000 })
    assert.equal(
      await page.locator('[data-wm-editor] .wm-mermaid-error').textContent(),
      'Mermaid 图表渲染失败，请检查语法。',
    )
    assert.equal(await page.locator('[data-wm-editor] pre').isVisible(), true)

    await page.evaluate(() => {
      const editor = document.querySelector('[data-wm-editor]')
      const code = editor.querySelector('pre > code.language-mermaid')
      code.textContent = 'flowchart LR\n  A --> B[Fixed]'
      code.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: '' }))
    })
    await page.waitForSelector('[data-wm-editor] .wm-mermaid-preview[data-wm-mermaid-state="ready"] svg', { timeout: 30000 })
    assert.match(plain(await page.locator('[data-wm-editor] .wm-mermaid-preview svg').textContent()), /Fixed/u)
    assert.equal(await saveNow(page), '```mermaid\nflowchart LR\n  A --> B[Fixed]\n```\n')
  } finally {
    await page.close()
  }
})

test('a Mermaid diagram at the end leaves an editable area below it', async () => {
  const initial = '```mermaid\nflowchart LR\n  A[Write] --> B[Preview]\n```\n'
  const page = await openEditor(browser, { initial })
  try {
    await page.waitForSelector('[data-wm-editor] .wm-mermaid-preview[data-wm-mermaid-state="ready"] svg', { timeout: 30000 })
    const box = await page.locator('[data-wm-editor]').boundingBox()
    await page.mouse.click(box.x + box.width / 2, box.y + box.height - 20)
    await page.keyboard.type('After the diagram.')

    assert.equal(
      plain(await page.locator('[data-wm-editor] pre > code').textContent()).trimEnd(),
      'flowchart LR\n  A[Write] --> B[Preview]',
    )
    assert.equal(await page.locator('[data-wm-editor] [data-wm-mermaid-spacer]').textContent(), 'After the diagram.')
    assert.equal(await saveNow(page), `${initial}\nAfter the diagram.\n`)
  } finally {
    await page.close()
  }
})

test('wide Gantt diagrams keep a readable width and scroll horizontally', async () => {
  const initial = [
    '```mermaid',
    'gantt',
    '    title Wide gantt',
    '    dateFormat YYYY-MM-DD',
    '    axisFormat %Y-%m',
    '    section Plan',
    '      2026 work :a1, 2026-12-01, 2026-12-31',
    '      2027 work :a2, 2027-01-01, 2027-12-31',
    '```',
    '',
  ].join('\n')
  const page = await openEditor(browser, { initial })
  try {
    await page.waitForSelector('[data-wm-editor] .wm-mermaid-preview[data-wm-mermaid-state="ready"] svg[aria-roledescription="gantt"]', { timeout: 30000 })
    const metrics = await page.locator('[data-wm-editor] .wm-mermaid-preview').evaluate(container => {
      const svg = container.querySelector('svg')
      const ticks = [...svg.querySelectorAll('.tick text')].map(text => text.getBoundingClientRect())
      return {
        svgWidth: svg.getBoundingClientRect().width,
        clientWidth: container.clientWidth,
        scrollWidth: container.scrollWidth,
        tickCount: ticks.length,
        tickOverlap: ticks.some((box, index) => index > 0 && box.left < ticks[index - 1].right),
      }
    })
    assert.ok(metrics.svgWidth > metrics.clientWidth, JSON.stringify(metrics))
    assert.ok(metrics.scrollWidth > metrics.clientWidth, JSON.stringify(metrics))
    assert.ok(metrics.tickCount >= 6, JSON.stringify(metrics))
    assert.equal(metrics.tickOverlap, false, JSON.stringify(metrics))
  } finally {
    await page.close()
  }
})
