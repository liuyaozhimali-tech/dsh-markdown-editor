/**
 * Rebuild client.js from src/client.jsx.
 *
 * Dependencies are declared in package.json but intentionally are not installed
 * inside this synced workspace. In a separate development checkout run
 * `npm install` and then `node build.mjs`; copy only this generated client.js
 * back here. Mermaid is bundled (and lazy-loaded at runtime), so the minified
 * browser artifact is larger than the editor source alone.
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const root = path.dirname(fileURLToPath(import.meta.url))
const result = await build({
  entryPoints: [path.join(root, 'src/client.jsx')],
  bundle: true,
  write: false,
  format: 'iife',
  globalName: '__workspaceMarkdownModule',
  platform: 'browser',
  target: 'es2022',
  minify: true,
  external: ['react', 'react-dom'],
  logLevel: 'warning',
})
const bundle = result.outputFiles[0].text
const output = [
  "/* Built from src/client.jsx, src/markdown.js, and src/mermaid.js. Dependencies are bundled; react/react-dom come from DSH's shared module table. */",
  "window.__ModuleLoader__.load({",
  "  id: '@liuyaozhimali-tech/dsh-markdown-editor',",
  "  factory(require) {",
  bundle,
  "    return __workspaceMarkdownModule;",
  "  },",
  "});",
  "",
].join('\n')
await writeFile(path.join(root, 'client.js'), output, 'utf8')
console.log(`Built ${path.join(root, 'client.js')} (${Buffer.byteLength(output)} bytes)`)
