import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { launchBrowser, openEditor, switchView } from './helpers/browser-editor.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = path.join(root, 'docs', 'screenshots')
const demo = [
  '# 写作手册',
  '',
  '用 Markdown 写一份漂亮的文档，从右侧边栏开始。',
  '',
  '## 输入即排版',
  '',
  '输入 `## `、`- `、`[] ` 或 `**粗体**`，内容会立即变成对应的 Markdown 结构。',
  '',
  '- [x] 待办自动生成复选框',
  '- [ ] 回车创建同级待办',
  '- [ ] Tab 调整列表层级',
  '',
  '> 写得自然，保存下来就是干净的 Markdown。',
  '',
  '## 三种写作方式',
  '',
  '| 视图 | 适合 |',
  '| --- | --- |',
  '| 富文本 | 直接排版 |',
  '| 编辑 + 预览 | 对照源码 |',
  '| 编辑 | 纯源码 |',
  '',
  '## 文档大纲',
  '',
  '标题会按层级出现在右侧大纲里。点击条目，即可跳到对应的章节。',
  '',
  '### 随文档更新',
  '',
  '增加、修改或删除标题，大纲都会同步刷新。',
  '',
  '## 发布前检查',
  '',
  '- [ ] 检查标点',
  '- [ ] 确认链接',
  '- [ ] 保存并提交',
  '',
].join('\n')

await mkdir(out, { recursive: true })
const browser = await launchBrowser()
try {
  let page = await openEditor(browser, {
    initial: demo,
    viewport: { width: 1200, height: 820 },
    filePath: '/workspace/指南/写作手册.md',
    root: '/workspace',
  })
  await page.locator('[data-wm-outline-toggle]').click()
  await page.waitForSelector('.wm-outline-link')
  await page.evaluate(() => document.activeElement?.blur())
  await page.screenshot({ path: path.join(out, 'rich-outline.png') })
  await page.close()

  page = await openEditor(browser, {
    initial: demo,
    viewport: { width: 1200, height: 820 },
    filePath: '/workspace/指南/写作手册.md',
    root: '/workspace',
  })
  await switchView(page, '编辑+预览')
  await page.waitForSelector('.wm-source')
  await page.evaluate(() => document.activeElement?.blur())
  await page.screenshot({ path: path.join(out, 'split-preview.png') })
  await page.close()
} finally {
  await browser.close()
}
console.log(`Wrote screenshots to ${out}`)
