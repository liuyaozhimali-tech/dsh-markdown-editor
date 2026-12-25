import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { chromium } from 'playwright-core'

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')

export function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean)
  return candidates.find(candidate => fs.existsSync(candidate))
}

let reactScriptPromise

async function reactScript() {
  reactScriptPromise ??= build({
    stdin: {
      contents: [
        "import React from 'react'",
        "import * as ReactDOM from 'react-dom'",
        "import { createRoot } from 'react-dom/client'",
        'window.__testReact = React',
        'window.__testReactDOM = ReactDOM',
        'window.__testCreateRoot = createRoot',
      ].join('\n'),
      resolveDir: ROOT,
      sourcefile: 'editor-test-react-entry.js',
    },
    bundle: true,
    write: false,
    format: 'iife',
    platform: 'browser',
    target: 'es2022',
    logLevel: 'warning',
  }).then(result => result.outputFiles[0].text)
  return reactScriptPromise
}

export async function launchBrowser() {
  const executablePath = findChrome()
  if (executablePath === undefined) {
    throw new Error('Chrome not found. Set CHROME_PATH to test the editor UI.')
  }
  return chromium.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox'],
  })
}

const PAGE_HTML = [
  '<!doctype html><html><head><style>',
  'html,body,#root{margin:0;height:100%;width:100%}',
  'body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}',
  '</style></head><body><div id="root"></div></body></html>',
].join('')

/**
 * Load the real built client bundle, mount its Editor component with a fake
 * DSH context, and return the Playwright page plus a captured-save helper.
 */
export async function openEditor(browser, {
  initial = '',
  viewport = { width: 1000, height: 800 },
  fileNavigator = false,
  filePath = '/tmp/workspace/note.md',
  root = '/tmp/workspace',
} = {}) {
  const page = await browser.newPage({ viewport })
  await page.setContent(PAGE_HTML)
  await page.addScriptTag({ content: await reactScript() })
  await page.evaluate(() => {
    window.__ModuleLoader__ = { load(definition) { window.__editorDefinition = definition } }
  })
  await page.addScriptTag({ path: path.join(ROOT, 'client.js') })
  await page.evaluate(({ initialText, fileNavigator, filePath, root }) => {
    const definition = window.__editorDefinition
    if (definition === undefined) throw new Error('client bundle did not call __ModuleLoader__.load')
    const module = definition.factory(id => id === 'react' ? window.__testReact : window.__testReactDOM)
    const dictionaries = {}
    const registrations = []
    window.__savedSaves = []
    window.__openedResources = []
    window.__factoryCalls = []
    const renderFactorySlot = (name, inputs) => {
      window.__factoryCalls.push(name)
      if (!fileNavigator) return null
      if (name === 'sidebar.files.navigator.toggle') {
        return window.__testReact.createElement('button', {
          type: 'button',
          'data-test-file-navigator-toggle': '',
        }, '文件导航')
      }
      if (name === 'sidebar.files.navigator') {
        window.__fileNavigatorInputs = { page: inputs.page, hasOnOpen: typeof inputs.onOpen === 'function' }
        window.__openFromFileNavigator = inputs.onOpen
        return window.__testReact.createElement('aside', { 'data-test-file-navigator': '' }, '文件树')
      }
      return null
    }
    const context = {
      effect(effect) { return effect() },
      locale: {
        bind(namespace) {
          return (key, params = {}) => String(dictionaries[namespace]?.zh?.[key] ?? key)
            .replace(/\{(\w+)\}/g, (_, name) => params[name] ?? '')
        },
        register(namespace, dictionary) { dictionaries[namespace] = dictionary; return () => {} },
      },
      sidebarRightTabs: { register() { return () => {} } },
      sidebarRight: {
        registerCloseHandler() { return () => {} },
        openTab() {},
        openResource() {},
        close() {},
        mounted: { getSnapshot: () => 's1', subscribe: () => () => {} },
        openTabs: { getSnapshot: () => [] },
      },
      contextMenus: { register() { return () => {} }, notify() {} },
      slots: {
        inject(_name, callback) { callback(); return () => {} },
        register(spec, Component) { registrations.push({ spec, Component }); return () => {} },
      },
      connection: {
        rpc: {
          async call(_channel, endpoint, payload) {
            if (endpoint.endsWith('/readMarkdown')) {
              return {
                ok: true,
                value: {
                  ok: true,
                  value: {
                    text: initialText,
                    version: 'v1',
                    absolutePath: filePath,
                    root,
                  },
                },
              }
            }
            if (endpoint.endsWith('/saveMarkdown')) {
              window.__savedSaves.push(payload.args)
              return { ok: true, value: { ok: true, value: { version: `v${window.__savedSaves.length + 1}` } } }
            }
            return { ok: true, value: { ok: true, value: {} } }
          },
        },
      },
    }
    module.apply(context)
    const t = context.locale.bind('workspaceMarkdownEditor')
    const Editor = registrations.find(entry => entry.spec.name === 'sidebar.right.pane.tab').Component
    const tab = {
      id: 'test-tab',
      contentId: `dsh-resource://file/session/s1/${filePath}`,
      title: filePath.split('/').pop() ?? 'note.md',
      visible: true,
      actions: {
        close() {},
        openResource(address, options) { window.__openedResources.push({ address, options: options ?? null }) },
      },
    }
    const useTabInfo = () => ({
      tab,
      panel: { id: 'panel-1', isFloating: false },
      sidebar: { expanded: true, fullscreen: false },
    })
    window.__testCreateRoot(document.getElementById('root')).render(
      window.__testReact.createElement(Editor, { sessionId: 's1', t, useTabInfo, renderFactorySlot }),
    )
  }, { initialText: initial, fileNavigator, filePath, root })
  await page.waitForSelector('[data-wm-editor]')
  await page.waitForFunction(() => document.activeElement?.matches('[data-wm-editor]') === true)
  return page
}

export async function switchView(page, label) {
  await page.getByRole('button', { name: label, exact: true }).click()
}

export async function saveNow(page) {
  const before = await page.evaluate(() => window.__savedSaves.length)
  await page.locator('button[data-wm-save]').click()
  await page.waitForFunction(count => window.__savedSaves.length > count, before)
  return page.evaluate(() => window.__savedSaves.at(-1).content)
}

export async function pressInto(page, selector, nodeText, offset, text) {
  await page.evaluate(({ selector, nodeText, offset }) => {
    const root = document.querySelector(selector)
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    let node
    while ((node = walker.nextNode()) !== null) {
      if (node.nodeValue.includes(nodeText)) break
    }
    if (node === null) throw new Error(`text not found: ${nodeText}`)
    const range = document.createRange()
    range.setStart(node, offset)
    range.collapse(true)
    const selection = getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    root.focus()
  }, { selector, nodeText, offset })
  await page.keyboard.type(text)
}
