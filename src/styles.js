/** Scoped styles for the Workspace Markdown editor and its dialogs. */
export const STYLES = String.raw`
.wm-root {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  container-type: inline-size;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  font-size: 13px;
  line-height: 1.5;
}
.wm-header {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  box-sizing: border-box;
  min-height: 44px;
  padding: 7px 10px 7px 14px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base);
}
.wm-file {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 auto;
  min-width: 0;
}
.wm-file-icon {
  display: flex;
  flex: none;
  color: var(--dsw-alias-brand-primary);
}
.wm-title-icon {
  display: inline-flex;
  align-items: center;
  margin-right: 4px;
  vertical-align: -2px;
  color: var(--dsw-alias-brand-primary);
}
.wm-file-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.wm-file-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 600;
}
.wm-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.wm-title-dirty {
  display: inline-flex;
  align-items: center;
  margin-left: 4px;
  color: var(--dsw-alias-state-warn-primary);
  font-size: 8px;
  vertical-align: middle;
}
.wm-file-path {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
}
.wm-actions {
  display: flex;
  flex: none;
  align-items: center;
  gap: 4px;
}
.wm-reload-icon {
  display: none;
  font-size: 15px;
  line-height: 1;
}
.wm-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-height: 28px;
  padding: 0 8px;
  border: 0.5px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font: inherit;
  white-space: nowrap;
  cursor: pointer;
}
.wm-button:hover {
  background: var(--dsw-alias-bg-layer-2);
}
.wm-button:focus-visible,
.wm-tool:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.wm-button:disabled {
  opacity: 0.45;
  cursor: default;
}
.wm-button-primary {
  padding: 0 12px;
  border-color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-bg-base);
  font-weight: 600;
}
.wm-button-primary:hover {
  background: var(--dsw-alias-brand-primary);
  opacity: 0.9;
}
.wm-button-danger {
  border-color: var(--dsw-alias-state-error-primary);
  background: var(--dsw-alias-state-error-primary);
  color: var(--dsw-alias-bg-base);
  font-weight: 600;
}
.wm-button-danger:hover {
  background: var(--dsw-alias-state-error-primary);
  opacity: 0.9;
}
.wm-button-outline {
  border-color: var(--dsw-alias-border-l1);
}
.wm-toolbar {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
  padding: 6px 10px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-base);
}
.wm-tool {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 28px;
  padding: 0 6px;
  border: 0.5px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  line-height: 1;
  cursor: pointer;
}
.wm-tool:hover {
  background: var(--dsw-alias-bg-layer-2);
}
.wm-tool[aria-pressed="true"] {
  border-color: var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-brand-primary);
}
.wm-tool:disabled {
  opacity: 0.45;
  cursor: default;
}
.wm-bold { font-weight: 700; }
.wm-italic { font-style: italic; }
.wm-strike { text-decoration: line-through; }
.wm-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
}
.wm-sep {
  flex: none;
  width: 1px;
  height: 18px;
  margin: 0 4px;
  background: var(--dsw-alias-border-l1);
}
.wm-status {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  white-space: nowrap;
}
.wm-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-state-idle-primary);
}
.wm-dot-dirty { background: var(--dsw-alias-state-warn-primary); }
.wm-dot-saved { background: var(--dsw-alias-state-success-primary); }
.wm-dot-busy { background: var(--dsw-alias-brand-primary); }
.wm-viewbar {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: 2px;
  padding: 5px 10px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.wm-view-button {
  flex: 1 1 auto;
  min-height: 26px;
  padding: 0 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  white-space: nowrap;
  cursor: pointer;
}
.wm-view-button:hover {
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
}
.wm-view-button[aria-pressed="true"] {
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
}
.wm-view-button:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
}
.wm-view-button:disabled { opacity: 0.55; cursor: default; }
.wm-layout {
  position: relative;
  isolation: isolate;
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
}
.wm-layout,
.wm-layout > [data-slot-factory='sidebar.files.navigator'] {
  --wm-navigator-covered: initial;
}
.wm-layout > * { visibility: var(--wm-navigator-covered, inherit); }
.wm-layout:has(> [data-slot-factory='sidebar.files.navigator'] > [data-files-navigator-mode='fill']) {
  --wm-navigator-covered: hidden;
}
@media (width < 768px) {
  .wm-layout:has(> [data-slot-factory='sidebar.files.navigator'] > [data-files-navigator-mode]) {
    --wm-navigator-covered: hidden;
  }
}
.wm-content-wrap {
  position: relative;
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
}
.wm-content {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  padding: 18px 20px;
  scrollbar-gutter: stable;
}
.wm-paper {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0;
  width: 100%;
  max-width: 860px;
  margin: 0 auto;
}
.wm-paper > .wm-editor { flex: 1 0 auto; }
.wm-outline {
  position: absolute;
  z-index: 5;
  top: 12px;
  right: 16px;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: min(240px, calc(100% - 32px));
  max-height: calc(100% - 24px);
  padding: 8px 0;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: var(--dsw-elevation-prominent, 0 8px 28px rgba(0, 0, 0, 0.16));
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 1.45;
}
.wm-outline-head {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  padding: 0 6px 6px 12px;
  font-weight: 600;
}
.wm-outline-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-left: auto;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
}
.wm-outline-close:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.wm-outline-close:focus-visible,
.wm-outline-link:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
.wm-outline-list {
  flex: 1 1 auto;
  min-height: 0;
  margin: 0;
  padding: 0;
  overflow: auto;
  list-style: none;
  overscroll-behavior: contain;
}
.wm-outline-list li { margin: 0; padding: 0; }
.wm-outline-link {
  display: block;
  width: 100%;
  box-sizing: border-box;
  padding: 5px 12px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  cursor: pointer;
}
.wm-outline-link:hover { background: var(--dsw-alias-bg-layer-2); }
.wm-outline-link[aria-current='location'] {
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-brand-primary);
  font-weight: 600;
}
.wm-outline-empty {
  margin: 0;
  padding: 6px 14px 8px;
  color: var(--dsw-alias-label-secondary);
}
.wm-notice {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 0 0 12px;
  padding: 8px 10px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
}
.wm-notice-wrap {
  flex: none;
  box-sizing: border-box;
  padding: 8px 20px 0;
}
.wm-notice-wrap .wm-notice {
  max-width: 860px;
  margin: 0 auto;
}
.wm-notice-error { border-color: var(--dsw-alias-state-error-primary); }
.wm-notice-warn { border-color: var(--dsw-alias-state-warn-primary); }
.wm-notice-text {
  flex: 1 1 auto;
  min-width: 0;
  overflow-wrap: anywhere;
}
.wm-notice .wm-button {
  flex: none;
  min-height: 24px;
}
.wm-frontmatter {
  flex: none;
  margin: 0 0 14px;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
}
.wm-frontmatter summary {
  padding: 8px 10px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  cursor: pointer;
}
.wm-frontmatter-note {
  margin: 0;
  padding: 0 10px 8px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.5;
}
.wm-frontmatter textarea {
  display: block;
  box-sizing: border-box;
  width: 100%;
  min-height: 96px;
  padding: 8px 10px;
  border: 0;
  border-top: 1px solid var(--dsw-alias-border-l1);
  outline: none;
  resize: vertical;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font: 12px/1.55 ui-monospace, SFMono-Regular, Menlo, monospace;
}
.wm-editor {
  min-height: 260px;
  outline: none;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 1.72;
  word-break: break-word;
  caret-color: var(--dsw-alias-label-primary);
}
.wm-editor:empty::before {
  display: block;
  color: var(--dsw-alias-label-secondary);
  opacity: 0.6;
  content: attr(data-placeholder);
  pointer-events: none;
}
.wm-workbench {
  display: grid;
  flex: 1 1 auto;
  grid-template-columns: minmax(0, 1fr);
  gap: 18px;
  min-height: 0;
  align-items: stretch;
}
.wm-workbench-split { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
.wm-source {
  display: block;
  box-sizing: border-box;
  width: 100%;
  min-height: 0;
  padding: 0;
  border: 0;
  outline: none;
  resize: none;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: 12.5px/1.65 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  tab-size: 2;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.wm-source:focus-visible { outline: none; }
.wm-preview { min-width: 0; min-height: 360px; height: 100%; }
.wm-preview input[type="checkbox"] { pointer-events: none; }
.wm-preview > :first-child { margin-top: 0; }
.wm-editor h1, .wm-editor h2, .wm-editor h3,
.wm-editor h4, .wm-editor h5, .wm-editor h6 {
  margin: 1.2em 0 0.65em;
  scroll-margin-top: 14px;
  line-height: 1.35;
  font-weight: 650;
}
.wm-editor h1 { font-size: 1.75rem; }
.wm-editor h2 { font-size: 1.4rem; }
.wm-editor h3 { font-size: 1.15rem; }
.wm-editor h4, .wm-editor h5, .wm-editor h6 { font-size: 1rem; }
.wm-editor p { margin: 0.65em 0; }
.wm-editor a {
  color: var(--dsw-alias-brand-primary);
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}
.wm-editor code {
  padding: 0.1em 0.36em;
  border: 0.5px solid var(--dsw-alias-border-l1);
  border-radius: 4px;
  background: var(--dsw-alias-bg-layer-1);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.88em;
}
.wm-editor pre {
  margin: 0.8em 0;
  padding: 12px 14px;
  overflow: auto;
  border: 0.5px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  white-space: pre;
}
.wm-editor pre code {
  padding: 0;
  border: 0;
  background: transparent;
  font-size: 12px;
  line-height: 1.55;
}
.wm-editor pre.wm-mermaid-source-hidden { display: none; }
.wm-mermaid-preview {
  margin: 0.35em 0 0.85em;
  padding: 12px;
  overflow-x: auto;
  border: 0.5px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.5;
  text-align: center;
  cursor: default;
  user-select: none;
}
.wm-preview .wm-mermaid-preview { margin-top: 0.8em; }
.wm-mermaid-preview svg {
  display: block;
  max-width: 100% !important;
  height: auto !important;
  margin: 0 auto;
}
.wm-mermaid-preview svg[aria-roledescription="gantt"] {
  max-width: none !important;
  margin-left: 0;
  margin-right: 0;
}
.wm-mermaid-preview[data-wm-mermaid-state="loading"] { text-align: left; }
.wm-mermaid-preview[data-wm-mermaid-state="error"] {
  border-color: var(--dsw-alias-state-error-primary);
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 45%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, var(--dsw-alias-bg-layer-1));
  text-align: left;
}
.wm-mermaid-preview .wm-mermaid-error {
  margin: 0;
  color: var(--dsw-alias-state-error-primary);
  font-size: 12px;
  line-height: 1.5;
}
.wm-editor blockquote {
  margin: 0.75em 0;
  padding: 0.25em 0 0.25em 1em;
  border-left: 3px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-secondary);
}
.wm-editor blockquote > :first-child { margin-top: 0; }
.wm-editor blockquote > :last-child { margin-bottom: 0; }
.wm-editor ul, .wm-editor ol {
  margin: 0.6em 0;
  padding-left: 1.5em;
}
.wm-editor li { margin: 0.24em 0; }
.wm-editor li.wm-task-item { list-style: none; }
.wm-editor li input[type="checkbox"] {
  margin: 0 0.4em 0 0;
  vertical-align: middle;
  accent-color: var(--dsw-alias-brand-primary);
  cursor: pointer;
}
.wm-editor hr {
  margin: 1.25em 0;
  border: none;
  border-top: 1px solid var(--dsw-alias-border-l1);
}
.wm-editor table {
  width: 100%;
  margin: 1em 0;
  border-collapse: collapse;
  font-size: 13px;
}
.wm-editor th, .wm-editor td {
  padding: 6px 9px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  text-align: left;
  vertical-align: top;
}
.wm-editor th {
  background: var(--dsw-alias-bg-layer-1);
  font-weight: 600;
}
.wm-editor img {
  max-width: 100%;
  height: auto;
  border-radius: 6px;
}
.wm-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 240px;
  padding: 24px;
  text-align: center;
  color: var(--dsw-alias-label-secondary);
}
.wm-state-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
}
.wm-state-detail {
  max-width: 460px;
  margin: 0;
  font-size: 12px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.wm-folder-location {
  margin-bottom: 10px;
  overflow-wrap: anywhere;
}
[data-files-entry="directory"] button[aria-expanded] {
  cursor: grab;
}
[data-files-entry="file"] button {
  cursor: grab;
}
button[data-wm-drop-target="true"] {
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2);
  outline: 2px dashed var(--dsw-alias-brand-primary);
  outline-offset: -2px;
}
.wm-drag-ghost {
  position: fixed;
  z-index: 1200;
  max-width: 280px;
  padding: 6px 10px;
  overflow: hidden;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-overlay);
  box-shadow: var(--dsw-elevation-prominent, 0 12px 30px rgb(0 0 0 / 0.25));
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
  pointer-events: none;
}
.wm-folder-dragging,
.wm-folder-dragging * {
  cursor: grabbing !important;
  user-select: none !important;
}
.wm-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 16px;
  background: var(--dsw-alias-bg-mask-1, color-mix(in srgb, var(--dsw-alias-label-primary) 28%, transparent));
  backdrop-filter: blur(2px);
}
.wm-modal {
  box-sizing: border-box;
  width: min(360px, 100%);
  max-height: calc(100vh - 32px);
  padding: 16px;
  overflow: auto;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  background: var(--dsw-alias-bg-overlay);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-prominent, 0 16px 48px rgb(0 0 0 / 0.25));
}
.wm-modal-title {
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}
.wm-modal-copy {
  margin: 0 0 12px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.6;
}
.wm-field-label {
  display: block;
  margin-bottom: 6px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
.wm-field-hint {
  margin: 6px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.wm-input {
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 0 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  outline: none;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font: inherit;
}
.wm-input:focus { border-color: var(--dsw-alias-brand-primary); }
.wm-input:focus-visible,
.wm-frontmatter textarea:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.wm-modal-error {
  margin: 8px 0 0;
  color: var(--dsw-alias-state-error-primary);
  font-size: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.wm-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 16px;
}
@container (max-width: 380px) {
  .wm-status-text { display: none; }
  .wm-reload-icon { display: inline; }
  .wm-reload-label { display: none; }
  .wm-notice-wrap { padding-inline: 12px; }
}
@container (max-width: 420px) {
  .wm-workbench-split { grid-template-columns: minmax(0, 1fr); }
}
`
