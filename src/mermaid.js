/**
 * Lazy Mermaid renderer for Markdown fenced code blocks.
 *
 * Mermaid is large, so the browser bundle loads it only when a diagram is
 * actually present. Rendering is serialized because Mermaid keeps global
 * configuration state, and its errors are caught here so a bad diagram never
 * prevents the rest of the editor or document from working.
 */

export const MERMAID_PREVIEW_CLASS = 'wm-mermaid-preview'
export const MERMAID_PREVIEW_ATTRIBUTE = 'data-wm-mermaid-preview'
export const MERMAID_SPACER_ATTRIBUTE = 'data-wm-mermaid-spacer'

const SVG_CACHE_LIMIT = 40
const DIAGRAM_RENDER_WIDTH = 1600
const svgCache = new Map()
const pending = new Map()
let mermaidPromise
let configuredTheme
let renderCounter = 0
let renderQueue = Promise.resolve()

/** Resolve the diagram theme from DSH's resolved theme attributes. */
export function currentMermaidTheme() {
  if (typeof document === 'undefined') return 'default'
  if (document.body?.hasAttribute('data-ds-dark-theme') === true) return 'dark'
  if (String(document.documentElement?.style?.colorScheme ?? '').toLowerCase() === 'dark') return 'dark'
  if (document.documentElement?.dataset?.dsThemeSource === 'dark') return 'dark'
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches === true) return 'dark'
  return 'default'
}

/** Return the text of a Mermaid code element, or null for other code blocks. */
export function mermaidSourceOf(code) {
  if (code === null || code === undefined) return null
  const isMermaid = [...(code.classList ?? [])].some(name => name.toLowerCase() === 'language-mermaid')
  if (!isMermaid) return null
  return String(code.textContent ?? '').replace(/\u200b/gu, '').trim()
}

/** Build the non-editable container inserted next to a Mermaid code block. */
export function createMermaidPreview() {
  const preview = document.createElement('div')
  preview.className = MERMAID_PREVIEW_CLASS
  preview.setAttribute(MERMAID_PREVIEW_ATTRIBUTE, '')
  preview.setAttribute('contenteditable', 'false')
  preview.setAttribute('spellcheck', 'false')
  preview.dataset.wmMermaidState = 'loading'
  return preview
}

function browserMermaid() {
  if (mermaidPromise === undefined) {
    mermaidPromise = import('mermaid').then(module => module.default ?? module)
  }
  return mermaidPromise
}

async function configuredMermaid(theme) {
  const mermaid = await browserMermaid()
  if (configuredTheme !== theme) {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      suppressErrorRendering: true,
      theme: theme === 'dark' ? 'dark' : 'default',
      fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
      flowchart: { useMaxWidth: true },
      sequence: { useMaxWidth: true },
      gantt: { useMaxWidth: false, useWidth: DIAGRAM_RENDER_WIDTH },
    })
    configuredTheme = theme
  }
  return mermaid
}

function enqueue(work) {
  const run = renderQueue.then(work, work)
  renderQueue = run.then(() => undefined, () => undefined)
  return run
}

function cacheKey(source, theme) {
  return `${theme}\u0000${source}`
}

function remember(key, result) {
  if (svgCache.size >= SVG_CACHE_LIMIT && !svgCache.has(key)) {
    svgCache.delete(svgCache.keys().next().value)
  }
  if (svgCache.has(key)) svgCache.delete(key)
  svgCache.set(key, result)
  return result
}

function discard(id) {
  if (typeof document === 'undefined') return
  const element = document.getElementById(id)
  if (element !== null) element.remove()
}

/**
 * Render one diagram to an SVG string. Results are cached by theme and source,
 * so switching view modes does not rerun Mermaid for unchanged diagrams.
 */
export function renderMermaidSvg(source, theme) {
  const key = cacheKey(source, theme)
  if (svgCache.has(key)) return Promise.resolve(svgCache.get(key))
  if (pending.has(key)) return pending.get(key)

  const task = enqueue(async () => {
    if (svgCache.has(key)) return svgCache.get(key)
    const mermaid = await configuredMermaid(theme)
    const id = `wm-mermaid-${++renderCounter}-${Date.now().toString(36)}`
    const host = document.createElement('div')
    host.style.cssText = `position:absolute;left:-100000px;top:0;width:${DIAGRAM_RENDER_WIDTH}px;visibility:hidden;pointer-events:none`
    host.setAttribute('aria-hidden', 'true')
    document.body.appendChild(host)
    try {
      const result = await mermaid.render(id, source, host)
      if (typeof result?.svg !== 'string' || result.svg.trim() === '') {
        throw new Error('Mermaid returned no SVG')
      }
      return remember(key, result.svg)
    } finally {
      discard(id)
      host.remove()
    }
  })
  pending.set(key, task)
  const clearPending = () => { pending.delete(key) }
  task.then(clearPending, clearPending)
  return task
}
