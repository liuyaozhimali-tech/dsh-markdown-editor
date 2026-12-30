<p align="center">
  <img src="icon.svg" width="72" height="72" alt="DSH Markdown Editor" />
</p>

<h1 align="center">DSH Markdown Editor</h1>

<p align="center">
  <strong>在 DeepSeek Harness 的右侧边栏里，舒服地写 Markdown。</strong><br />
  富文本、源码、分屏预览、Mermaid 图表、文档大纲与工作区文件管理，一站齐备。
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License" /></a>
  <a href="https://github.com/liuyaozhimali-tech/dsh-markdown-editor"><img src="https://img.shields.io/github/stars/liuyaozhimali-tech/dsh-markdown-editor?style=flat" alt="GitHub stars" /></a>
  <a href="https://www.npmjs.com/package/@liuyaozhimali-tech/dsh-markdown-editor"><img src="https://img.shields.io/npm/v/@liuyaozhimali-tech%2Fdsh-markdown-editor?style=flat" alt="npm version" /></a>
</p>

![富文本编辑与文档大纲](docs/screenshots/rich-outline.png)

## 亮点

- **打开即写**：Markdown 文件默认进入富文本模式，顶部可切换 编辑+预览 / 编辑 / 预览 / 富文本。
- **输入即排版**：连续输入 `# `、`- `、`1. `、`[] `、`**粗体**`、`` `代码` ``, ```` ```js ```` 等，自动变成对应 Markdown 结构。
- **Mermaid 图表**：写一个 ```` ```mermaid ```` 代码块，富文本、编辑+预览和预览视图都会显示图表；SVG 不会写回 Markdown。
- **文档大纲**：富文本书写时显示右侧悬浮大纲，标题逐级缩进；点击条目跳到对应章节，并高亮当前章节。
- **顺手的列表**：列表内 Enter 创建同级项，待办自动带未勾选复选框；Tab / Shift+Tab 缩进与反缩进；行首 Backspace 只拆掉标记。
- **文件树常驻**：Markdown 编辑器旁可直接显示工作区文件导航树，点其他文件原地打开，不必来回切“工作区文件”页。
- **不破坏原排版**：只是来回切视图不会重写源码；富文本改动用字符级 diff 只回写改动部分。
- **完整的文件管理**：在右侧文件树中新建 Markdown 文件/文件夹、重命名、移动、删除，支持拖拽；操作过程中保护已打开的编辑标签。
- **保存可信**：版本冲突检测、未保存提醒、关闭前保存/放弃/取消，以及异常前的草稿保护。

## 快速开始

要求：**DSH 0.4.0-rc.1 及以上**。

```bash
git clone https://github.com/liuyaozhimali-tech/dsh-markdown-editor.git
```

在 DSH 中打开 **设置 → 插件 → 添加插件**，选择克隆出来的目录；启用后即可使用。包名是 `@liuyaozhimali-tech/dsh-markdown-editor`，无需构建，仓库里已包含 `client.js`。

npm 包：<https://www.npmjs.com/package/@liuyaozhimali-tech/dsh-markdown-editor>

安装后，在右侧边栏打开 **工作区文件**（`+` → “工作区文件”，或运行 `workspace.files` 命令），点击任意 `.md` / `.markdown` 文件即可开始编辑。

### 从「发现」安装

本仓库提供 DSH 插件索引：

<https://liuyaozhimali-tech.github.io/dsh-markdown-editor/plugin-index.json>

在 DSH 的**插件**页开启实验性插件 **自定义插件索引**，然后到 **发现 → 添加索引源** 粘贴上面的 URL，搜索“工作区 Markdown 编辑器”即可安装。

> 需要重新构建或运行测试时，请使用 Node 24+ 和本机 Chrome。见下文 [开发](#开发) 与 [测试](#测试)。

## 使用

### 四种视图

- **富文本**（默认）：直接在渲染后的正文中编辑，带格式工具栏和大纲开关。
- **编辑+预览**：左边写 Markdown 源码，右边实时渲染；栏窄时自动上下排列。
- **编辑**：纯源码编辑。
- **预览**：只读渲染结果。

顶部切换视图后会自动聚焦编辑区。源码编辑区与富文本编辑区都没有外框，高度随内容增长；源码里自动补全待办行时，光标会停在原位置。

### Mermaid 图表

在 Markdown 中使用带 `mermaid` 语言标记的围栏代码块：

````markdown
```mermaid
flowchart LR
  写 Markdown --> 实时预览
```
````

- **富文本**：代码块仍然可编辑，图表显示在它下方；修改源码后自动重绘。
- **编辑+预览 / 预览**：只显示图表，不重复显示代码；左侧源码仍可编辑。
- **宽幅甘特图**：保持可读宽度，在图表卡片内横向滚动查看完整时间线。
- **浅色 / 深色主题**：跟随 DSH，主题切换后自动重绘。
- **错误提示**：语法错误会在原位置提示，不影响继续编辑或保存。
- **保存安全**：图表只是显示层，SVG 和布局节点不会进入 Markdown，保存结果仍然是原来的代码块。

Mermaid 已随插件打包并懒加载，无需联网或额外安装。

### Markdown 快捷输入

在源码或富文本中，都支持常见的“输入快捷键”功能。

| 输入 | 结果 |
| --- | --- |
| `# ` – `###### ` | 一至六级标题 |
| `- ` / `* ` / `+ ` | 项目符号列表 |
| `1. ` | 编号列表 |
| `[] ` / `[ ] ` / `[x] ` | 未勾选 / 已勾选待办 |
| `> ` | 引用 |
| ```` ```js ```` + Enter | 带语言标记的代码块 |
| `---` + Enter | 分隔线 |
| `**粗体**` / `*斜体*` / `~~删除线~~` | 行内格式 |
| `` `代码` `` / `[文字](链接)` | 行内代码 / 链接 |

列表内的一些细节：

- Enter 会创建**同级**的新列表项；待办项会带一个新的未勾选复选框。
- Tab / Shift+Tab 调整列表层级，支持多行选择，光标保持原位。
- 在列表行首按 Backspace，只去掉项目符号/编号或复选框，文字留在本行，不会跳到上一行。
- 列表项里继续输入 `## ` 等标题语法，会把当前行转成标题并拆开列表。
- 在已有文字的行首输入 `[] ` / `[ ] ` / `[x] `，整行会转为待办，原文字保留，光标停在原文字前。
- 行首语法转换后使用文本光标，不会出现“中文输入法首字母残留”。

### 文档大纲

富文本格式工具栏最右侧有 **大纲** 按钮。开启后，文档右侧会悬浮显示 H1–H6 标题大纲：

- 随正文编辑实时更新；
- 点击条目滚动到对应章节，并高亮当前章节；
- 再次点击 **大纲** 或按面板右上角关闭按钮即可隐藏；
- 开关状态会记住。

### 文件导航与文件管理

Markdown 编辑器标题栏右侧有 DSH 内置的 **文件导航** 按钮（文件夹图标）。打开后：

- 工作区文件树固定显示在编辑器旁；
- 点击其他文件会在当前标签原地打开；
- 与 DSH 内置文件预览的导航器共用搜索、刷新和宽度设置，并按分栏记忆开关状态；
- 窄屏时文件树覆盖编辑器，可按 Esc 收起。

在“工作区文件”页中：

- **文件夹**右键：在此新建 Markdown 文件 / 新建文件夹 / 重命名 / 移动到… / 删除。
- **文件**右键：重命名 / 移动 / 删除。
- 将文件或文件夹**拖到文件夹行**上，可移动到该目录；不能拖入自身或子目录。
- 删除是永久删除，需要二次确认；符号链接会被拒绝。

文件重命名、移动或删除后，已打开的 Markdown 标签会自动跟随；如有未保存修改，会先提示保存或关闭，避免丢失内容。

### 保存与安全

- 保存走版本校验：文件被外部改动时不会覆盖，会提示冲突；可复制当前 Markdown 草稿，再重新载入。
- 未保存内容在切换标签页或会话时保留。
- 关闭修改过的标签前可选择保存、放弃或取消。
- 富文本的修改只回写实际变化部分，保留原有的 `*` 列表符号、空行和空格等源码排版。
- 保存会按 GFM 规范化空白和表格分隔行（如 `|---|` → `| --- |`）。

## 截图

![编辑 + 预览视图](docs/screenshots/split-preview.png)

## 开发

仓库结构：

| 路径 | 作用 |
| --- | --- |
| `index.js` | Host 服务的 Markdown 读写、版本校验，以及文件和文件夹操作 |
| `src/client.jsx` | 编辑器、工具栏、大纲、文件导航、菜单、弹窗和交互状态 |
| `src/shortcuts.js` | 源码与 contenteditable 的 Markdown 快捷输入规则 |
| `src/markdown.js` | Markdown ↔ 富文本往返、净化与字符级 diff 回写 |
| `src/mermaid.js` | Mermaid 懒加载、主题选择、串行渲染与 SVG 缓存 |
| `src/styles.js` | 只使用 DSH 主题 token 的界面样式 |
| `tests/` | 52 项自动化测试 |
| `build.mjs` | 用 esbuild 生成 `client.js` |

```bash
npm install
npm test             # 52 项测试
node build.mjs       # 重新生成 client.js
npm run screenshots  # 重新生成 README 截图
```

- E2E 测试用 `playwright-core` 驱动本机 Chrome；需要指定浏览器时设置 `CHROME_PATH`。
- 测试只依赖 `devDependencies` 中的 `jsdom`、`playwright-core`，不会打进 `client.js`。
- `client.js` 是已构建并提交的浏览器 bundle；`react` / `react-dom` 由 DSH 共享模块表提供，其余浏览器依赖已打包。Mermaid 让构建产物约为 3.5 MB，但只在文档中存在图表时才初始化。

## 测试

`npm test` 一次跑完 52 项测试：

- `host.test.mjs`：读写/版本冲突、文件与文件夹的新建/重命名/移动/删除、路径越界与符号链接拒绝。
- `markdown.test.mjs`：Markdown 渲染与保存、Mermaid 预览节点清理、待办分隔空格规范化、松散/普通任务列表、列表符号保留、零宽字符清理、diff 回写。
- `shortcuts.test.mjs`：源码和富文本快捷规则、列表缩进、行首退格、待办换行、行内格式。
- `editor.e2e.test.mjs`：真实 Chromium 中加载打包后的 `client.js`，覆盖默认富文本、视图切换、自动聚焦、高度自适应、连续输入、保存、文件导航器、大纲跳转、行首待办转换，以及 Mermaid 渲染、错误恢复、保存隔离和宽幅甘特图横向滚动。

测试覆盖包括：**列表内标题/待办转换、Enter 同级续项、复选框保存、普通/编号列表、Markdown 往返、松散任务列表、版本冲突、路径安全** 等此前修过的问题。

## 已知边界

- 只接管 `.md` / `.markdown`；其他类型文件由图内其他预览器处理。
- 只编辑 Markdown 正文；YAML frontmatter 以原文 textarea 保留编辑，不做字段化表单。
- 源码编辑区是等宽纯文本 textarea，暂不做语法着色或行号。
- 不支持在编辑器内新增或拖入图片；已有相对图片可以显示，保存时保留相对地址。
- 原始 HTML 只保留经过安全过滤的常用排版标签；脚本、iframe 等会移除。
- Mermaid 只识别带 `mermaid` 语言标记的围栏代码块；裸 Mermaid 文本、HTML 块或其他图表语法不会自动渲染。
- Mermaid 图表是静态预览，不启用图内点击/跳转事件，也不提供导出图片按钮。
- 输入规则面向常见行内和行首写法；代码块内不触发，粘贴不会套用输入规则。
- 文件与文件夹管理一次只操作一个对象；不提供多选、撤销或回收站。
- 新文件只创建 `.md` / `.markdown`（未写扩展名时自动补 `.md`）；符号链接不参与重命名、移动或删除。
- 当前的文件操作通过 Host 本地文件系统执行，并按当前会话工作区做包含性校验。

## License

[MIT](LICENSE)。打包的第三方库及其许可见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 和 `licenses/`。
