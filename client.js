/* Built from src/client.jsx and src/markdown.js. Dependencies are bundled; react/react-dom come from DSH's shared module table. */
window.__ModuleLoader__.load({
  id: '@liuyaozhimali-tech/dsh-markdown-editor',
  factory(require) {
var __workspaceMarkdownModule = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/client.jsx
  var client_exports = {};
  __export(client_exports, {
    apply: () => apply2,
    inject: () => inject
  });
  var import_react = __toESM(__require("react"), 1);
  var import_react_dom = __require("react-dom");

  // src/styles.js
  var STYLES = String.raw`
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
`;

  // node_modules/marked/lib/marked.esm.js
  function _getDefaults() {
    return {
      async: false,
      breaks: false,
      extensions: null,
      gfm: true,
      hooks: null,
      pedantic: false,
      renderer: null,
      silent: false,
      tokenizer: null,
      walkTokens: null
    };
  }
  var _defaults = _getDefaults();
  function changeDefaults(newDefaults) {
    _defaults = newDefaults;
  }
  var noopTest = { exec: () => null };
  function edit(regex, opt = "") {
    let source = typeof regex === "string" ? regex : regex.source;
    const obj = {
      replace: (name, val) => {
        let valSource = typeof val === "string" ? val : val.source;
        valSource = valSource.replace(other.caret, "$1");
        source = source.replace(name, valSource);
        return obj;
      },
      getRegex: () => {
        return new RegExp(source, opt);
      }
    };
    return obj;
  }
  var other = {
    codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm,
    outputLinkReplace: /\\([\[\]])/g,
    indentCodeCompensation: /^(\s+)(?:```)/,
    beginningSpace: /^\s+/,
    endingHash: /#$/,
    startingSpaceChar: /^ /,
    endingSpaceChar: / $/,
    nonSpaceChar: /[^ ]/,
    newLineCharGlobal: /\n/g,
    tabCharGlobal: /\t/g,
    multipleSpaceGlobal: /\s+/g,
    blankLine: /^[ \t]*$/,
    doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
    blockquoteStart: /^ {0,3}>/,
    blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g,
    blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
    listReplaceTabs: /^\t+/,
    listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
    listIsTask: /^\[[ xX]\] /,
    listReplaceTask: /^\[[ xX]\] +/,
    anyLine: /\n.*\n/,
    hrefBrackets: /^<(.*)>$/,
    tableDelimiter: /[:|]/,
    tableAlignChars: /^\||\| *$/g,
    tableRowBlankLine: /\n[ \t]*$/,
    tableAlignRight: /^ *-+: *$/,
    tableAlignCenter: /^ *:-+: *$/,
    tableAlignLeft: /^ *:-+ *$/,
    startATag: /^<a /i,
    endATag: /^<\/a>/i,
    startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
    endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
    startAngleBracket: /^</,
    endAngleBracket: />$/,
    pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
    unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
    escapeTest: /[&<>"']/,
    escapeReplace: /[&<>"']/g,
    escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
    escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
    unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,
    caret: /(^|[^\[])\^/g,
    percentDecode: /%25/g,
    findPipe: /\|/g,
    splitPipe: / \|/,
    slashPipe: /\\\|/g,
    carriageReturn: /\r\n|\r/g,
    spaceLine: /^ +$/gm,
    notSpaceStart: /^\S*/,
    endingNewline: /\n$/,
    listItemRegex: (bull) => new RegExp(`^( {0,3}${bull})((?:[	 ][^\\n]*)?(?:\\n|$))`),
    nextBulletRegex: (indent) => new RegExp(`^ {0,${Math.min(3, indent - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
    hrRegex: (indent) => new RegExp(`^ {0,${Math.min(3, indent - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
    fencesBeginRegex: (indent) => new RegExp(`^ {0,${Math.min(3, indent - 1)}}(?:\`\`\`|~~~)`),
    headingBeginRegex: (indent) => new RegExp(`^ {0,${Math.min(3, indent - 1)}}#`),
    htmlBeginRegex: (indent) => new RegExp(`^ {0,${Math.min(3, indent - 1)}}<(?:[a-z].*>|!--)`, "i")
  };
  var newline = /^(?:[ \t]*(?:\n|$))+/;
  var blockCode = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/;
  var fences = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/;
  var hr = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/;
  var heading = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/;
  var bullet = /(?:[*+-]|\d{1,9}[.)])/;
  var lheadingCore = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/;
  var lheading = edit(lheadingCore).replace(/bull/g, bullet).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex();
  var lheadingGfm = edit(lheadingCore).replace(/bull/g, bullet).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex();
  var _paragraph = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/;
  var blockText = /^[^\n]+/;
  var _blockLabel = /(?!\s*\])(?:\\.|[^\[\]\\])+/;
  var def = edit(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", _blockLabel).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex();
  var list = edit(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, bullet).getRegex();
  var _tag = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul";
  var _comment = /<!--(?:-?>|[\s\S]*?(?:-->|$))/;
  var html = edit(
    "^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))",
    "i"
  ).replace("comment", _comment).replace("tag", _tag).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex();
  var paragraph = edit(_paragraph).replace("hr", hr).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", _tag).getRegex();
  var blockquote = edit(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", paragraph).getRegex();
  var blockNormal = {
    blockquote,
    code: blockCode,
    def,
    fences,
    heading,
    hr,
    html,
    lheading,
    list,
    newline,
    paragraph,
    table: noopTest,
    text: blockText
  };
  var gfmTable = edit(
    "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)"
  ).replace("hr", hr).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", _tag).getRegex();
  var blockGfm = {
    ...blockNormal,
    lheading: lheadingGfm,
    table: gfmTable,
    paragraph: edit(_paragraph).replace("hr", hr).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", gfmTable).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", _tag).getRegex()
  };
  var blockPedantic = {
    ...blockNormal,
    html: edit(
      `^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`
    ).replace("comment", _comment).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
    def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
    heading: /^(#{1,6})(.*)(?:\n+|$)/,
    fences: noopTest,
    // fences not supported
    lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
    paragraph: edit(_paragraph).replace("hr", hr).replace("heading", " *#{1,6} *[^\n]").replace("lheading", lheading).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
  };
  var escape = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/;
  var inlineCode = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/;
  var br = /^( {2,}|\\)\n(?!\s*$)/;
  var inlineText = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/;
  var _punctuation = /[\p{P}\p{S}]/u;
  var _punctuationOrSpace = /[\s\p{P}\p{S}]/u;
  var _notPunctuationOrSpace = /[^\s\p{P}\p{S}]/u;
  var punctuation = edit(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, _punctuationOrSpace).getRegex();
  var _punctuationGfmStrongEm = /(?!~)[\p{P}\p{S}]/u;
  var _punctuationOrSpaceGfmStrongEm = /(?!~)[\s\p{P}\p{S}]/u;
  var _notPunctuationOrSpaceGfmStrongEm = /(?:[^\s\p{P}\p{S}]|~)/u;
  var blockSkip = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g;
  var emStrongLDelimCore = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/;
  var emStrongLDelim = edit(emStrongLDelimCore, "u").replace(/punct/g, _punctuation).getRegex();
  var emStrongLDelimGfm = edit(emStrongLDelimCore, "u").replace(/punct/g, _punctuationGfmStrongEm).getRegex();
  var emStrongRDelimAstCore = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)";
  var emStrongRDelimAst = edit(emStrongRDelimAstCore, "gu").replace(/notPunctSpace/g, _notPunctuationOrSpace).replace(/punctSpace/g, _punctuationOrSpace).replace(/punct/g, _punctuation).getRegex();
  var emStrongRDelimAstGfm = edit(emStrongRDelimAstCore, "gu").replace(/notPunctSpace/g, _notPunctuationOrSpaceGfmStrongEm).replace(/punctSpace/g, _punctuationOrSpaceGfmStrongEm).replace(/punct/g, _punctuationGfmStrongEm).getRegex();
  var emStrongRDelimUnd = edit(
    "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)",
    "gu"
  ).replace(/notPunctSpace/g, _notPunctuationOrSpace).replace(/punctSpace/g, _punctuationOrSpace).replace(/punct/g, _punctuation).getRegex();
  var anyPunctuation = edit(/\\(punct)/, "gu").replace(/punct/g, _punctuation).getRegex();
  var autolink = edit(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex();
  var _inlineComment = edit(_comment).replace("(?:-->|$)", "-->").getRegex();
  var tag = edit(
    "^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>"
  ).replace("comment", _inlineComment).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex();
  var _inlineLabel = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/;
  var link = edit(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", _inlineLabel).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex();
  var reflink = edit(/^!?\[(label)\]\[(ref)\]/).replace("label", _inlineLabel).replace("ref", _blockLabel).getRegex();
  var nolink = edit(/^!?\[(ref)\](?:\[\])?/).replace("ref", _blockLabel).getRegex();
  var reflinkSearch = edit("reflink|nolink(?!\\()", "g").replace("reflink", reflink).replace("nolink", nolink).getRegex();
  var inlineNormal = {
    _backpedal: noopTest,
    // only used for GFM url
    anyPunctuation,
    autolink,
    blockSkip,
    br,
    code: inlineCode,
    del: noopTest,
    emStrongLDelim,
    emStrongRDelimAst,
    emStrongRDelimUnd,
    escape,
    link,
    nolink,
    punctuation,
    reflink,
    reflinkSearch,
    tag,
    text: inlineText,
    url: noopTest
  };
  var inlinePedantic = {
    ...inlineNormal,
    link: edit(/^!?\[(label)\]\((.*?)\)/).replace("label", _inlineLabel).getRegex(),
    reflink: edit(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", _inlineLabel).getRegex()
  };
  var inlineGfm = {
    ...inlineNormal,
    emStrongRDelimAst: emStrongRDelimAstGfm,
    emStrongLDelim: emStrongLDelimGfm,
    url: edit(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
    _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
    del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
    text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
  };
  var inlineBreaks = {
    ...inlineGfm,
    br: edit(br).replace("{2,}", "*").getRegex(),
    text: edit(inlineGfm.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
  };
  var block = {
    normal: blockNormal,
    gfm: blockGfm,
    pedantic: blockPedantic
  };
  var inline = {
    normal: inlineNormal,
    gfm: inlineGfm,
    breaks: inlineBreaks,
    pedantic: inlinePedantic
  };
  var escapeReplacements = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };
  var getEscapeReplacement = (ch) => escapeReplacements[ch];
  function escape2(html22, encode) {
    if (encode) {
      if (other.escapeTest.test(html22)) {
        return html22.replace(other.escapeReplace, getEscapeReplacement);
      }
    } else {
      if (other.escapeTestNoEncode.test(html22)) {
        return html22.replace(other.escapeReplaceNoEncode, getEscapeReplacement);
      }
    }
    return html22;
  }
  function cleanUrl(href) {
    try {
      href = encodeURI(href).replace(other.percentDecode, "%");
    } catch {
      return null;
    }
    return href;
  }
  function splitCells(tableRow, count) {
    const row = tableRow.replace(other.findPipe, (match, offset, str) => {
      let escaped = false;
      let curr = offset;
      while (--curr >= 0 && str[curr] === "\\") escaped = !escaped;
      if (escaped) {
        return "|";
      } else {
        return " |";
      }
    }), cells = row.split(other.splitPipe);
    let i = 0;
    if (!cells[0].trim()) {
      cells.shift();
    }
    if (cells.length > 0 && !cells.at(-1)?.trim()) {
      cells.pop();
    }
    if (count) {
      if (cells.length > count) {
        cells.splice(count);
      } else {
        while (cells.length < count) cells.push("");
      }
    }
    for (; i < cells.length; i++) {
      cells[i] = cells[i].trim().replace(other.slashPipe, "|");
    }
    return cells;
  }
  function rtrim(str, c, invert) {
    const l = str.length;
    if (l === 0) {
      return "";
    }
    let suffLen = 0;
    while (suffLen < l) {
      const currChar = str.charAt(l - suffLen - 1);
      if (currChar === c && !invert) {
        suffLen++;
      } else if (currChar !== c && invert) {
        suffLen++;
      } else {
        break;
      }
    }
    return str.slice(0, l - suffLen);
  }
  function findClosingBracket(str, b) {
    if (str.indexOf(b[1]) === -1) {
      return -1;
    }
    let level = 0;
    for (let i = 0; i < str.length; i++) {
      if (str[i] === "\\") {
        i++;
      } else if (str[i] === b[0]) {
        level++;
      } else if (str[i] === b[1]) {
        level--;
        if (level < 0) {
          return i;
        }
      }
    }
    if (level > 0) {
      return -2;
    }
    return -1;
  }
  function outputLink(cap, link2, raw, lexer2, rules3) {
    const href = link2.href;
    const title = link2.title || null;
    const text2 = cap[1].replace(rules3.other.outputLinkReplace, "$1");
    lexer2.state.inLink = true;
    const token = {
      type: cap[0].charAt(0) === "!" ? "image" : "link",
      raw,
      href,
      title,
      text: text2,
      tokens: lexer2.inlineTokens(text2)
    };
    lexer2.state.inLink = false;
    return token;
  }
  function indentCodeCompensation(raw, text2, rules3) {
    const matchIndentToCode = raw.match(rules3.other.indentCodeCompensation);
    if (matchIndentToCode === null) {
      return text2;
    }
    const indentToCode = matchIndentToCode[1];
    return text2.split("\n").map((node) => {
      const matchIndentInNode = node.match(rules3.other.beginningSpace);
      if (matchIndentInNode === null) {
        return node;
      }
      const [indentInNode] = matchIndentInNode;
      if (indentInNode.length >= indentToCode.length) {
        return node.slice(indentToCode.length);
      }
      return node;
    }).join("\n");
  }
  var _Tokenizer = class {
    options;
    rules;
    // set by the lexer
    lexer;
    // set by the lexer
    constructor(options2) {
      this.options = options2 || _defaults;
    }
    space(src) {
      const cap = this.rules.block.newline.exec(src);
      if (cap && cap[0].length > 0) {
        return {
          type: "space",
          raw: cap[0]
        };
      }
    }
    code(src) {
      const cap = this.rules.block.code.exec(src);
      if (cap) {
        const text2 = cap[0].replace(this.rules.other.codeRemoveIndent, "");
        return {
          type: "code",
          raw: cap[0],
          codeBlockStyle: "indented",
          text: !this.options.pedantic ? rtrim(text2, "\n") : text2
        };
      }
    }
    fences(src) {
      const cap = this.rules.block.fences.exec(src);
      if (cap) {
        const raw = cap[0];
        const text2 = indentCodeCompensation(raw, cap[3] || "", this.rules);
        return {
          type: "code",
          raw,
          lang: cap[2] ? cap[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : cap[2],
          text: text2
        };
      }
    }
    heading(src) {
      const cap = this.rules.block.heading.exec(src);
      if (cap) {
        let text2 = cap[2].trim();
        if (this.rules.other.endingHash.test(text2)) {
          const trimmed = rtrim(text2, "#");
          if (this.options.pedantic) {
            text2 = trimmed.trim();
          } else if (!trimmed || this.rules.other.endingSpaceChar.test(trimmed)) {
            text2 = trimmed.trim();
          }
        }
        return {
          type: "heading",
          raw: cap[0],
          depth: cap[1].length,
          text: text2,
          tokens: this.lexer.inline(text2)
        };
      }
    }
    hr(src) {
      const cap = this.rules.block.hr.exec(src);
      if (cap) {
        return {
          type: "hr",
          raw: rtrim(cap[0], "\n")
        };
      }
    }
    blockquote(src) {
      const cap = this.rules.block.blockquote.exec(src);
      if (cap) {
        let lines = rtrim(cap[0], "\n").split("\n");
        let raw = "";
        let text2 = "";
        const tokens = [];
        while (lines.length > 0) {
          let inBlockquote = false;
          const currentLines = [];
          let i;
          for (i = 0; i < lines.length; i++) {
            if (this.rules.other.blockquoteStart.test(lines[i])) {
              currentLines.push(lines[i]);
              inBlockquote = true;
            } else if (!inBlockquote) {
              currentLines.push(lines[i]);
            } else {
              break;
            }
          }
          lines = lines.slice(i);
          const currentRaw = currentLines.join("\n");
          const currentText = currentRaw.replace(this.rules.other.blockquoteSetextReplace, "\n    $1").replace(this.rules.other.blockquoteSetextReplace2, "");
          raw = raw ? `${raw}
${currentRaw}` : currentRaw;
          text2 = text2 ? `${text2}
${currentText}` : currentText;
          const top = this.lexer.state.top;
          this.lexer.state.top = true;
          this.lexer.blockTokens(currentText, tokens, true);
          this.lexer.state.top = top;
          if (lines.length === 0) {
            break;
          }
          const lastToken = tokens.at(-1);
          if (lastToken?.type === "code") {
            break;
          } else if (lastToken?.type === "blockquote") {
            const oldToken = lastToken;
            const newText = oldToken.raw + "\n" + lines.join("\n");
            const newToken = this.blockquote(newText);
            tokens[tokens.length - 1] = newToken;
            raw = raw.substring(0, raw.length - oldToken.raw.length) + newToken.raw;
            text2 = text2.substring(0, text2.length - oldToken.text.length) + newToken.text;
            break;
          } else if (lastToken?.type === "list") {
            const oldToken = lastToken;
            const newText = oldToken.raw + "\n" + lines.join("\n");
            const newToken = this.list(newText);
            tokens[tokens.length - 1] = newToken;
            raw = raw.substring(0, raw.length - lastToken.raw.length) + newToken.raw;
            text2 = text2.substring(0, text2.length - oldToken.raw.length) + newToken.raw;
            lines = newText.substring(tokens.at(-1).raw.length).split("\n");
            continue;
          }
        }
        return {
          type: "blockquote",
          raw,
          tokens,
          text: text2
        };
      }
    }
    list(src) {
      let cap = this.rules.block.list.exec(src);
      if (cap) {
        let bull = cap[1].trim();
        const isordered = bull.length > 1;
        const list2 = {
          type: "list",
          raw: "",
          ordered: isordered,
          start: isordered ? +bull.slice(0, -1) : "",
          loose: false,
          items: []
        };
        bull = isordered ? `\\d{1,9}\\${bull.slice(-1)}` : `\\${bull}`;
        if (this.options.pedantic) {
          bull = isordered ? bull : "[*+-]";
        }
        const itemRegex = this.rules.other.listItemRegex(bull);
        let endsWithBlankLine = false;
        while (src) {
          let endEarly = false;
          let raw = "";
          let itemContents = "";
          if (!(cap = itemRegex.exec(src))) {
            break;
          }
          if (this.rules.block.hr.test(src)) {
            break;
          }
          raw = cap[0];
          src = src.substring(raw.length);
          let line = cap[2].split("\n", 1)[0].replace(this.rules.other.listReplaceTabs, (t) => " ".repeat(3 * t.length));
          let nextLine = src.split("\n", 1)[0];
          let blankLine = !line.trim();
          let indent = 0;
          if (this.options.pedantic) {
            indent = 2;
            itemContents = line.trimStart();
          } else if (blankLine) {
            indent = cap[1].length + 1;
          } else {
            indent = cap[2].search(this.rules.other.nonSpaceChar);
            indent = indent > 4 ? 1 : indent;
            itemContents = line.slice(indent);
            indent += cap[1].length;
          }
          if (blankLine && this.rules.other.blankLine.test(nextLine)) {
            raw += nextLine + "\n";
            src = src.substring(nextLine.length + 1);
            endEarly = true;
          }
          if (!endEarly) {
            const nextBulletRegex = this.rules.other.nextBulletRegex(indent);
            const hrRegex = this.rules.other.hrRegex(indent);
            const fencesBeginRegex = this.rules.other.fencesBeginRegex(indent);
            const headingBeginRegex = this.rules.other.headingBeginRegex(indent);
            const htmlBeginRegex = this.rules.other.htmlBeginRegex(indent);
            while (src) {
              const rawLine = src.split("\n", 1)[0];
              let nextLineWithoutTabs;
              nextLine = rawLine;
              if (this.options.pedantic) {
                nextLine = nextLine.replace(this.rules.other.listReplaceNesting, "  ");
                nextLineWithoutTabs = nextLine;
              } else {
                nextLineWithoutTabs = nextLine.replace(this.rules.other.tabCharGlobal, "    ");
              }
              if (fencesBeginRegex.test(nextLine)) {
                break;
              }
              if (headingBeginRegex.test(nextLine)) {
                break;
              }
              if (htmlBeginRegex.test(nextLine)) {
                break;
              }
              if (nextBulletRegex.test(nextLine)) {
                break;
              }
              if (hrRegex.test(nextLine)) {
                break;
              }
              if (nextLineWithoutTabs.search(this.rules.other.nonSpaceChar) >= indent || !nextLine.trim()) {
                itemContents += "\n" + nextLineWithoutTabs.slice(indent);
              } else {
                if (blankLine) {
                  break;
                }
                if (line.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4) {
                  break;
                }
                if (fencesBeginRegex.test(line)) {
                  break;
                }
                if (headingBeginRegex.test(line)) {
                  break;
                }
                if (hrRegex.test(line)) {
                  break;
                }
                itemContents += "\n" + nextLine;
              }
              if (!blankLine && !nextLine.trim()) {
                blankLine = true;
              }
              raw += rawLine + "\n";
              src = src.substring(rawLine.length + 1);
              line = nextLineWithoutTabs.slice(indent);
            }
          }
          if (!list2.loose) {
            if (endsWithBlankLine) {
              list2.loose = true;
            } else if (this.rules.other.doubleBlankLine.test(raw)) {
              endsWithBlankLine = true;
            }
          }
          let istask = null;
          let ischecked;
          if (this.options.gfm) {
            istask = this.rules.other.listIsTask.exec(itemContents);
            if (istask) {
              ischecked = istask[0] !== "[ ] ";
              itemContents = itemContents.replace(this.rules.other.listReplaceTask, "");
            }
          }
          list2.items.push({
            type: "list_item",
            raw,
            task: !!istask,
            checked: ischecked,
            loose: false,
            text: itemContents,
            tokens: []
          });
          list2.raw += raw;
        }
        const lastItem = list2.items.at(-1);
        if (lastItem) {
          lastItem.raw = lastItem.raw.trimEnd();
          lastItem.text = lastItem.text.trimEnd();
        } else {
          return;
        }
        list2.raw = list2.raw.trimEnd();
        for (let i = 0; i < list2.items.length; i++) {
          this.lexer.state.top = false;
          list2.items[i].tokens = this.lexer.blockTokens(list2.items[i].text, []);
          if (!list2.loose) {
            const spacers = list2.items[i].tokens.filter((t) => t.type === "space");
            const hasMultipleLineBreaks = spacers.length > 0 && spacers.some((t) => this.rules.other.anyLine.test(t.raw));
            list2.loose = hasMultipleLineBreaks;
          }
        }
        if (list2.loose) {
          for (let i = 0; i < list2.items.length; i++) {
            list2.items[i].loose = true;
          }
        }
        return list2;
      }
    }
    html(src) {
      const cap = this.rules.block.html.exec(src);
      if (cap) {
        const token = {
          type: "html",
          block: true,
          raw: cap[0],
          pre: cap[1] === "pre" || cap[1] === "script" || cap[1] === "style",
          text: cap[0]
        };
        return token;
      }
    }
    def(src) {
      const cap = this.rules.block.def.exec(src);
      if (cap) {
        const tag2 = cap[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " ");
        const href = cap[2] ? cap[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "";
        const title = cap[3] ? cap[3].substring(1, cap[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : cap[3];
        return {
          type: "def",
          tag: tag2,
          raw: cap[0],
          href,
          title
        };
      }
    }
    table(src) {
      const cap = this.rules.block.table.exec(src);
      if (!cap) {
        return;
      }
      if (!this.rules.other.tableDelimiter.test(cap[2])) {
        return;
      }
      const headers = splitCells(cap[1]);
      const aligns = cap[2].replace(this.rules.other.tableAlignChars, "").split("|");
      const rows = cap[3]?.trim() ? cap[3].replace(this.rules.other.tableRowBlankLine, "").split("\n") : [];
      const item = {
        type: "table",
        raw: cap[0],
        header: [],
        align: [],
        rows: []
      };
      if (headers.length !== aligns.length) {
        return;
      }
      for (const align of aligns) {
        if (this.rules.other.tableAlignRight.test(align)) {
          item.align.push("right");
        } else if (this.rules.other.tableAlignCenter.test(align)) {
          item.align.push("center");
        } else if (this.rules.other.tableAlignLeft.test(align)) {
          item.align.push("left");
        } else {
          item.align.push(null);
        }
      }
      for (let i = 0; i < headers.length; i++) {
        item.header.push({
          text: headers[i],
          tokens: this.lexer.inline(headers[i]),
          header: true,
          align: item.align[i]
        });
      }
      for (const row of rows) {
        item.rows.push(splitCells(row, item.header.length).map((cell2, i) => {
          return {
            text: cell2,
            tokens: this.lexer.inline(cell2),
            header: false,
            align: item.align[i]
          };
        }));
      }
      return item;
    }
    lheading(src) {
      const cap = this.rules.block.lheading.exec(src);
      if (cap) {
        return {
          type: "heading",
          raw: cap[0],
          depth: cap[2].charAt(0) === "=" ? 1 : 2,
          text: cap[1],
          tokens: this.lexer.inline(cap[1])
        };
      }
    }
    paragraph(src) {
      const cap = this.rules.block.paragraph.exec(src);
      if (cap) {
        const text2 = cap[1].charAt(cap[1].length - 1) === "\n" ? cap[1].slice(0, -1) : cap[1];
        return {
          type: "paragraph",
          raw: cap[0],
          text: text2,
          tokens: this.lexer.inline(text2)
        };
      }
    }
    text(src) {
      const cap = this.rules.block.text.exec(src);
      if (cap) {
        return {
          type: "text",
          raw: cap[0],
          text: cap[0],
          tokens: this.lexer.inline(cap[0])
        };
      }
    }
    escape(src) {
      const cap = this.rules.inline.escape.exec(src);
      if (cap) {
        return {
          type: "escape",
          raw: cap[0],
          text: cap[1]
        };
      }
    }
    tag(src) {
      const cap = this.rules.inline.tag.exec(src);
      if (cap) {
        if (!this.lexer.state.inLink && this.rules.other.startATag.test(cap[0])) {
          this.lexer.state.inLink = true;
        } else if (this.lexer.state.inLink && this.rules.other.endATag.test(cap[0])) {
          this.lexer.state.inLink = false;
        }
        if (!this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(cap[0])) {
          this.lexer.state.inRawBlock = true;
        } else if (this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(cap[0])) {
          this.lexer.state.inRawBlock = false;
        }
        return {
          type: "html",
          raw: cap[0],
          inLink: this.lexer.state.inLink,
          inRawBlock: this.lexer.state.inRawBlock,
          block: false,
          text: cap[0]
        };
      }
    }
    link(src) {
      const cap = this.rules.inline.link.exec(src);
      if (cap) {
        const trimmedUrl = cap[2].trim();
        if (!this.options.pedantic && this.rules.other.startAngleBracket.test(trimmedUrl)) {
          if (!this.rules.other.endAngleBracket.test(trimmedUrl)) {
            return;
          }
          const rtrimSlash = rtrim(trimmedUrl.slice(0, -1), "\\");
          if ((trimmedUrl.length - rtrimSlash.length) % 2 === 0) {
            return;
          }
        } else {
          const lastParenIndex = findClosingBracket(cap[2], "()");
          if (lastParenIndex === -2) {
            return;
          }
          if (lastParenIndex > -1) {
            const start = cap[0].indexOf("!") === 0 ? 5 : 4;
            const linkLen = start + cap[1].length + lastParenIndex;
            cap[2] = cap[2].substring(0, lastParenIndex);
            cap[0] = cap[0].substring(0, linkLen).trim();
            cap[3] = "";
          }
        }
        let href = cap[2];
        let title = "";
        if (this.options.pedantic) {
          const link2 = this.rules.other.pedanticHrefTitle.exec(href);
          if (link2) {
            href = link2[1];
            title = link2[3];
          }
        } else {
          title = cap[3] ? cap[3].slice(1, -1) : "";
        }
        href = href.trim();
        if (this.rules.other.startAngleBracket.test(href)) {
          if (this.options.pedantic && !this.rules.other.endAngleBracket.test(trimmedUrl)) {
            href = href.slice(1);
          } else {
            href = href.slice(1, -1);
          }
        }
        return outputLink(cap, {
          href: href ? href.replace(this.rules.inline.anyPunctuation, "$1") : href,
          title: title ? title.replace(this.rules.inline.anyPunctuation, "$1") : title
        }, cap[0], this.lexer, this.rules);
      }
    }
    reflink(src, links) {
      let cap;
      if ((cap = this.rules.inline.reflink.exec(src)) || (cap = this.rules.inline.nolink.exec(src))) {
        const linkString = (cap[2] || cap[1]).replace(this.rules.other.multipleSpaceGlobal, " ");
        const link2 = links[linkString.toLowerCase()];
        if (!link2) {
          const text2 = cap[0].charAt(0);
          return {
            type: "text",
            raw: text2,
            text: text2
          };
        }
        return outputLink(cap, link2, cap[0], this.lexer, this.rules);
      }
    }
    emStrong(src, maskedSrc, prevChar = "") {
      let match = this.rules.inline.emStrongLDelim.exec(src);
      if (!match) return;
      if (match[3] && prevChar.match(this.rules.other.unicodeAlphaNumeric)) return;
      const nextChar = match[1] || match[2] || "";
      if (!nextChar || !prevChar || this.rules.inline.punctuation.exec(prevChar)) {
        const lLength = [...match[0]].length - 1;
        let rDelim, rLength, delimTotal = lLength, midDelimTotal = 0;
        const endReg = match[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
        endReg.lastIndex = 0;
        maskedSrc = maskedSrc.slice(-1 * src.length + lLength);
        while ((match = endReg.exec(maskedSrc)) != null) {
          rDelim = match[1] || match[2] || match[3] || match[4] || match[5] || match[6];
          if (!rDelim) continue;
          rLength = [...rDelim].length;
          if (match[3] || match[4]) {
            delimTotal += rLength;
            continue;
          } else if (match[5] || match[6]) {
            if (lLength % 3 && !((lLength + rLength) % 3)) {
              midDelimTotal += rLength;
              continue;
            }
          }
          delimTotal -= rLength;
          if (delimTotal > 0) continue;
          rLength = Math.min(rLength, rLength + delimTotal + midDelimTotal);
          const lastCharLength = [...match[0]][0].length;
          const raw = src.slice(0, lLength + match.index + lastCharLength + rLength);
          if (Math.min(lLength, rLength) % 2) {
            const text22 = raw.slice(1, -1);
            return {
              type: "em",
              raw,
              text: text22,
              tokens: this.lexer.inlineTokens(text22)
            };
          }
          const text2 = raw.slice(2, -2);
          return {
            type: "strong",
            raw,
            text: text2,
            tokens: this.lexer.inlineTokens(text2)
          };
        }
      }
    }
    codespan(src) {
      const cap = this.rules.inline.code.exec(src);
      if (cap) {
        let text2 = cap[2].replace(this.rules.other.newLineCharGlobal, " ");
        const hasNonSpaceChars = this.rules.other.nonSpaceChar.test(text2);
        const hasSpaceCharsOnBothEnds = this.rules.other.startingSpaceChar.test(text2) && this.rules.other.endingSpaceChar.test(text2);
        if (hasNonSpaceChars && hasSpaceCharsOnBothEnds) {
          text2 = text2.substring(1, text2.length - 1);
        }
        return {
          type: "codespan",
          raw: cap[0],
          text: text2
        };
      }
    }
    br(src) {
      const cap = this.rules.inline.br.exec(src);
      if (cap) {
        return {
          type: "br",
          raw: cap[0]
        };
      }
    }
    del(src) {
      const cap = this.rules.inline.del.exec(src);
      if (cap) {
        return {
          type: "del",
          raw: cap[0],
          text: cap[2],
          tokens: this.lexer.inlineTokens(cap[2])
        };
      }
    }
    autolink(src) {
      const cap = this.rules.inline.autolink.exec(src);
      if (cap) {
        let text2, href;
        if (cap[2] === "@") {
          text2 = cap[1];
          href = "mailto:" + text2;
        } else {
          text2 = cap[1];
          href = text2;
        }
        return {
          type: "link",
          raw: cap[0],
          text: text2,
          href,
          tokens: [
            {
              type: "text",
              raw: text2,
              text: text2
            }
          ]
        };
      }
    }
    url(src) {
      let cap;
      if (cap = this.rules.inline.url.exec(src)) {
        let text2, href;
        if (cap[2] === "@") {
          text2 = cap[0];
          href = "mailto:" + text2;
        } else {
          let prevCapZero;
          do {
            prevCapZero = cap[0];
            cap[0] = this.rules.inline._backpedal.exec(cap[0])?.[0] ?? "";
          } while (prevCapZero !== cap[0]);
          text2 = cap[0];
          if (cap[1] === "www.") {
            href = "http://" + cap[0];
          } else {
            href = cap[0];
          }
        }
        return {
          type: "link",
          raw: cap[0],
          text: text2,
          href,
          tokens: [
            {
              type: "text",
              raw: text2,
              text: text2
            }
          ]
        };
      }
    }
    inlineText(src) {
      const cap = this.rules.inline.text.exec(src);
      if (cap) {
        const escaped = this.lexer.state.inRawBlock;
        return {
          type: "text",
          raw: cap[0],
          text: cap[0],
          escaped
        };
      }
    }
  };
  var _Lexer = class __Lexer {
    tokens;
    options;
    state;
    tokenizer;
    inlineQueue;
    constructor(options2) {
      this.tokens = [];
      this.tokens.links = /* @__PURE__ */ Object.create(null);
      this.options = options2 || _defaults;
      this.options.tokenizer = this.options.tokenizer || new _Tokenizer();
      this.tokenizer = this.options.tokenizer;
      this.tokenizer.options = this.options;
      this.tokenizer.lexer = this;
      this.inlineQueue = [];
      this.state = {
        inLink: false,
        inRawBlock: false,
        top: true
      };
      const rules3 = {
        other,
        block: block.normal,
        inline: inline.normal
      };
      if (this.options.pedantic) {
        rules3.block = block.pedantic;
        rules3.inline = inline.pedantic;
      } else if (this.options.gfm) {
        rules3.block = block.gfm;
        if (this.options.breaks) {
          rules3.inline = inline.breaks;
        } else {
          rules3.inline = inline.gfm;
        }
      }
      this.tokenizer.rules = rules3;
    }
    /**
     * Expose Rules
     */
    static get rules() {
      return {
        block,
        inline
      };
    }
    /**
     * Static Lex Method
     */
    static lex(src, options2) {
      const lexer2 = new __Lexer(options2);
      return lexer2.lex(src);
    }
    /**
     * Static Lex Inline Method
     */
    static lexInline(src, options2) {
      const lexer2 = new __Lexer(options2);
      return lexer2.inlineTokens(src);
    }
    /**
     * Preprocessing
     */
    lex(src) {
      src = src.replace(other.carriageReturn, "\n");
      this.blockTokens(src, this.tokens);
      for (let i = 0; i < this.inlineQueue.length; i++) {
        const next2 = this.inlineQueue[i];
        this.inlineTokens(next2.src, next2.tokens);
      }
      this.inlineQueue = [];
      return this.tokens;
    }
    blockTokens(src, tokens = [], lastParagraphClipped = false) {
      if (this.options.pedantic) {
        src = src.replace(other.tabCharGlobal, "    ").replace(other.spaceLine, "");
      }
      while (src) {
        let token;
        if (this.options.extensions?.block?.some((extTokenizer) => {
          if (token = extTokenizer.call({ lexer: this }, src, tokens)) {
            src = src.substring(token.raw.length);
            tokens.push(token);
            return true;
          }
          return false;
        })) {
          continue;
        }
        if (token = this.tokenizer.space(src)) {
          src = src.substring(token.raw.length);
          const lastToken = tokens.at(-1);
          if (token.raw.length === 1 && lastToken !== void 0) {
            lastToken.raw += "\n";
          } else {
            tokens.push(token);
          }
          continue;
        }
        if (token = this.tokenizer.code(src)) {
          src = src.substring(token.raw.length);
          const lastToken = tokens.at(-1);
          if (lastToken?.type === "paragraph" || lastToken?.type === "text") {
            lastToken.raw += "\n" + token.raw;
            lastToken.text += "\n" + token.text;
            this.inlineQueue.at(-1).src = lastToken.text;
          } else {
            tokens.push(token);
          }
          continue;
        }
        if (token = this.tokenizer.fences(src)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        if (token = this.tokenizer.heading(src)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        if (token = this.tokenizer.hr(src)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        if (token = this.tokenizer.blockquote(src)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        if (token = this.tokenizer.list(src)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        if (token = this.tokenizer.html(src)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        if (token = this.tokenizer.def(src)) {
          src = src.substring(token.raw.length);
          const lastToken = tokens.at(-1);
          if (lastToken?.type === "paragraph" || lastToken?.type === "text") {
            lastToken.raw += "\n" + token.raw;
            lastToken.text += "\n" + token.raw;
            this.inlineQueue.at(-1).src = lastToken.text;
          } else if (!this.tokens.links[token.tag]) {
            this.tokens.links[token.tag] = {
              href: token.href,
              title: token.title
            };
          }
          continue;
        }
        if (token = this.tokenizer.table(src)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        if (token = this.tokenizer.lheading(src)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        let cutSrc = src;
        if (this.options.extensions?.startBlock) {
          let startIndex = Infinity;
          const tempSrc = src.slice(1);
          let tempStart;
          this.options.extensions.startBlock.forEach((getStartIndex) => {
            tempStart = getStartIndex.call({ lexer: this }, tempSrc);
            if (typeof tempStart === "number" && tempStart >= 0) {
              startIndex = Math.min(startIndex, tempStart);
            }
          });
          if (startIndex < Infinity && startIndex >= 0) {
            cutSrc = src.substring(0, startIndex + 1);
          }
        }
        if (this.state.top && (token = this.tokenizer.paragraph(cutSrc))) {
          const lastToken = tokens.at(-1);
          if (lastParagraphClipped && lastToken?.type === "paragraph") {
            lastToken.raw += "\n" + token.raw;
            lastToken.text += "\n" + token.text;
            this.inlineQueue.pop();
            this.inlineQueue.at(-1).src = lastToken.text;
          } else {
            tokens.push(token);
          }
          lastParagraphClipped = cutSrc.length !== src.length;
          src = src.substring(token.raw.length);
          continue;
        }
        if (token = this.tokenizer.text(src)) {
          src = src.substring(token.raw.length);
          const lastToken = tokens.at(-1);
          if (lastToken?.type === "text") {
            lastToken.raw += "\n" + token.raw;
            lastToken.text += "\n" + token.text;
            this.inlineQueue.pop();
            this.inlineQueue.at(-1).src = lastToken.text;
          } else {
            tokens.push(token);
          }
          continue;
        }
        if (src) {
          const errMsg = "Infinite loop on byte: " + src.charCodeAt(0);
          if (this.options.silent) {
            console.error(errMsg);
            break;
          } else {
            throw new Error(errMsg);
          }
        }
      }
      this.state.top = true;
      return tokens;
    }
    inline(src, tokens = []) {
      this.inlineQueue.push({ src, tokens });
      return tokens;
    }
    /**
     * Lexing/Compiling
     */
    inlineTokens(src, tokens = []) {
      let maskedSrc = src;
      let match = null;
      if (this.tokens.links) {
        const links = Object.keys(this.tokens.links);
        if (links.length > 0) {
          while ((match = this.tokenizer.rules.inline.reflinkSearch.exec(maskedSrc)) != null) {
            if (links.includes(match[0].slice(match[0].lastIndexOf("[") + 1, -1))) {
              maskedSrc = maskedSrc.slice(0, match.index) + "[" + "a".repeat(match[0].length - 2) + "]" + maskedSrc.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex);
            }
          }
        }
      }
      while ((match = this.tokenizer.rules.inline.anyPunctuation.exec(maskedSrc)) != null) {
        maskedSrc = maskedSrc.slice(0, match.index) + "++" + maskedSrc.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
      }
      while ((match = this.tokenizer.rules.inline.blockSkip.exec(maskedSrc)) != null) {
        maskedSrc = maskedSrc.slice(0, match.index) + "[" + "a".repeat(match[0].length - 2) + "]" + maskedSrc.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
      }
      let keepPrevChar = false;
      let prevChar = "";
      while (src) {
        if (!keepPrevChar) {
          prevChar = "";
        }
        keepPrevChar = false;
        let token;
        if (this.options.extensions?.inline?.some((extTokenizer) => {
          if (token = extTokenizer.call({ lexer: this }, src, tokens)) {
            src = src.substring(token.raw.length);
            tokens.push(token);
            return true;
          }
          return false;
        })) {
          continue;
        }
        if (token = this.tokenizer.escape(src)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        if (token = this.tokenizer.tag(src)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        if (token = this.tokenizer.link(src)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        if (token = this.tokenizer.reflink(src, this.tokens.links)) {
          src = src.substring(token.raw.length);
          const lastToken = tokens.at(-1);
          if (token.type === "text" && lastToken?.type === "text") {
            lastToken.raw += token.raw;
            lastToken.text += token.text;
          } else {
            tokens.push(token);
          }
          continue;
        }
        if (token = this.tokenizer.emStrong(src, maskedSrc, prevChar)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        if (token = this.tokenizer.codespan(src)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        if (token = this.tokenizer.br(src)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        if (token = this.tokenizer.del(src)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        if (token = this.tokenizer.autolink(src)) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        if (!this.state.inLink && (token = this.tokenizer.url(src))) {
          src = src.substring(token.raw.length);
          tokens.push(token);
          continue;
        }
        let cutSrc = src;
        if (this.options.extensions?.startInline) {
          let startIndex = Infinity;
          const tempSrc = src.slice(1);
          let tempStart;
          this.options.extensions.startInline.forEach((getStartIndex) => {
            tempStart = getStartIndex.call({ lexer: this }, tempSrc);
            if (typeof tempStart === "number" && tempStart >= 0) {
              startIndex = Math.min(startIndex, tempStart);
            }
          });
          if (startIndex < Infinity && startIndex >= 0) {
            cutSrc = src.substring(0, startIndex + 1);
          }
        }
        if (token = this.tokenizer.inlineText(cutSrc)) {
          src = src.substring(token.raw.length);
          if (token.raw.slice(-1) !== "_") {
            prevChar = token.raw.slice(-1);
          }
          keepPrevChar = true;
          const lastToken = tokens.at(-1);
          if (lastToken?.type === "text") {
            lastToken.raw += token.raw;
            lastToken.text += token.text;
          } else {
            tokens.push(token);
          }
          continue;
        }
        if (src) {
          const errMsg = "Infinite loop on byte: " + src.charCodeAt(0);
          if (this.options.silent) {
            console.error(errMsg);
            break;
          } else {
            throw new Error(errMsg);
          }
        }
      }
      return tokens;
    }
  };
  var _Renderer = class {
    options;
    parser;
    // set by the parser
    constructor(options2) {
      this.options = options2 || _defaults;
    }
    space(token) {
      return "";
    }
    code({ text: text2, lang, escaped }) {
      const langString = (lang || "").match(other.notSpaceStart)?.[0];
      const code = text2.replace(other.endingNewline, "") + "\n";
      if (!langString) {
        return "<pre><code>" + (escaped ? code : escape2(code, true)) + "</code></pre>\n";
      }
      return '<pre><code class="language-' + escape2(langString) + '">' + (escaped ? code : escape2(code, true)) + "</code></pre>\n";
    }
    blockquote({ tokens }) {
      const body = this.parser.parse(tokens);
      return `<blockquote>
${body}</blockquote>
`;
    }
    html({ text: text2 }) {
      return text2;
    }
    heading({ tokens, depth }) {
      return `<h${depth}>${this.parser.parseInline(tokens)}</h${depth}>
`;
    }
    hr(token) {
      return "<hr>\n";
    }
    list(token) {
      const ordered = token.ordered;
      const start = token.start;
      let body = "";
      for (let j = 0; j < token.items.length; j++) {
        const item = token.items[j];
        body += this.listitem(item);
      }
      const type = ordered ? "ol" : "ul";
      const startAttr = ordered && start !== 1 ? ' start="' + start + '"' : "";
      return "<" + type + startAttr + ">\n" + body + "</" + type + ">\n";
    }
    listitem(item) {
      let itemBody = "";
      if (item.task) {
        const checkbox = this.checkbox({ checked: !!item.checked });
        if (item.loose) {
          if (item.tokens[0]?.type === "paragraph") {
            item.tokens[0].text = checkbox + " " + item.tokens[0].text;
            if (item.tokens[0].tokens && item.tokens[0].tokens.length > 0 && item.tokens[0].tokens[0].type === "text") {
              item.tokens[0].tokens[0].text = checkbox + " " + escape2(item.tokens[0].tokens[0].text);
              item.tokens[0].tokens[0].escaped = true;
            }
          } else {
            item.tokens.unshift({
              type: "text",
              raw: checkbox + " ",
              text: checkbox + " ",
              escaped: true
            });
          }
        } else {
          itemBody += checkbox + " ";
        }
      }
      itemBody += this.parser.parse(item.tokens, !!item.loose);
      return `<li>${itemBody}</li>
`;
    }
    checkbox({ checked }) {
      return "<input " + (checked ? 'checked="" ' : "") + 'disabled="" type="checkbox">';
    }
    paragraph({ tokens }) {
      return `<p>${this.parser.parseInline(tokens)}</p>
`;
    }
    table(token) {
      let header = "";
      let cell2 = "";
      for (let j = 0; j < token.header.length; j++) {
        cell2 += this.tablecell(token.header[j]);
      }
      header += this.tablerow({ text: cell2 });
      let body = "";
      for (let j = 0; j < token.rows.length; j++) {
        const row = token.rows[j];
        cell2 = "";
        for (let k = 0; k < row.length; k++) {
          cell2 += this.tablecell(row[k]);
        }
        body += this.tablerow({ text: cell2 });
      }
      if (body) body = `<tbody>${body}</tbody>`;
      return "<table>\n<thead>\n" + header + "</thead>\n" + body + "</table>\n";
    }
    tablerow({ text: text2 }) {
      return `<tr>
${text2}</tr>
`;
    }
    tablecell(token) {
      const content = this.parser.parseInline(token.tokens);
      const type = token.header ? "th" : "td";
      const tag2 = token.align ? `<${type} align="${token.align}">` : `<${type}>`;
      return tag2 + content + `</${type}>
`;
    }
    /**
     * span level renderer
     */
    strong({ tokens }) {
      return `<strong>${this.parser.parseInline(tokens)}</strong>`;
    }
    em({ tokens }) {
      return `<em>${this.parser.parseInline(tokens)}</em>`;
    }
    codespan({ text: text2 }) {
      return `<code>${escape2(text2, true)}</code>`;
    }
    br(token) {
      return "<br>";
    }
    del({ tokens }) {
      return `<del>${this.parser.parseInline(tokens)}</del>`;
    }
    link({ href, title, tokens }) {
      const text2 = this.parser.parseInline(tokens);
      const cleanHref = cleanUrl(href);
      if (cleanHref === null) {
        return text2;
      }
      href = cleanHref;
      let out = '<a href="' + href + '"';
      if (title) {
        out += ' title="' + escape2(title) + '"';
      }
      out += ">" + text2 + "</a>";
      return out;
    }
    image({ href, title, text: text2, tokens }) {
      if (tokens) {
        text2 = this.parser.parseInline(tokens, this.parser.textRenderer);
      }
      const cleanHref = cleanUrl(href);
      if (cleanHref === null) {
        return escape2(text2);
      }
      href = cleanHref;
      let out = `<img src="${href}" alt="${text2}"`;
      if (title) {
        out += ` title="${escape2(title)}"`;
      }
      out += ">";
      return out;
    }
    text(token) {
      return "tokens" in token && token.tokens ? this.parser.parseInline(token.tokens) : "escaped" in token && token.escaped ? token.text : escape2(token.text);
    }
  };
  var _TextRenderer = class {
    // no need for block level renderers
    strong({ text: text2 }) {
      return text2;
    }
    em({ text: text2 }) {
      return text2;
    }
    codespan({ text: text2 }) {
      return text2;
    }
    del({ text: text2 }) {
      return text2;
    }
    html({ text: text2 }) {
      return text2;
    }
    text({ text: text2 }) {
      return text2;
    }
    link({ text: text2 }) {
      return "" + text2;
    }
    image({ text: text2 }) {
      return "" + text2;
    }
    br() {
      return "";
    }
  };
  var _Parser = class __Parser {
    options;
    renderer;
    textRenderer;
    constructor(options2) {
      this.options = options2 || _defaults;
      this.options.renderer = this.options.renderer || new _Renderer();
      this.renderer = this.options.renderer;
      this.renderer.options = this.options;
      this.renderer.parser = this;
      this.textRenderer = new _TextRenderer();
    }
    /**
     * Static Parse Method
     */
    static parse(tokens, options2) {
      const parser2 = new __Parser(options2);
      return parser2.parse(tokens);
    }
    /**
     * Static Parse Inline Method
     */
    static parseInline(tokens, options2) {
      const parser2 = new __Parser(options2);
      return parser2.parseInline(tokens);
    }
    /**
     * Parse Loop
     */
    parse(tokens, top = true) {
      let out = "";
      for (let i = 0; i < tokens.length; i++) {
        const anyToken = tokens[i];
        if (this.options.extensions?.renderers?.[anyToken.type]) {
          const genericToken = anyToken;
          const ret = this.options.extensions.renderers[genericToken.type].call({ parser: this }, genericToken);
          if (ret !== false || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(genericToken.type)) {
            out += ret || "";
            continue;
          }
        }
        const token = anyToken;
        switch (token.type) {
          case "space": {
            out += this.renderer.space(token);
            continue;
          }
          case "hr": {
            out += this.renderer.hr(token);
            continue;
          }
          case "heading": {
            out += this.renderer.heading(token);
            continue;
          }
          case "code": {
            out += this.renderer.code(token);
            continue;
          }
          case "table": {
            out += this.renderer.table(token);
            continue;
          }
          case "blockquote": {
            out += this.renderer.blockquote(token);
            continue;
          }
          case "list": {
            out += this.renderer.list(token);
            continue;
          }
          case "html": {
            out += this.renderer.html(token);
            continue;
          }
          case "paragraph": {
            out += this.renderer.paragraph(token);
            continue;
          }
          case "text": {
            let textToken = token;
            let body = this.renderer.text(textToken);
            while (i + 1 < tokens.length && tokens[i + 1].type === "text") {
              textToken = tokens[++i];
              body += "\n" + this.renderer.text(textToken);
            }
            if (top) {
              out += this.renderer.paragraph({
                type: "paragraph",
                raw: body,
                text: body,
                tokens: [{ type: "text", raw: body, text: body, escaped: true }]
              });
            } else {
              out += body;
            }
            continue;
          }
          default: {
            const errMsg = 'Token with "' + token.type + '" type was not found.';
            if (this.options.silent) {
              console.error(errMsg);
              return "";
            } else {
              throw new Error(errMsg);
            }
          }
        }
      }
      return out;
    }
    /**
     * Parse Inline Tokens
     */
    parseInline(tokens, renderer = this.renderer) {
      let out = "";
      for (let i = 0; i < tokens.length; i++) {
        const anyToken = tokens[i];
        if (this.options.extensions?.renderers?.[anyToken.type]) {
          const ret = this.options.extensions.renderers[anyToken.type].call({ parser: this }, anyToken);
          if (ret !== false || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(anyToken.type)) {
            out += ret || "";
            continue;
          }
        }
        const token = anyToken;
        switch (token.type) {
          case "escape": {
            out += renderer.text(token);
            break;
          }
          case "html": {
            out += renderer.html(token);
            break;
          }
          case "link": {
            out += renderer.link(token);
            break;
          }
          case "image": {
            out += renderer.image(token);
            break;
          }
          case "strong": {
            out += renderer.strong(token);
            break;
          }
          case "em": {
            out += renderer.em(token);
            break;
          }
          case "codespan": {
            out += renderer.codespan(token);
            break;
          }
          case "br": {
            out += renderer.br(token);
            break;
          }
          case "del": {
            out += renderer.del(token);
            break;
          }
          case "text": {
            out += renderer.text(token);
            break;
          }
          default: {
            const errMsg = 'Token with "' + token.type + '" type was not found.';
            if (this.options.silent) {
              console.error(errMsg);
              return "";
            } else {
              throw new Error(errMsg);
            }
          }
        }
      }
      return out;
    }
  };
  var _Hooks = class {
    options;
    block;
    constructor(options2) {
      this.options = options2 || _defaults;
    }
    static passThroughHooks = /* @__PURE__ */ new Set([
      "preprocess",
      "postprocess",
      "processAllTokens"
    ]);
    /**
     * Process markdown before marked
     */
    preprocess(markdown) {
      return markdown;
    }
    /**
     * Process HTML after marked is finished
     */
    postprocess(html22) {
      return html22;
    }
    /**
     * Process all tokens before walk tokens
     */
    processAllTokens(tokens) {
      return tokens;
    }
    /**
     * Provide function to tokenize markdown
     */
    provideLexer() {
      return this.block ? _Lexer.lex : _Lexer.lexInline;
    }
    /**
     * Provide function to parse tokens
     */
    provideParser() {
      return this.block ? _Parser.parse : _Parser.parseInline;
    }
  };
  var Marked = class {
    defaults = _getDefaults();
    options = this.setOptions;
    parse = this.parseMarkdown(true);
    parseInline = this.parseMarkdown(false);
    Parser = _Parser;
    Renderer = _Renderer;
    TextRenderer = _TextRenderer;
    Lexer = _Lexer;
    Tokenizer = _Tokenizer;
    Hooks = _Hooks;
    constructor(...args) {
      this.use(...args);
    }
    /**
     * Run callback for every token
     */
    walkTokens(tokens, callback) {
      let values = [];
      for (const token of tokens) {
        values = values.concat(callback.call(this, token));
        switch (token.type) {
          case "table": {
            const tableToken = token;
            for (const cell2 of tableToken.header) {
              values = values.concat(this.walkTokens(cell2.tokens, callback));
            }
            for (const row of tableToken.rows) {
              for (const cell2 of row) {
                values = values.concat(this.walkTokens(cell2.tokens, callback));
              }
            }
            break;
          }
          case "list": {
            const listToken = token;
            values = values.concat(this.walkTokens(listToken.items, callback));
            break;
          }
          default: {
            const genericToken = token;
            if (this.defaults.extensions?.childTokens?.[genericToken.type]) {
              this.defaults.extensions.childTokens[genericToken.type].forEach((childTokens) => {
                const tokens2 = genericToken[childTokens].flat(Infinity);
                values = values.concat(this.walkTokens(tokens2, callback));
              });
            } else if (genericToken.tokens) {
              values = values.concat(this.walkTokens(genericToken.tokens, callback));
            }
          }
        }
      }
      return values;
    }
    use(...args) {
      const extensions = this.defaults.extensions || { renderers: {}, childTokens: {} };
      args.forEach((pack) => {
        const opts = { ...pack };
        opts.async = this.defaults.async || opts.async || false;
        if (pack.extensions) {
          pack.extensions.forEach((ext) => {
            if (!ext.name) {
              throw new Error("extension name required");
            }
            if ("renderer" in ext) {
              const prevRenderer = extensions.renderers[ext.name];
              if (prevRenderer) {
                extensions.renderers[ext.name] = function(...args2) {
                  let ret = ext.renderer.apply(this, args2);
                  if (ret === false) {
                    ret = prevRenderer.apply(this, args2);
                  }
                  return ret;
                };
              } else {
                extensions.renderers[ext.name] = ext.renderer;
              }
            }
            if ("tokenizer" in ext) {
              if (!ext.level || ext.level !== "block" && ext.level !== "inline") {
                throw new Error("extension level must be 'block' or 'inline'");
              }
              const extLevel = extensions[ext.level];
              if (extLevel) {
                extLevel.unshift(ext.tokenizer);
              } else {
                extensions[ext.level] = [ext.tokenizer];
              }
              if (ext.start) {
                if (ext.level === "block") {
                  if (extensions.startBlock) {
                    extensions.startBlock.push(ext.start);
                  } else {
                    extensions.startBlock = [ext.start];
                  }
                } else if (ext.level === "inline") {
                  if (extensions.startInline) {
                    extensions.startInline.push(ext.start);
                  } else {
                    extensions.startInline = [ext.start];
                  }
                }
              }
            }
            if ("childTokens" in ext && ext.childTokens) {
              extensions.childTokens[ext.name] = ext.childTokens;
            }
          });
          opts.extensions = extensions;
        }
        if (pack.renderer) {
          const renderer = this.defaults.renderer || new _Renderer(this.defaults);
          for (const prop in pack.renderer) {
            if (!(prop in renderer)) {
              throw new Error(`renderer '${prop}' does not exist`);
            }
            if (["options", "parser"].includes(prop)) {
              continue;
            }
            const rendererProp = prop;
            const rendererFunc = pack.renderer[rendererProp];
            const prevRenderer = renderer[rendererProp];
            renderer[rendererProp] = (...args2) => {
              let ret = rendererFunc.apply(renderer, args2);
              if (ret === false) {
                ret = prevRenderer.apply(renderer, args2);
              }
              return ret || "";
            };
          }
          opts.renderer = renderer;
        }
        if (pack.tokenizer) {
          const tokenizer = this.defaults.tokenizer || new _Tokenizer(this.defaults);
          for (const prop in pack.tokenizer) {
            if (!(prop in tokenizer)) {
              throw new Error(`tokenizer '${prop}' does not exist`);
            }
            if (["options", "rules", "lexer"].includes(prop)) {
              continue;
            }
            const tokenizerProp = prop;
            const tokenizerFunc = pack.tokenizer[tokenizerProp];
            const prevTokenizer = tokenizer[tokenizerProp];
            tokenizer[tokenizerProp] = (...args2) => {
              let ret = tokenizerFunc.apply(tokenizer, args2);
              if (ret === false) {
                ret = prevTokenizer.apply(tokenizer, args2);
              }
              return ret;
            };
          }
          opts.tokenizer = tokenizer;
        }
        if (pack.hooks) {
          const hooks = this.defaults.hooks || new _Hooks();
          for (const prop in pack.hooks) {
            if (!(prop in hooks)) {
              throw new Error(`hook '${prop}' does not exist`);
            }
            if (["options", "block"].includes(prop)) {
              continue;
            }
            const hooksProp = prop;
            const hooksFunc = pack.hooks[hooksProp];
            const prevHook = hooks[hooksProp];
            if (_Hooks.passThroughHooks.has(prop)) {
              hooks[hooksProp] = (arg) => {
                if (this.defaults.async) {
                  return Promise.resolve(hooksFunc.call(hooks, arg)).then((ret2) => {
                    return prevHook.call(hooks, ret2);
                  });
                }
                const ret = hooksFunc.call(hooks, arg);
                return prevHook.call(hooks, ret);
              };
            } else {
              hooks[hooksProp] = (...args2) => {
                let ret = hooksFunc.apply(hooks, args2);
                if (ret === false) {
                  ret = prevHook.apply(hooks, args2);
                }
                return ret;
              };
            }
          }
          opts.hooks = hooks;
        }
        if (pack.walkTokens) {
          const walkTokens2 = this.defaults.walkTokens;
          const packWalktokens = pack.walkTokens;
          opts.walkTokens = function(token) {
            let values = [];
            values.push(packWalktokens.call(this, token));
            if (walkTokens2) {
              values = values.concat(walkTokens2.call(this, token));
            }
            return values;
          };
        }
        this.defaults = { ...this.defaults, ...opts };
      });
      return this;
    }
    setOptions(opt) {
      this.defaults = { ...this.defaults, ...opt };
      return this;
    }
    lexer(src, options2) {
      return _Lexer.lex(src, options2 ?? this.defaults);
    }
    parser(tokens, options2) {
      return _Parser.parse(tokens, options2 ?? this.defaults);
    }
    parseMarkdown(blockType) {
      const parse2 = (src, options2) => {
        const origOpt = { ...options2 };
        const opt = { ...this.defaults, ...origOpt };
        const throwError = this.onError(!!opt.silent, !!opt.async);
        if (this.defaults.async === true && origOpt.async === false) {
          return throwError(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
        }
        if (typeof src === "undefined" || src === null) {
          return throwError(new Error("marked(): input parameter is undefined or null"));
        }
        if (typeof src !== "string") {
          return throwError(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(src) + ", string expected"));
        }
        if (opt.hooks) {
          opt.hooks.options = opt;
          opt.hooks.block = blockType;
        }
        const lexer2 = opt.hooks ? opt.hooks.provideLexer() : blockType ? _Lexer.lex : _Lexer.lexInline;
        const parser2 = opt.hooks ? opt.hooks.provideParser() : blockType ? _Parser.parse : _Parser.parseInline;
        if (opt.async) {
          return Promise.resolve(opt.hooks ? opt.hooks.preprocess(src) : src).then((src2) => lexer2(src2, opt)).then((tokens) => opt.hooks ? opt.hooks.processAllTokens(tokens) : tokens).then((tokens) => opt.walkTokens ? Promise.all(this.walkTokens(tokens, opt.walkTokens)).then(() => tokens) : tokens).then((tokens) => parser2(tokens, opt)).then((html22) => opt.hooks ? opt.hooks.postprocess(html22) : html22).catch(throwError);
        }
        try {
          if (opt.hooks) {
            src = opt.hooks.preprocess(src);
          }
          let tokens = lexer2(src, opt);
          if (opt.hooks) {
            tokens = opt.hooks.processAllTokens(tokens);
          }
          if (opt.walkTokens) {
            this.walkTokens(tokens, opt.walkTokens);
          }
          let html22 = parser2(tokens, opt);
          if (opt.hooks) {
            html22 = opt.hooks.postprocess(html22);
          }
          return html22;
        } catch (e) {
          return throwError(e);
        }
      };
      return parse2;
    }
    onError(silent, async) {
      return (e) => {
        e.message += "\nPlease report this to https://github.com/markedjs/marked.";
        if (silent) {
          const msg = "<p>An error occurred:</p><pre>" + escape2(e.message + "", true) + "</pre>";
          if (async) {
            return Promise.resolve(msg);
          }
          return msg;
        }
        if (async) {
          return Promise.reject(e);
        }
        throw e;
      };
    }
  };
  var markedInstance = new Marked();
  function marked(src, opt) {
    return markedInstance.parse(src, opt);
  }
  marked.options = marked.setOptions = function(options2) {
    markedInstance.setOptions(options2);
    marked.defaults = markedInstance.defaults;
    changeDefaults(marked.defaults);
    return marked;
  };
  marked.getDefaults = _getDefaults;
  marked.defaults = _defaults;
  marked.use = function(...args) {
    markedInstance.use(...args);
    marked.defaults = markedInstance.defaults;
    changeDefaults(marked.defaults);
    return marked;
  };
  marked.walkTokens = function(tokens, callback) {
    return markedInstance.walkTokens(tokens, callback);
  };
  marked.parseInline = markedInstance.parseInline;
  marked.Parser = _Parser;
  marked.parser = _Parser.parse;
  marked.Renderer = _Renderer;
  marked.TextRenderer = _TextRenderer;
  marked.Lexer = _Lexer;
  marked.lexer = _Lexer.lex;
  marked.Tokenizer = _Tokenizer;
  marked.Hooks = _Hooks;
  marked.parse = marked;
  var options = marked.options;
  var setOptions = marked.setOptions;
  var use = marked.use;
  var walkTokens = marked.walkTokens;
  var parseInline = marked.parseInline;
  var parser = _Parser.parse;
  var lexer = _Lexer.lex;

  // node_modules/turndown/lib/turndown.browser.es.js
  function extend(destination) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) destination[key] = source[key];
      }
    }
    return destination;
  }
  function repeat(character, count) {
    return Array(count + 1).join(character);
  }
  function trimLeadingNewlines(string) {
    return string.replace(/^\n*/, "");
  }
  function trimTrailingNewlines(string) {
    var indexEnd = string.length;
    while (indexEnd > 0 && string[indexEnd - 1] === "\n") indexEnd--;
    return string.substring(0, indexEnd);
  }
  function trimNewlines(string) {
    return trimTrailingNewlines(trimLeadingNewlines(string));
  }
  var blockElements = ["ADDRESS", "ARTICLE", "ASIDE", "AUDIO", "BLOCKQUOTE", "BODY", "CANVAS", "CENTER", "DD", "DIR", "DIV", "DL", "DT", "FIELDSET", "FIGCAPTION", "FIGURE", "FOOTER", "FORM", "FRAMESET", "H1", "H2", "H3", "H4", "H5", "H6", "HEADER", "HGROUP", "HR", "HTML", "ISINDEX", "LI", "MAIN", "MENU", "NAV", "NOFRAMES", "NOSCRIPT", "OL", "OUTPUT", "P", "PRE", "SECTION", "TABLE", "TBODY", "TD", "TFOOT", "TH", "THEAD", "TR", "UL"];
  function isBlock(node) {
    return is(node, blockElements);
  }
  var voidElements = ["AREA", "BASE", "BR", "COL", "COMMAND", "EMBED", "HR", "IMG", "INPUT", "KEYGEN", "LINK", "META", "PARAM", "SOURCE", "TRACK", "WBR"];
  function isVoid(node) {
    return is(node, voidElements);
  }
  function hasVoid(node) {
    return has(node, voidElements);
  }
  var meaningfulWhenBlankElements = ["A", "TABLE", "THEAD", "TBODY", "TFOOT", "TH", "TD", "IFRAME", "SCRIPT", "AUDIO", "VIDEO"];
  function isMeaningfulWhenBlank(node) {
    return is(node, meaningfulWhenBlankElements);
  }
  function hasMeaningfulWhenBlank(node) {
    return has(node, meaningfulWhenBlankElements);
  }
  function is(node, tagNames) {
    return tagNames.indexOf(node.nodeName) >= 0;
  }
  function has(node, tagNames) {
    return node.getElementsByTagName && tagNames.some(function(tagName) {
      return node.getElementsByTagName(tagName).length;
    });
  }
  var markdownEscapes = [[/\\/g, "\\\\"], [/\*/g, "\\*"], [/^-/g, "\\-"], [/^\+ /g, "\\+ "], [/^(=+)/g, "\\$1"], [/^(#{1,6}) /g, "\\$1 "], [/`/g, "\\`"], [/^~~~/g, "\\~~~"], [/\[/g, "\\["], [/\]/g, "\\]"], [/^>/g, "\\>"], [/_/g, "\\_"], [/^(\d+)\. /g, "$1\\. "]];
  function escapeMarkdown(string) {
    return markdownEscapes.reduce(function(accumulator, escape3) {
      return accumulator.replace(escape3[0], escape3[1]);
    }, string);
  }
  var rules = {};
  rules.paragraph = {
    filter: "p",
    replacement: function(content) {
      return "\n\n" + content + "\n\n";
    }
  };
  rules.lineBreak = {
    filter: "br",
    replacement: function(content, node, options2) {
      return options2.br + "\n";
    }
  };
  rules.heading = {
    filter: ["h1", "h2", "h3", "h4", "h5", "h6"],
    replacement: function(content, node, options2) {
      var hLevel = Number(node.nodeName.charAt(1));
      if (options2.headingStyle === "setext" && hLevel < 3) {
        var underline = repeat(hLevel === 1 ? "=" : "-", content.length);
        return "\n\n" + content + "\n" + underline + "\n\n";
      } else {
        return "\n\n" + repeat("#", hLevel) + " " + content + "\n\n";
      }
    }
  };
  rules.blockquote = {
    filter: "blockquote",
    replacement: function(content) {
      content = trimNewlines(content).replace(/^/gm, "> ");
      return "\n\n" + content + "\n\n";
    }
  };
  rules.list = {
    filter: ["ul", "ol"],
    replacement: function(content, node) {
      var parent = node.parentNode;
      if (parent.nodeName === "LI" && parent.lastElementChild === node) {
        return "\n" + content;
      } else {
        return "\n\n" + content + "\n\n";
      }
    }
  };
  rules.listItem = {
    filter: "li",
    replacement: function(content, node, options2) {
      var prefix = options2.bulletListMarker + "   ";
      var parent = node.parentNode;
      if (parent.nodeName === "OL") {
        var start = parent.getAttribute("start");
        var index = Array.prototype.indexOf.call(parent.children, node);
        prefix = (start ? Number(start) + index : index + 1) + ".  ";
      }
      var isParagraph = /\n$/.test(content);
      content = trimNewlines(content) + (isParagraph ? "\n" : "");
      content = content.replace(/\n/gm, "\n" + " ".repeat(prefix.length));
      return prefix + content + (node.nextSibling ? "\n" : "");
    }
  };
  rules.indentedCodeBlock = {
    filter: function(node, options2) {
      return options2.codeBlockStyle === "indented" && node.nodeName === "PRE" && node.firstChild && node.firstChild.nodeName === "CODE";
    },
    replacement: function(content, node, options2) {
      return "\n\n    " + node.firstChild.textContent.replace(/\n/g, "\n    ") + "\n\n";
    }
  };
  rules.fencedCodeBlock = {
    filter: function(node, options2) {
      return options2.codeBlockStyle === "fenced" && node.nodeName === "PRE" && node.firstChild && node.firstChild.nodeName === "CODE";
    },
    replacement: function(content, node, options2) {
      var className = node.firstChild.getAttribute("class") || "";
      var language = (className.match(/language-(\S+)/) || [null, ""])[1];
      var code = node.firstChild.textContent;
      var fenceChar = options2.fence.charAt(0);
      var fenceSize = 3;
      var fenceInCodeRegex = new RegExp("^" + fenceChar + "{3,}", "gm");
      var match;
      while (match = fenceInCodeRegex.exec(code)) {
        if (match[0].length >= fenceSize) {
          fenceSize = match[0].length + 1;
        }
      }
      var fence = repeat(fenceChar, fenceSize);
      return "\n\n" + fence + language + "\n" + code.replace(/\n$/, "") + "\n" + fence + "\n\n";
    }
  };
  rules.horizontalRule = {
    filter: "hr",
    replacement: function(content, node, options2) {
      return "\n\n" + options2.hr + "\n\n";
    }
  };
  rules.inlineLink = {
    filter: function(node, options2) {
      return options2.linkStyle === "inlined" && node.nodeName === "A" && node.getAttribute("href");
    },
    replacement: function(content, node) {
      var href = escapeLinkDestination(node.getAttribute("href"));
      var title = escapeLinkTitle(cleanAttribute(node.getAttribute("title")));
      var titlePart = title ? ' "' + title + '"' : "";
      return "[" + content + "](" + href + titlePart + ")";
    }
  };
  rules.referenceLink = {
    filter: function(node, options2) {
      return options2.linkStyle === "referenced" && node.nodeName === "A" && node.getAttribute("href");
    },
    replacement: function(content, node, options2) {
      var href = escapeLinkDestination(node.getAttribute("href"));
      var title = cleanAttribute(node.getAttribute("title"));
      if (title) title = ' "' + escapeLinkTitle(title) + '"';
      var replacement;
      var reference;
      switch (options2.linkReferenceStyle) {
        case "collapsed":
          replacement = "[" + content + "][]";
          reference = "[" + content + "]: " + href + title;
          break;
        case "shortcut":
          replacement = "[" + content + "]";
          reference = "[" + content + "]: " + href + title;
          break;
        default:
          var id = this.references.length + 1;
          replacement = "[" + content + "][" + id + "]";
          reference = "[" + id + "]: " + href + title;
      }
      this.references.push(reference);
      return replacement;
    },
    references: [],
    append: function(options2) {
      var references = "";
      if (this.references.length) {
        references = "\n\n" + this.references.join("\n") + "\n\n";
        this.references = [];
      }
      return references;
    }
  };
  rules.emphasis = {
    filter: ["em", "i"],
    replacement: function(content, node, options2) {
      if (!content.trim()) return "";
      return options2.emDelimiter + content + options2.emDelimiter;
    }
  };
  rules.strong = {
    filter: ["strong", "b"],
    replacement: function(content, node, options2) {
      if (!content.trim()) return "";
      return options2.strongDelimiter + content + options2.strongDelimiter;
    }
  };
  rules.code = {
    filter: function(node) {
      var hasSiblings = node.previousSibling || node.nextSibling;
      var isCodeBlock = node.parentNode.nodeName === "PRE" && !hasSiblings;
      return node.nodeName === "CODE" && !isCodeBlock;
    },
    replacement: function(content) {
      if (!content) return "";
      content = content.replace(/\r?\n|\r/g, " ");
      var extraSpace = /^`|^ .*?[^ ].* $|`$/.test(content) ? " " : "";
      var delimiter = "`";
      var matches = content.match(/`+/gm) || [];
      while (matches.indexOf(delimiter) !== -1) delimiter = delimiter + "`";
      return delimiter + extraSpace + content + extraSpace + delimiter;
    }
  };
  rules.image = {
    filter: "img",
    replacement: function(content, node) {
      var alt = escapeMarkdown(cleanAttribute(node.getAttribute("alt")));
      var src = escapeLinkDestination(node.getAttribute("src") || "");
      var title = cleanAttribute(node.getAttribute("title"));
      var titlePart = title ? ' "' + escapeLinkTitle(title) + '"' : "";
      return src ? "![" + alt + "](" + src + titlePart + ")" : "";
    }
  };
  function cleanAttribute(attribute) {
    return attribute ? attribute.replace(/(\n+\s*)+/g, "\n") : "";
  }
  function escapeLinkDestination(destination) {
    var escaped = destination.replace(/([<>()])/g, "\\$1");
    return escaped.indexOf(" ") >= 0 ? "<" + escaped + ">" : escaped;
  }
  function escapeLinkTitle(title) {
    return title.replace(/"/g, '\\"');
  }
  function Rules(options2) {
    this.options = options2;
    this._keep = [];
    this._remove = [];
    this.blankRule = {
      replacement: options2.blankReplacement
    };
    this.keepReplacement = options2.keepReplacement;
    this.defaultRule = {
      replacement: options2.defaultReplacement
    };
    this.array = [];
    for (var key in options2.rules) this.array.push(options2.rules[key]);
  }
  Rules.prototype = {
    add: function(key, rule) {
      this.array.unshift(rule);
    },
    keep: function(filter) {
      this._keep.unshift({
        filter,
        replacement: this.keepReplacement
      });
    },
    remove: function(filter) {
      this._remove.unshift({
        filter,
        replacement: function() {
          return "";
        }
      });
    },
    forNode: function(node) {
      if (node.isBlank) return this.blankRule;
      var rule;
      if (rule = findRule(this.array, node, this.options)) return rule;
      if (rule = findRule(this._keep, node, this.options)) return rule;
      if (rule = findRule(this._remove, node, this.options)) return rule;
      return this.defaultRule;
    },
    forEach: function(fn) {
      for (var i = 0; i < this.array.length; i++) fn(this.array[i], i);
    }
  };
  function findRule(rules3, node, options2) {
    for (var i = 0; i < rules3.length; i++) {
      var rule = rules3[i];
      if (filterValue(rule, node, options2)) return rule;
    }
    return void 0;
  }
  function filterValue(rule, node, options2) {
    var filter = rule.filter;
    if (typeof filter === "string") {
      if (filter === node.nodeName.toLowerCase()) return true;
    } else if (Array.isArray(filter)) {
      if (filter.indexOf(node.nodeName.toLowerCase()) > -1) return true;
    } else if (typeof filter === "function") {
      if (filter.call(rule, node, options2)) return true;
    } else {
      throw new TypeError("`filter` needs to be a string, array, or function");
    }
  }
  function collapseWhitespace(options2) {
    var element = options2.element;
    var isBlock2 = options2.isBlock;
    var isVoid2 = options2.isVoid;
    var isPre = options2.isPre || function(node2) {
      return node2.nodeName === "PRE";
    };
    if (!element.firstChild || isPre(element)) return;
    var prevText = null;
    var keepLeadingWs = false;
    var prev = null;
    var node = next(prev, element, isPre);
    while (node !== element) {
      if (node.nodeType === 3 || node.nodeType === 4) {
        var text2 = node.data.replace(/[ \r\n\t]+/g, " ");
        if ((!prevText || / $/.test(prevText.data)) && !keepLeadingWs && text2[0] === " ") {
          text2 = text2.substr(1);
        }
        if (!text2) {
          node = remove(node);
          continue;
        }
        node.data = text2;
        prevText = node;
      } else if (node.nodeType === 1) {
        if (isBlock2(node) || node.nodeName === "BR") {
          if (prevText) {
            prevText.data = prevText.data.replace(/ $/, "");
          }
          prevText = null;
          keepLeadingWs = false;
        } else if (isVoid2(node) || isPre(node)) {
          prevText = null;
          keepLeadingWs = true;
        } else if (prevText) {
          keepLeadingWs = false;
        }
      } else {
        node = remove(node);
        continue;
      }
      var nextNode = next(prev, node, isPre);
      prev = node;
      node = nextNode;
    }
    if (prevText) {
      prevText.data = prevText.data.replace(/ $/, "");
      if (!prevText.data) {
        remove(prevText);
      }
    }
  }
  function remove(node) {
    var next2 = node.nextSibling || node.parentNode;
    node.parentNode.removeChild(node);
    return next2;
  }
  function next(prev, current, isPre) {
    if (prev && prev.parentNode === current || isPre(current)) {
      return current.nextSibling || current.parentNode;
    }
    return current.firstChild || current.nextSibling || current.parentNode;
  }
  var root = typeof window !== "undefined" ? window : {};
  function canParseHTMLNatively() {
    var Parser = root.DOMParser;
    var canParse = false;
    try {
      if (new Parser().parseFromString("", "text/html")) {
        canParse = true;
      }
    } catch (e) {
    }
    return canParse;
  }
  function createHTMLParser() {
    var Parser = function() {
    };
    {
      if (shouldUseActiveX()) {
        Parser.prototype.parseFromString = function(string) {
          var doc = new window.ActiveXObject("htmlfile");
          doc.designMode = "on";
          doc.open();
          doc.write(string);
          doc.close();
          return doc;
        };
      } else {
        Parser.prototype.parseFromString = function(string) {
          var doc = document.implementation.createHTMLDocument("");
          doc.open();
          doc.write(string);
          doc.close();
          return doc;
        };
      }
    }
    return Parser;
  }
  function shouldUseActiveX() {
    var useActiveX = false;
    try {
      document.implementation.createHTMLDocument("").open();
    } catch (e) {
      if (root.ActiveXObject) useActiveX = true;
    }
    return useActiveX;
  }
  var HTMLParser = canParseHTMLNatively() ? root.DOMParser : createHTMLParser();
  function RootNode(input, options2) {
    var root2;
    if (typeof input === "string") {
      var doc = htmlParser().parseFromString(
        // DOM parsers arrange elements in the <head> and <body>.
        // Wrapping in a custom element ensures elements are reliably arranged in
        // a single element.
        '<x-turndown id="turndown-root">' + input + "</x-turndown>",
        "text/html"
      );
      root2 = doc.getElementById("turndown-root");
    } else {
      root2 = input.cloneNode(true);
    }
    collapseWhitespace({
      element: root2,
      isBlock,
      isVoid,
      isPre: options2.preformattedCode ? isPreOrCode : null
    });
    return root2;
  }
  var _htmlParser;
  function htmlParser() {
    _htmlParser = _htmlParser || new HTMLParser();
    return _htmlParser;
  }
  function isPreOrCode(node) {
    return node.nodeName === "PRE" || node.nodeName === "CODE";
  }
  function Node2(node, options2) {
    node.isBlock = isBlock(node);
    node.isCode = node.nodeName === "CODE" || node.parentNode.isCode;
    node.isBlank = isBlank(node);
    node.flankingWhitespace = flankingWhitespace(node, options2);
    return node;
  }
  function isBlank(node) {
    return !isVoid(node) && !isMeaningfulWhenBlank(node) && /^\s*$/i.test(node.textContent) && !hasVoid(node) && !hasMeaningfulWhenBlank(node);
  }
  function flankingWhitespace(node, options2) {
    if (node.isBlock || options2.preformattedCode && node.isCode) {
      return {
        leading: "",
        trailing: ""
      };
    }
    var edges = edgeWhitespace(node.textContent);
    if (edges.leadingAscii && isFlankedByWhitespace("left", node, options2)) {
      edges.leading = edges.leadingNonAscii;
    }
    if (edges.trailingAscii && isFlankedByWhitespace("right", node, options2)) {
      edges.trailing = edges.trailingNonAscii;
    }
    return {
      leading: edges.leading,
      trailing: edges.trailing
    };
  }
  function edgeWhitespace(string) {
    var m = string.match(/^(([ \t\r\n]*)(\s*))(?:(?=\S)[\s\S]*\S)?((\s*?)([ \t\r\n]*))$/);
    return {
      leading: m[1],
      // whole string for whitespace-only strings
      leadingAscii: m[2],
      leadingNonAscii: m[3],
      trailing: m[4],
      // empty for whitespace-only strings
      trailingNonAscii: m[5],
      trailingAscii: m[6]
    };
  }
  function isFlankedByWhitespace(side, node, options2) {
    var sibling;
    var regExp;
    var isFlanked;
    if (side === "left") {
      sibling = node.previousSibling;
      regExp = / $/;
    } else {
      sibling = node.nextSibling;
      regExp = /^ /;
    }
    if (sibling) {
      if (sibling.nodeType === 3) {
        isFlanked = regExp.test(sibling.nodeValue);
      } else if (options2.preformattedCode && sibling.nodeName === "CODE") {
        isFlanked = false;
      } else if (sibling.nodeType === 1 && !isBlock(sibling)) {
        isFlanked = regExp.test(sibling.textContent);
      }
    }
    return isFlanked;
  }
  var reduce = Array.prototype.reduce;
  function TurndownService(options2) {
    if (!(this instanceof TurndownService)) return new TurndownService(options2);
    var defaults = {
      rules,
      headingStyle: "setext",
      hr: "* * *",
      bulletListMarker: "*",
      codeBlockStyle: "indented",
      fence: "```",
      emDelimiter: "_",
      strongDelimiter: "**",
      linkStyle: "inlined",
      linkReferenceStyle: "full",
      br: "  ",
      preformattedCode: false,
      blankReplacement: function(content, node) {
        return node.isBlock ? "\n\n" : "";
      },
      keepReplacement: function(content, node) {
        return node.isBlock ? "\n\n" + node.outerHTML + "\n\n" : node.outerHTML;
      },
      defaultReplacement: function(content, node) {
        return node.isBlock ? "\n\n" + content + "\n\n" : content;
      }
    };
    this.options = extend({}, defaults, options2);
    this.rules = new Rules(this.options);
  }
  TurndownService.prototype = {
    /**
     * The entry point for converting a string or DOM node to Markdown
     * @public
     * @param {String|HTMLElement} input The string or DOM node to convert
     * @returns A Markdown representation of the input
     * @type String
     */
    turndown: function(input) {
      if (!canConvert(input)) {
        throw new TypeError(input + " is not a string, or an element/document/fragment node.");
      }
      if (input === "") return "";
      var output = process.call(this, new RootNode(input, this.options));
      return postProcess.call(this, output);
    },
    /**
     * Add one or more plugins
     * @public
     * @param {Function|Array} plugin The plugin or array of plugins to add
     * @returns The Turndown instance for chaining
     * @type Object
     */
    use: function(plugin) {
      if (Array.isArray(plugin)) {
        for (var i = 0; i < plugin.length; i++) this.use(plugin[i]);
      } else if (typeof plugin === "function") {
        plugin(this);
      } else {
        throw new TypeError("plugin must be a Function or an Array of Functions");
      }
      return this;
    },
    /**
     * Adds a rule
     * @public
     * @param {String} key The unique key of the rule
     * @param {Object} rule The rule
     * @returns The Turndown instance for chaining
     * @type Object
     */
    addRule: function(key, rule) {
      this.rules.add(key, rule);
      return this;
    },
    /**
     * Keep a node (as HTML) that matches the filter
     * @public
     * @param {String|Array|Function} filter The unique key of the rule
     * @returns The Turndown instance for chaining
     * @type Object
     */
    keep: function(filter) {
      this.rules.keep(filter);
      return this;
    },
    /**
     * Remove a node that matches the filter
     * @public
     * @param {String|Array|Function} filter The unique key of the rule
     * @returns The Turndown instance for chaining
     * @type Object
     */
    remove: function(filter) {
      this.rules.remove(filter);
      return this;
    },
    /**
     * Escapes Markdown syntax
     * @public
     * @param {String} string The string to escape
     * @returns A string with Markdown syntax escaped
     * @type String
     */
    escape: function(string) {
      return escapeMarkdown(string);
    }
  };
  function process(parentNode) {
    var self = this;
    return reduce.call(parentNode.childNodes, function(output, node) {
      node = new Node2(node, self.options);
      var replacement = "";
      if (node.nodeType === 3) {
        replacement = node.isCode ? node.nodeValue : self.escape(node.nodeValue);
      } else if (node.nodeType === 1) {
        replacement = replacementForNode.call(self, node);
      }
      join(output, replacement);
      return output;
    }, []);
  }
  function postProcess(output) {
    var self = this;
    this.rules.forEach(function(rule) {
      if (typeof rule.append === "function") {
        join(output, rule.append(self.options));
      }
    });
    return output.join("").replace(/^[\t\r\n]+/, "").replace(/[\t\r\n\s]+$/, "");
  }
  function replacementForNode(node) {
    var rule = this.rules.forNode(node);
    var content = process.call(this, node).join("");
    var whitespace = node.flankingWhitespace;
    if (whitespace.leading || whitespace.trailing) content = content.trim();
    return whitespace.leading + rule.replacement(content, node, this.options) + whitespace.trailing;
  }
  function join(output, replacement) {
    var tail = output.pop() || "";
    var s1 = trimTrailingNewlines(tail);
    var s2 = trimLeadingNewlines(replacement);
    var nls = Math.max(tail.length - s1.length, replacement.length - s2.length);
    var separator = "\n\n".substring(0, nls);
    if (s1) output.push(s1);
    if (separator) output.push(separator);
    if (s2) output.push(s2);
  }
  function canConvert(input) {
    return input != null && (typeof input === "string" || input.nodeType && (input.nodeType === 1 || input.nodeType === 9 || input.nodeType === 11));
  }

  // node_modules/turndown-plugin-gfm/lib/turndown-plugin-gfm.es.js
  var highlightRegExp = /highlight-(?:text|source)-([a-z0-9]+)/;
  function highlightedCodeBlock(turndownService) {
    turndownService.addRule("highlightedCodeBlock", {
      filter: function(node) {
        var firstChild = node.firstChild;
        return node.nodeName === "DIV" && highlightRegExp.test(node.className) && firstChild && firstChild.nodeName === "PRE";
      },
      replacement: function(content, node, options2) {
        var className = node.className || "";
        var language = (className.match(highlightRegExp) || [null, ""])[1];
        return "\n\n" + options2.fence + language + "\n" + node.firstChild.textContent + "\n" + options2.fence + "\n\n";
      }
    });
  }
  function strikethrough(turndownService) {
    turndownService.addRule("strikethrough", {
      filter: ["del", "s", "strike"],
      replacement: function(content) {
        return "~" + content + "~";
      }
    });
  }
  var indexOf = Array.prototype.indexOf;
  var every = Array.prototype.every;
  var rules2 = {};
  rules2.tableCell = {
    filter: ["th", "td"],
    replacement: function(content, node) {
      return cell(content, node);
    }
  };
  rules2.tableRow = {
    filter: "tr",
    replacement: function(content, node) {
      var borderCells = "";
      var alignMap = { left: ":--", right: "--:", center: ":-:" };
      if (isHeadingRow(node)) {
        for (var i = 0; i < node.childNodes.length; i++) {
          var border = "---";
          var align = (node.childNodes[i].getAttribute("align") || "").toLowerCase();
          if (align) border = alignMap[align] || border;
          borderCells += cell(border, node.childNodes[i]);
        }
      }
      return "\n" + content + (borderCells ? "\n" + borderCells : "");
    }
  };
  rules2.table = {
    // Only convert tables with a heading row.
    // Tables with no heading row are kept using `keep` (see below).
    filter: function(node) {
      return node.nodeName === "TABLE" && isHeadingRow(node.rows[0]);
    },
    replacement: function(content) {
      content = content.replace("\n\n", "\n");
      return "\n\n" + content + "\n\n";
    }
  };
  rules2.tableSection = {
    filter: ["thead", "tbody", "tfoot"],
    replacement: function(content) {
      return content;
    }
  };
  function isHeadingRow(tr) {
    var parentNode = tr.parentNode;
    return parentNode.nodeName === "THEAD" || parentNode.firstChild === tr && (parentNode.nodeName === "TABLE" || isFirstTbody(parentNode)) && every.call(tr.childNodes, function(n) {
      return n.nodeName === "TH";
    });
  }
  function isFirstTbody(element) {
    var previousSibling = element.previousSibling;
    return element.nodeName === "TBODY" && (!previousSibling || previousSibling.nodeName === "THEAD" && /^\s*$/i.test(previousSibling.textContent));
  }
  function cell(content, node) {
    var index = indexOf.call(node.parentNode.childNodes, node);
    var prefix = " ";
    if (index === 0) prefix = "| ";
    return prefix + content + " |";
  }
  function tables(turndownService) {
    turndownService.keep(function(node) {
      return node.nodeName === "TABLE" && !isHeadingRow(node.rows[0]);
    });
    for (var key in rules2) turndownService.addRule(key, rules2[key]);
  }
  function taskListItems(turndownService) {
    turndownService.addRule("taskListItems", {
      filter: function(node) {
        return node.type === "checkbox" && node.parentNode.nodeName === "LI";
      },
      replacement: function(content, node) {
        return (node.checked ? "[x]" : "[ ]") + " ";
      }
    });
  }
  function gfm(turndownService) {
    turndownService.use([
      highlightedCodeBlock,
      strikethrough,
      tables,
      taskListItems
    ]);
  }

  // node_modules/dompurify/dist/purify.es.mjs
  function _OverloadYield(e, d) {
    this.v = e, this.k = d;
  }
  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  function _iterableToArrayLimit(r, l) {
    var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r;
    if (null != t) {
      var e, n, i, a, o = [], u = true, f = false;
      try {
        if (i = (t = t.call(r)).next, 0 === l) {
          if (Object(t) !== t) return;
          u = false;
        } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = true) ;
      } catch (r2) {
        f = true, n = r2;
      } finally {
        try {
          if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return;
        } finally {
          if (f) throw n;
        }
      }
      return o;
    }
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _slicedToArray(r, e) {
    return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
  }
  function _unsupportedIterableToArray(r, a) {
    if (r) {
      if ("string" == typeof r) return _arrayLikeToArray(r, a);
      var t = {}.toString.call(r).slice(8, -1);
      return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
  }
  function AsyncGenerator(e) {
    var t, n;
    function resume(t2, n2) {
      try {
        var r = e[t2](n2), o = r.value, u = o instanceof _OverloadYield;
        Promise.resolve(u ? o.v : o).then(function(n3) {
          if (u) {
            var i = "return" === t2 && o.k ? t2 : "next";
            if (!o.k || n3.done) return resume(i, n3);
            n3 = e[i](n3).value;
          }
          settle(!!r.done, n3);
        }, function(e2) {
          resume("throw", e2);
        });
      } catch (e2) {
        settle(2, e2);
      }
    }
    function settle(e2, r) {
      2 === e2 ? t.reject(r) : t.resolve({
        value: r,
        done: e2
      }), (t = t.next) ? resume(t.key, t.arg) : n = null;
    }
    this._invoke = function(e2, r) {
      return new Promise(function(o, u) {
        var i = {
          key: e2,
          arg: r,
          resolve: o,
          reject: u,
          next: null
        };
        n ? n = n.next = i : (t = n = i, resume(e2, r));
      });
    }, "function" != typeof e.return && (this.return = void 0);
  }
  AsyncGenerator.prototype["function" == typeof Symbol && Symbol.asyncIterator || "@@asyncIterator"] = function() {
    return this;
  }, AsyncGenerator.prototype.next = function(e) {
    return this._invoke("next", e);
  }, AsyncGenerator.prototype.throw = function(e) {
    return this._invoke("throw", e);
  }, AsyncGenerator.prototype.return = function(e) {
    return this._invoke("return", e);
  };
  var entries = Object.entries;
  var objectKeys = Object.keys;
  var setPrototypeOf = Object.setPrototypeOf;
  var getPrototypeOf = Object.getPrototypeOf;
  var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
  var freeze = Object.freeze;
  var seal = Object.seal;
  var create = Object.create;
  var apply = Reflect.apply;
  var construct = Reflect.construct;
  var NODE_TYPE = {
    element: 1,
    text: 3,
    processingInstruction: 7,
    comment: 8,
    document: 9,
    documentFragment: 11
  };
  var arrayForEach = unapply(Array.prototype.forEach);
  var arrayLastIndexOf = unapply(Array.prototype.lastIndexOf);
  var arrayPop = unapply(Array.prototype.pop);
  var arrayPush = unapply(Array.prototype.push);
  var arraySlice = unapply(Array.prototype.slice);
  var arraySplice = unapply(Array.prototype.splice);
  var arrayIsArray = Array.isArray;
  var setCreate = unconstruct(Set);
  var setAdd = unapply(Set.prototype.add);
  var setHas = unapply(Set.prototype.has);
  var setDelete = unapply(Set.prototype.delete);
  var mapCreate = unconstruct(Map);
  var mapGet = unapply(Map.prototype.get);
  var mapSet = unapply(Map.prototype.set);
  var stringToLowerCase = unapply(String.prototype.toLowerCase);
  var stringToString = unapply(String.prototype.toString);
  var stringMatch = unapply(String.prototype.match);
  var stringReplace = unapply(String.prototype.replace);
  var stringIndexOf = unapply(String.prototype.indexOf);
  var stringTrim = unapply(String.prototype.trim);
  var numberToString = unapply(Number.prototype.toString);
  var booleanToString = unapply(Boolean.prototype.toString);
  var bigintToString = typeof BigInt === "undefined" ? null : unapply(BigInt.prototype.toString);
  var symbolToString = typeof Symbol === "undefined" ? null : unapply(Symbol.prototype.toString);
  var objectHasOwnProperty = unapply(Object.prototype.hasOwnProperty);
  var objectToString = unapply(Object.prototype.toString);
  var regExpTestRaw = RegExp.prototype.test;
  var regExpTest = function regExpTest2(regExp, value) {
    if (regExp instanceof RegExp) regExp.lastIndex = 0;
    return apply(regExpTestRaw, regExp, [value]);
  };
  var typeErrorCreate = unconstruct(TypeError);
  function unapply(func) {
    return function(thisArg) {
      for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) args[_key - 1] = arguments[_key];
      return apply(func, thisArg, args);
    };
  }
  function unconstruct(Func) {
    return function() {
      for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) args[_key2] = arguments[_key2];
      return construct(Func, args);
    };
  }
  function addToSet(set, array) {
    let transformCaseFunc = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : stringToLowerCase;
    setPrototypeOf(set, null);
    if (!arrayIsArray(array)) return set;
    let l = array.length;
    while (l--) {
      const element = array[l];
      set[typeof element === "string" ? transformCaseFunc(element) : element] = true;
    }
    return set;
  }
  function cleanArray(array) {
    const copy = [];
    for (let index = 0; index < array.length; index++) copy[index] = objectHasOwnProperty(array, index) ? array[index] : null;
    return copy;
  }
  function clone(object) {
    const newObject = create(null);
    for (const _ref of entries(object)) {
      var _ref2 = _slicedToArray(_ref, 2);
      const property = _ref2[0];
      const value = _ref2[1];
      if (arrayIsArray(value)) newObject[property] = cleanArray(value);
      else if (value && typeof value === "object" && value.constructor === Object) newObject[property] = clone(value);
      else newObject[property] = value;
    }
    return newObject;
  }
  function cloneSet(set) {
    const newSet = create(null);
    const keys = objectKeys(set);
    let l = keys.length;
    while (l--) newSet[keys[l]] = set[keys[l]];
    return newSet;
  }
  function stringifyValue(value) {
    switch (typeof value) {
      case "string":
        return value;
      case "number":
        return numberToString(value);
      case "boolean":
        return booleanToString(value);
      case "bigint":
        return bigintToString ? bigintToString(value) : "0";
      case "symbol":
        return symbolToString ? symbolToString(value) : "Symbol()";
      case "undefined":
        return objectToString(value);
      case "function":
      case "object": {
        if (value === null) return objectToString(value);
        const valueAsRecord = value;
        const valueToString = lookupGetter(valueAsRecord, "toString");
        if (typeof valueToString === "function") {
          const stringified = valueToString(valueAsRecord);
          return typeof stringified === "string" ? stringified : objectToString(stringified);
        }
        return objectToString(value);
      }
      default:
        return objectToString(value);
    }
  }
  function lookupGetter(object, prop) {
    while (object !== null) {
      const desc = getOwnPropertyDescriptor(object, prop);
      if (desc) {
        if (desc.get) return unapply(desc.get);
        if (typeof desc.value === "function") return unapply(desc.value);
      }
      object = getPrototypeOf(object);
    }
    function fallbackValue() {
      return null;
    }
    return fallbackValue;
  }
  function lookupAccessor(object, prop) {
    while (object !== null) {
      const desc = getOwnPropertyDescriptor(object, prop);
      if (desc) return desc.get ? unapply(desc.get) : null;
      object = getPrototypeOf(object);
    }
    return null;
  }
  function isRegex(value) {
    if (!value) return false;
    try {
      regExpTest(value, "");
      return true;
    } catch (_unused) {
      return false;
    }
  }
  var html$1 = freeze([
    "a",
    "abbr",
    "acronym",
    "address",
    "area",
    "article",
    "aside",
    "audio",
    "b",
    "bdi",
    "bdo",
    "big",
    "blink",
    "blockquote",
    "body",
    "br",
    "button",
    "canvas",
    "caption",
    "center",
    "cite",
    "code",
    "col",
    "colgroup",
    "content",
    "data",
    "datalist",
    "dd",
    "decorator",
    "del",
    "details",
    "dfn",
    "dialog",
    "dir",
    "div",
    "dl",
    "dt",
    "element",
    "em",
    "fieldset",
    "figcaption",
    "figure",
    "font",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "head",
    "header",
    "hgroup",
    "hr",
    "html",
    "i",
    "img",
    "input",
    "ins",
    "kbd",
    "label",
    "legend",
    "li",
    "main",
    "map",
    "mark",
    "marquee",
    "menu",
    "menuitem",
    "meter",
    "nav",
    "nobr",
    "ol",
    "optgroup",
    "option",
    "output",
    "p",
    "picture",
    "pre",
    "progress",
    "q",
    "rp",
    "rt",
    "ruby",
    "s",
    "samp",
    "search",
    "section",
    "select",
    "shadow",
    "slot",
    "small",
    "source",
    "spacer",
    "span",
    "strike",
    "strong",
    "style",
    "sub",
    "summary",
    "sup",
    "table",
    "tbody",
    "td",
    "template",
    "textarea",
    "tfoot",
    "th",
    "thead",
    "time",
    "tr",
    "track",
    "tt",
    "u",
    "ul",
    "var",
    "video",
    "wbr"
  ]);
  var svg$1 = freeze([
    "svg",
    "a",
    "altglyph",
    "altglyphdef",
    "altglyphitem",
    "animatecolor",
    "animatemotion",
    "animatetransform",
    "circle",
    "clippath",
    "defs",
    "desc",
    "ellipse",
    "filter",
    "font",
    "g",
    "glyph",
    "glyphref",
    "hkern",
    "image",
    "line",
    "lineargradient",
    "marker",
    "mask",
    "metadata",
    "mpath",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "radialgradient",
    "rect",
    "stop",
    "style",
    "switch",
    "symbol",
    "text",
    "textpath",
    "title",
    "tref",
    "tspan",
    "view",
    "vkern"
  ]);
  var svgFilters = freeze([
    "feBlend",
    "feColorMatrix",
    "feComponentTransfer",
    "feComposite",
    "feConvolveMatrix",
    "feDiffuseLighting",
    "feDisplacementMap",
    "feDistantLight",
    "feDropShadow",
    "feFlood",
    "feFuncA",
    "feFuncB",
    "feFuncG",
    "feFuncR",
    "feGaussianBlur",
    "feImage",
    "feMerge",
    "feMergeNode",
    "feMorphology",
    "feOffset",
    "fePointLight",
    "feSpecularLighting",
    "feSpotLight",
    "feTile",
    "feTurbulence"
  ]);
  var svgDisallowed = freeze([
    "animate",
    "color-profile",
    "cursor",
    "discard",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "foreignobject",
    "hatch",
    "hatchpath",
    "mesh",
    "meshgradient",
    "meshpatch",
    "meshrow",
    "missing-glyph",
    "script",
    "set",
    "solidcolor",
    "unknown",
    "use"
  ]);
  var mathMl$1 = freeze([
    "math",
    "menclose",
    "merror",
    "mfenced",
    "mfrac",
    "mglyph",
    "mi",
    "mlabeledtr",
    "mmultiscripts",
    "mn",
    "mo",
    "mover",
    "mpadded",
    "mphantom",
    "mroot",
    "mrow",
    "ms",
    "mspace",
    "msqrt",
    "mstyle",
    "msub",
    "msup",
    "msubsup",
    "mtable",
    "mtd",
    "mtext",
    "mtr",
    "munder",
    "munderover",
    "mprescripts"
  ]);
  var mathMlDisallowed = freeze([
    "maction",
    "maligngroup",
    "malignmark",
    "mlongdiv",
    "mscarries",
    "mscarry",
    "msgroup",
    "mstack",
    "msline",
    "msrow",
    "semantics",
    "annotation",
    "annotation-xml",
    "none"
  ]);
  var text = freeze(["#text"]);
  var html2 = freeze([
    "accept",
    "action",
    "align",
    "alt",
    "autocapitalize",
    "autocomplete",
    "autopictureinpicture",
    "autoplay",
    "background",
    "bgcolor",
    "border",
    "capture",
    "cellpadding",
    "cellspacing",
    "checked",
    "cite",
    "class",
    "clear",
    "color",
    "cols",
    "colspan",
    "command",
    "commandfor",
    "controls",
    "controlslist",
    "coords",
    "crossorigin",
    "datetime",
    "decoding",
    "default",
    "dir",
    "disabled",
    "disablepictureinpicture",
    "disableremoteplayback",
    "download",
    "draggable",
    "enctype",
    "enterkeyhint",
    "exportparts",
    "face",
    "for",
    "headers",
    "height",
    "hidden",
    "high",
    "href",
    "hreflang",
    "id",
    "inert",
    "inputmode",
    "integrity",
    "ismap",
    "kind",
    "label",
    "lang",
    "list",
    "loading",
    "loop",
    "low",
    "max",
    "maxlength",
    "media",
    "method",
    "min",
    "minlength",
    "multiple",
    "muted",
    "name",
    "nonce",
    "noshade",
    "novalidate",
    "nowrap",
    "open",
    "optimum",
    "part",
    "pattern",
    "placeholder",
    "playsinline",
    "popover",
    "popovertarget",
    "popovertargetaction",
    "poster",
    "preload",
    "pubdate",
    "radiogroup",
    "readonly",
    "rel",
    "required",
    "rev",
    "reversed",
    "role",
    "rows",
    "rowspan",
    "spellcheck",
    "scope",
    "selected",
    "shape",
    "size",
    "sizes",
    "slot",
    "span",
    "srclang",
    "start",
    "src",
    "srcset",
    "step",
    "style",
    "summary",
    "tabindex",
    "title",
    "translate",
    "type",
    "usemap",
    "valign",
    "value",
    "width",
    "wrap",
    "xmlns"
  ]);
  var svg = freeze([
    "accent-height",
    "accumulate",
    "additive",
    "alignment-baseline",
    "amplitude",
    "ascent",
    "attributename",
    "attributetype",
    "azimuth",
    "basefrequency",
    "baseline-shift",
    "begin",
    "bias",
    "by",
    "class",
    "clip",
    "clippathunits",
    "clip-path",
    "clip-rule",
    "color",
    "color-interpolation",
    "color-interpolation-filters",
    "color-profile",
    "color-rendering",
    "cx",
    "cy",
    "d",
    "dx",
    "dy",
    "diffuseconstant",
    "direction",
    "display",
    "divisor",
    "dominant-baseline",
    "dur",
    "edgemode",
    "elevation",
    "end",
    "exponent",
    "fill",
    "fill-opacity",
    "fill-rule",
    "filter",
    "filterunits",
    "flood-color",
    "flood-opacity",
    "font-family",
    "font-size",
    "font-size-adjust",
    "font-stretch",
    "font-style",
    "font-variant",
    "font-weight",
    "fx",
    "fy",
    "g1",
    "g2",
    "glyph-name",
    "glyphref",
    "gradientunits",
    "gradienttransform",
    "height",
    "href",
    "id",
    "image-rendering",
    "in",
    "in2",
    "intercept",
    "k",
    "k1",
    "k2",
    "k3",
    "k4",
    "kerning",
    "keypoints",
    "keysplines",
    "keytimes",
    "lang",
    "lengthadjust",
    "letter-spacing",
    "kernelmatrix",
    "kernelunitlength",
    "lighting-color",
    "local",
    "marker-end",
    "marker-mid",
    "marker-start",
    "markerheight",
    "markerunits",
    "markerwidth",
    "maskcontentunits",
    "maskunits",
    "max",
    "mask",
    "mask-type",
    "media",
    "method",
    "mode",
    "min",
    "name",
    "numoctaves",
    "offset",
    "operator",
    "opacity",
    "order",
    "orient",
    "orientation",
    "origin",
    "overflow",
    "paint-order",
    "path",
    "pathlength",
    "patterncontentunits",
    "patterntransform",
    "patternunits",
    "pointer-events",
    "points",
    "preservealpha",
    "preserveaspectratio",
    "primitiveunits",
    "r",
    "rx",
    "ry",
    "radius",
    "refx",
    "refy",
    "repeatcount",
    "repeatdur",
    "restart",
    "result",
    "rotate",
    "scale",
    "seed",
    "shape-rendering",
    "slope",
    "specularconstant",
    "specularexponent",
    "spreadmethod",
    "startoffset",
    "stddeviation",
    "stitchtiles",
    "stop-color",
    "stop-opacity",
    "stroke-dasharray",
    "stroke-dashoffset",
    "stroke-linecap",
    "stroke-linejoin",
    "stroke-miterlimit",
    "stroke-opacity",
    "stroke",
    "stroke-width",
    "style",
    "surfacescale",
    "systemlanguage",
    "tabindex",
    "tablevalues",
    "targetx",
    "targety",
    "transform",
    "transform-origin",
    "text-anchor",
    "text-decoration",
    "text-orientation",
    "text-rendering",
    "textlength",
    "type",
    "u1",
    "u2",
    "unicode",
    "values",
    "vector-effect",
    "viewbox",
    "visibility",
    "version",
    "vert-adv-y",
    "vert-origin-x",
    "vert-origin-y",
    "width",
    "word-spacing",
    "wrap",
    "writing-mode",
    "xchannelselector",
    "ychannelselector",
    "x",
    "x1",
    "x2",
    "xmlns",
    "y",
    "y1",
    "y2",
    "z",
    "zoomandpan"
  ]);
  var mathMl = freeze([
    "accent",
    "accentunder",
    "align",
    "bevelled",
    "close",
    "columnalign",
    "columnlines",
    "columnspacing",
    "columnspan",
    "denomalign",
    "depth",
    "dir",
    "display",
    "displaystyle",
    "encoding",
    "fence",
    "frame",
    "height",
    "href",
    "id",
    "largeop",
    "length",
    "linethickness",
    "lquote",
    "lspace",
    "mathbackground",
    "mathcolor",
    "mathsize",
    "mathvariant",
    "maxsize",
    "minsize",
    "movablelimits",
    "notation",
    "numalign",
    "open",
    "rowalign",
    "rowlines",
    "rowspacing",
    "rowspan",
    "rspace",
    "rquote",
    "scriptlevel",
    "scriptminsize",
    "scriptsizemultiplier",
    "selection",
    "separator",
    "separators",
    "stretchy",
    "subscriptshift",
    "supscriptshift",
    "symmetric",
    "voffset",
    "width",
    "xmlns"
  ]);
  var xml = freeze([
    "xlink:href",
    "xml:id",
    "xlink:title",
    "xml:space",
    "xmlns:xlink"
  ]);
  var MUSTACHE_EXPR = seal(/{{[\w\W]*|^[\w\W]*}}/g);
  var ERB_EXPR = seal(/<%[\w\W]*|^[\w\W]*%>/g);
  var TMPLIT_EXPR = seal(/\${[\w\W]*/g);
  var TMPL_MARKER = seal(/{{|}}|\${|<%|%>/);
  var TMPL_MARKER_TRAILING = seal(/[{}%$<]+$/g);
  var NON_WHITESPACE = seal(/[^\t\n\f\r ]/);
  var NUL = seal(/\u0000/g);
  var DATA_ATTR = seal(/^data-[\-\w.\u00B7-\uFFFF]+$/);
  var ARIA_ATTR = seal(/^aria-[\-\w]+$/);
  var IS_ALLOWED_URI = seal(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i);
  var IS_SCRIPT_OR_DATA = seal(/^(?:\w+script|data):/i);
  var ATTR_WHITESPACE = seal(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g);
  var DOCTYPE_NAME = seal(/^html$/i);
  var CUSTOM_ELEMENT = seal(/^[a-z][.\w]*(-[.\w]+)+$/i);
  var ELEMENT_MARKUP_PROBE = seal(/<[/\w!]/g);
  var COMMENT_MARKUP_PROBE = seal(/<[/\w]/g);
  var COMMENT_UNSAFE = seal(/<[/\w]|^-?>|--!?>|<!-$/g);
  var FALLBACK_TAG_CLOSE = seal(/<\/no(script|embed|frames)/i);
  var SELF_CLOSING_TAG = seal(/\/>/i);
  var ATTR_VALUE_BREAKOUT = seal(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i);
  var LEADING_WHITESPACE = seal(/^[\r\n\t ]+/);
  function createInPlaceSanitizer(env) {
    const getAttributes = env.getAttributes, getChildNodes = env.getChildNodes, getParentNode = env.getParentNode, getShadowRoot = env.getShadowRoot, removeChild = env.removeChild, MutationObserver2 = env.MutationObserver, readNodeType = env.readNodeType, readNodeName = env.readNodeName, isDocumentFragment = env.isDocumentFragment, stripAttributeNode = env.stripAttributeNode, isPatchLinkageAttribute = env.isPatchLinkageAttribute, transformCase = env.transformCase, isAllowedAttribute = env.isAllowedAttribute, isSafeForXml = env.isSafeForXml, getRemoved = env.getRemoved, createNodeIterator = env.createNodeIterator, sanitizeNode = env.sanitizeNode, runShadowNodeHooks = env.runShadowNodeHooks;
    let visitedNodes = null;
    let returnCounts = null;
    const saveTracking = function saveTracking2() {
      return {
        visitedNodes,
        returnCounts
      };
    };
    const startTracking = function startTracking2() {
      visitedNodes = setCreate();
      returnCounts = mapCreate();
    };
    const restoreTracking = function restoreTracking2(saved) {
      visitedNodes = saved.visitedNodes;
      returnCounts = saved.returnCounts;
    };
    const walkTree = function walkTree2(root2, visit) {
      let intoShadow = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
      const stack = [root2];
      while (stack.length > 0) {
        const node = stack.pop();
        if (visit(node) === false) continue;
        if (intoShadow && readNodeType(node) === NODE_TYPE.element) {
          const shadowRoot = getShadowRoot(node);
          if (isDocumentFragment(shadowRoot)) stack.push(shadowRoot);
        }
        const childNodes = getChildNodes(node);
        if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push(childNodes[i]);
      }
    };
    const stripAttributes = function stripAttributes2(element, keepAllowed) {
      const attributes = getAttributes(element);
      if (!attributes) return;
      for (let i = attributes.length - 1; i >= 0; --i) {
        const attribute = attributes[i];
        const name = attribute && attribute.name;
        if (typeof name === "string" && !(keepAllowed && isAllowedAttribute(name))) stripAttributeNode(element, attribute, name);
      }
    };
    const neutralizeSubtree = function neutralizeSubtree2(root2) {
      walkTree(root2, (node) => {
        if (readNodeType(node) === NODE_TYPE.element) stripAttributes(node, true);
      });
    };
    const neutralizeRoot = function neutralizeRoot2(root2) {
      neutralizeSubtree(root2);
      const childNodes = getChildNodes(root2);
      if (childNodes) arrayForEach(arraySlice(childNodes), (child) => {
        try {
          removeChild(root2, child);
        } catch (_) {
        }
      });
      if (readNodeType(root2) === NODE_TYPE.element) stripAttributes(root2, false);
    };
    const collectLiveNodes = function collectLiveNodes2(root2) {
      const nodes = [];
      walkTree(root2, (node) => {
        nodes.push(node);
      }, true);
      return nodes;
    };
    const observeMirrorTargets = function observeMirrorTargets2(before) {
      let observer = null;
      if (!MutationObserver2) return observer;
      arrayForEach(before, (node) => {
        if (readNodeType(node) === NODE_TYPE.element && transformCase(readNodeName(node)) === "selectedcontent") {
          observer = observer || new MutationObserver2(() => void 0);
          observer.observe(node, { childList: true });
        }
      });
      return observer;
    };
    const neutralizeMirrorCopies = function neutralizeMirrorCopies2(observer) {
      arrayForEach(observer.takeRecords(), (record) => {
        arrayForEach(record.addedNodes, neutralizeSubtree);
        arrayForEach(record.removedNodes, neutralizeSubtree);
      });
      observer.disconnect();
    };
    const neutralizeEscapedElements = function neutralizeEscapedElements2(root2, before) {
      const reachable = setCreate();
      arrayForEach(collectLiveNodes(root2), (node) => {
        if (readNodeType(node) === NODE_TYPE.element) setAdd(reachable, node);
      });
      arrayForEach(before, (node) => {
        if (readNodeType(node) === NODE_TYPE.element && !setHas(reachable, node)) stripAttributes(node, true);
      });
    };
    const neutralizeDiscarded = function neutralizeDiscarded2(root2, before) {
      let rootRemoved = false;
      arrayForEach(getRemoved(), (entry) => {
        if (entry.element) {
          rootRemoved = rootRemoved || entry.element === root2;
          neutralizeSubtree(entry.element);
        }
      });
      neutralizeEscapedElements(root2, before);
      return rootRemoved;
    };
    const failClosed = function failClosed2(root2, before) {
      neutralizeRoot(root2);
      neutralizeDiscarded(root2, before);
    };
    const MAX_UNVISITED_ROUNDS = 8;
    const TREE_KEPT_CHANGING = "the tree kept changing during in-place sanitization; refusing to return it";
    const markVisited = function markVisited2(node) {
      if (!visitedNodes) return;
      setAdd(visitedNodes, node);
      const returns = mapGet(returnCounts, node);
      if (returns === void 0) return;
      if (returns >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate(TREE_KEPT_CHANGING);
      mapSet(returnCounts, node, returns + 1);
    };
    const unmarkVisited = function unmarkVisited2(node) {
      if (!visitedNodes) return;
      setDelete(visitedNodes, node);
      if (mapGet(returnCounts, node) === void 0) mapSet(returnCounts, node, 0);
    };
    const sanitizeUnvisitedIn = function sanitizeUnvisitedIn2(container, inShadow, root2, original) {
      const iterator = createNodeIterator(container);
      let node;
      while (node = iterator.nextNode()) {
        if (!setHas(original, node) || setHas(visitedNodes, node)) continue;
        if (inShadow) runShadowNodeHooks(node);
        sanitizeNode(node, root2);
      }
    };
    return {
      saveTracking,
      startTracking,
      restoreTracking,
      markVisited,
      unmarkVisited,
      neutralizeSubtree,
      neutralizePatchLinkage: function neutralizePatchLinkage(root2) {
        if (!isSafeForXml()) return;
        walkTree(root2, (node) => {
          const nodeType = readNodeType(node);
          if (nodeType === NODE_TYPE.processingInstruction || nodeType === NODE_TYPE.comment && regExpTest(COMMENT_MARKUP_PROBE, node.data)) {
            const parentNode = node === root2 ? null : getParentNode(node);
            if (parentNode) {
              arrayPush(getRemoved(), { element: node });
              removeChild(parentNode, node);
            }
            return false;
          }
          if (nodeType === NODE_TYPE.element) {
            const element = node;
            const lcTag = transformCase(readNodeName(node));
            try {
              if (element.hasAttribute && element.hasAttribute("patchsrc")) element.removeAttribute("patchsrc");
              if (element.hasAttribute && element.hasAttribute("for") && isPatchLinkageAttribute("for", lcTag)) element.removeAttribute("for");
            } catch (_) {
            }
          }
          return true;
        });
      },
      collectLiveNodes,
      observeMirrorTargets,
      neutralizeMirrorCopies,
      sanitizeUnvisitedNodes: function sanitizeUnvisitedNodes(root2, before) {
        const visited = visitedNodes;
        let original = null;
        const getOriginal = () => {
          if (!original) {
            original = setCreate();
            arrayForEach(before, (beforeNode) => {
              setAdd(original, beforeNode);
            });
          }
          return original;
        };
        for (let round = 0; ; round++) {
          const live = collectLiveNodes(root2);
          const containers = [root2];
          let pending = false;
          arrayForEach(live, (node) => {
            if (readNodeType(node) === NODE_TYPE.documentFragment) arrayPush(containers, node);
            else if (!pending && !setHas(visited, node)) pending = setHas(getOriginal(), node);
          });
          if (!pending) return;
          if (round >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate(TREE_KEPT_CHANGING);
          arrayForEach(containers, (container, index) => {
            sanitizeUnvisitedIn(container, index > 0, root2, getOriginal());
          });
        }
      },
      neutralizeDiscarded,
      failClosed
    };
  }
  var LITERAL_TEXT_ELEMENTS = freeze(addToSet({}, [
    "style",
    "script",
    "xmp",
    "iframe",
    "noembed",
    "noframes",
    "plaintext",
    "noscript"
  ]));
  var ESCAPABLE_TEXT_ELEMENTS = freeze(addToSet({}, ["textarea", "title"]));
  var VOID_ELEMENTS = freeze(addToSet({}, [
    "area",
    "base",
    "basefont",
    "bgsound",
    "br",
    "col",
    "embed",
    "frame",
    "hr",
    "img",
    "input",
    "keygen",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr"
  ]));
  var getGlobal = function getGlobal2() {
    return typeof window === "undefined" ? null : window;
  };
  var _createTrustedTypesPolicy = function _createTrustedTypesPolicy2(trustedTypes, purifyHostElement) {
    if (typeof trustedTypes !== "object" || typeof trustedTypes.createPolicy !== "function") return null;
    let suffix = null;
    const ATTR_NAME = "data-tt-policy-suffix";
    if (purifyHostElement && purifyHostElement.hasAttribute(ATTR_NAME)) suffix = purifyHostElement.getAttribute(ATTR_NAME);
    const policyName = "dompurify" + (suffix ? "#" + suffix : "");
    try {
      return trustedTypes.createPolicy(policyName, {
        createHTML(html3) {
          return html3;
        },
        createScriptURL(scriptUrl) {
          return scriptUrl;
        }
      });
    } catch (_) {
      console.warn("TrustedTypes policy " + policyName + " could not be created.");
      return null;
    }
  };
  var _createHooksMap = function _createHooksMap2() {
    return {
      afterSanitizeAttributes: [],
      afterSanitizeElements: [],
      afterSanitizeShadowDOM: [],
      beforeSanitizeAttributes: [],
      beforeSanitizeElements: [],
      beforeSanitizeShadowDOM: [],
      uponSanitizeAttribute: [],
      uponSanitizeElement: [],
      uponSanitizeShadowNode: []
    };
  };
  var _resolveSetOption = function _resolveSetOption2(cfg, key, fallback, options2) {
    return objectHasOwnProperty(cfg, key) && arrayIsArray(cfg[key]) ? addToSet(options2.base ? cloneSet(options2.base) : {}, cfg[key], options2.transform) : fallback;
  };
  var _resolveObjectOption = function _resolveObjectOption2(cfg, key, fallback) {
    const value = objectHasOwnProperty(cfg, key) ? cfg[key] : void 0;
    return value && typeof value === "object" ? clone(value) : fallback;
  };
  function createDOMPurify() {
    let window2 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : getGlobal();
    const DOMPurify = (root2) => createDOMPurify(root2);
    DOMPurify.version = "3.5.2";
    DOMPurify.removed = [];
    if (!window2 || !window2.document || window2.document.nodeType !== NODE_TYPE.document || !window2.Element) {
      DOMPurify.isSupported = false;
      return DOMPurify;
    }
    let document2 = window2.document;
    const originalDocument = document2;
    const HTMLTemplateElement = window2.HTMLTemplateElement, Node3 = window2.Node, Element2 = window2.Element, NodeFilter2 = window2.NodeFilter, DOMParser = window2.DOMParser, MutationObserver2 = window2.MutationObserver, trustedTypes = window2.trustedTypes;
    const ElementPrototype = Element2.prototype;
    const removeChild = lookupGetter(ElementPrototype, "removeChild");
    const removeAttributeNode = lookupGetter(ElementPrototype, "removeAttributeNode");
    const getNextSibling = lookupGetter(ElementPrototype, "nextSibling");
    const closest = lookupGetter(ElementPrototype, "closest");
    const getChildNodes = lookupGetter(ElementPrototype, "childNodes");
    const getParentNode = lookupGetter(ElementPrototype, "parentNode");
    const getShadowRoot = lookupGetter(ElementPrototype, "shadowRoot");
    const getAttributes = lookupGetter(ElementPrototype, "attributes");
    const getNodeType = Node3 && Node3.prototype ? lookupGetter(Node3.prototype, "nodeType") : null;
    const getNodeName = Node3 && Node3.prototype ? lookupGetter(Node3.prototype, "nodeName") : null;
    const getOwnerDocument = Node3 && Node3.prototype ? lookupGetter(Node3.prototype, "ownerDocument") : null;
    const _readNodeType = function _readNodeType2(node) {
      return getNodeType ? getNodeType(node) : node.nodeType;
    };
    const _readNodeName = function _readNodeName2(node) {
      return getNodeName ? getNodeName(node) : node.nodeName;
    };
    const hostScript = originalDocument.currentScript;
    const currentScript = hostScript && getNodeName && stringToLowerCase(getNodeName(hostScript)) === "script" ? hostScript : null;
    const getNamespaceURI = lookupAccessor(ElementPrototype, "namespaceURI");
    const _readNamespaceURI = function _readNamespaceURI2(element) {
      return getNamespaceURI ? getNamespaceURI(element) : element.namespaceURI;
    };
    const _readAttributes = function _readAttributes2(node) {
      return _readNodeType(node) === NODE_TYPE.element ? getAttributes(node) : null;
    };
    if (typeof HTMLTemplateElement === "function") {
      const template = document2.createElement("template");
      if (template.content && template.content.ownerDocument) document2 = template.content.ownerDocument;
    }
    let trustedTypesPolicy;
    let emptyHTML = "";
    let defaultTrustedTypesPolicy;
    let defaultTrustedTypesPolicyResolved = false;
    let IN_TRUSTED_TYPES_POLICY = 0;
    const _assertNotInTrustedTypesPolicy = function _assertNotInTrustedTypesPolicy2() {
      if (IN_TRUSTED_TYPES_POLICY > 0) throw typeErrorCreate('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
    };
    const _callTrustedTypesPolicy = function _callTrustedTypesPolicy2(method, value) {
      _assertNotInTrustedTypesPolicy();
      IN_TRUSTED_TYPES_POLICY++;
      try {
        return trustedTypesPolicy[method](value);
      } finally {
        IN_TRUSTED_TYPES_POLICY--;
      }
    };
    const _createTrustedHTML = function _createTrustedHTML2(html3) {
      return _callTrustedTypesPolicy("createHTML", html3);
    };
    const _createTrustedScriptURL = function _createTrustedScriptURL2(scriptUrl) {
      return _callTrustedTypesPolicy("createScriptURL", scriptUrl);
    };
    const _signOutput = function _signOutput2(html3) {
      return trustedTypesPolicy && RETURN_TRUSTED_TYPE ? _createTrustedHTML(html3) : html3;
    };
    const _getDefaultTrustedTypesPolicy = function _getDefaultTrustedTypesPolicy2() {
      if (!defaultTrustedTypesPolicyResolved) {
        defaultTrustedTypesPolicy = _createTrustedTypesPolicy(trustedTypes, currentScript);
        defaultTrustedTypesPolicyResolved = true;
      }
      return defaultTrustedTypesPolicy;
    };
    const _document = document2, implementation = _document.implementation, createNodeIterator = _document.createNodeIterator, createDocumentFragment = _document.createDocumentFragment, getElementsByTagName = _document.getElementsByTagName;
    const importNode = originalDocument.importNode;
    let hooks = _createHooksMap();
    DOMPurify.isSupported = Boolean(implementation) && typeof implementation.createDocument === "function";
    const MUSTACHE_EXPR$1 = MUSTACHE_EXPR, ERB_EXPR$1 = ERB_EXPR, TMPLIT_EXPR$1 = TMPLIT_EXPR, DATA_ATTR$1 = DATA_ATTR, ARIA_ATTR$1 = ARIA_ATTR, IS_SCRIPT_OR_DATA$1 = IS_SCRIPT_OR_DATA, ATTR_WHITESPACE$1 = ATTR_WHITESPACE, CUSTOM_ELEMENT$1 = CUSTOM_ELEMENT;
    let IS_ALLOWED_URI$1 = IS_ALLOWED_URI;
    let ALLOWED_TAGS2 = null;
    const DEFAULT_ALLOWED_TAGS = addToSet({}, [
      ...html$1,
      ...svg$1,
      ...svgFilters,
      ...mathMl$1,
      ...text
    ]);
    let ALLOWED_ATTR = null;
    const DEFAULT_ALLOWED_ATTR = addToSet({}, [
      ...html2,
      ...svg,
      ...mathMl,
      ...xml
    ]);
    let CUSTOM_ELEMENT_HANDLING = null;
    let FORBID_TAGS = null;
    let FORBID_ATTR = null;
    let extraTagCheck = null;
    let extraAttrCheck = null;
    let ALLOW_ARIA_ATTR = true;
    let ALLOW_DATA_ATTR = true;
    let ALLOW_UNKNOWN_PROTOCOLS = false;
    let ALLOW_SELF_CLOSE_IN_ATTR = true;
    let SAFE_FOR_TEMPLATES = false;
    let SAFE_FOR_XML = true;
    let WHOLE_DOCUMENT = false;
    let SET_CONFIG = false;
    let SET_CONFIG_ALLOWED_TAGS = null;
    let SET_CONFIG_ALLOWED_ATTR = null;
    let FORCE_BODY = false;
    let RETURN_DOM = false;
    let RETURN_DOM_FRAGMENT = false;
    let RETURN_TRUSTED_TYPE = false;
    let SANITIZE_DOM = true;
    let SANITIZE_NAMED_PROPS = false;
    const SANITIZE_NAMED_PROPS_PREFIX = "user-content-";
    let KEEP_CONTENT = true;
    let IN_PLACE = false;
    let SANITIZED_SHADOW_ROOTS = null;
    let USE_PROFILES = false;
    let FORBID_CONTENTS = null;
    const DEFAULT_FORBID_CONTENTS = addToSet({}, [
      "annotation-xml",
      "audio",
      "colgroup",
      "desc",
      "foreignobject",
      "head",
      "iframe",
      "math",
      "mi",
      "mn",
      "mo",
      "ms",
      "mtext",
      "noembed",
      "noframes",
      "noscript",
      "plaintext",
      "script",
      "selectedcontent",
      "style",
      "svg",
      "template",
      "thead",
      "title",
      "video",
      "xmp"
    ]);
    let DATA_URI_TAGS = null;
    const DEFAULT_DATA_URI_TAGS = addToSet({}, [
      "audio",
      "video",
      "img",
      "source",
      "image",
      "track"
    ]);
    let URI_SAFE_ATTRIBUTES = null;
    const DEFAULT_URI_SAFE_ATTRIBUTES = addToSet({}, [
      "alt",
      "class",
      "for",
      "id",
      "label",
      "name",
      "pattern",
      "placeholder",
      "role",
      "summary",
      "title",
      "value",
      "style",
      "xmlns"
    ]);
    const MATHML_NAMESPACE = "http://www.w3.org/1998/Math/MathML";
    const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
    const HTML_NAMESPACE = "http://www.w3.org/1999/xhtml";
    let NAMESPACE = HTML_NAMESPACE;
    let ALLOWED_NAMESPACES = null;
    const DEFAULT_ALLOWED_NAMESPACES = addToSet({}, [
      MATHML_NAMESPACE,
      SVG_NAMESPACE,
      HTML_NAMESPACE
    ], stringToString);
    const DEFAULT_MATHML_TEXT_INTEGRATION_POINTS = freeze(addToSet({}, [
      "mi",
      "mo",
      "mn",
      "ms",
      "mtext"
    ]));
    let MATHML_TEXT_INTEGRATION_POINTS = null;
    const DEFAULT_HTML_INTEGRATION_POINTS = freeze(addToSet({}, ["annotation-xml"]));
    let HTML_INTEGRATION_POINTS = null;
    const DEFAULT_CUSTOM_ELEMENT_HANDLING = freeze(create(null));
    const COMMON_SVG_AND_HTML_ELEMENTS = addToSet({}, [
      "title",
      "style",
      "font",
      "a",
      "script"
    ]);
    let PARSER_MEDIA_TYPE = null;
    const SUPPORTED_PARSER_MEDIA_TYPES = ["application/xhtml+xml", "text/html"];
    const DEFAULT_PARSER_MEDIA_TYPE = "text/html";
    let transformCaseFunc = null;
    let CONFIG = null;
    let ACTIVE_CONFIG = null;
    const formElement = document2.createElement("form");
    const isRegexOrFunction = function isRegexOrFunction2(testValue) {
      return testValue instanceof RegExp || testValue instanceof Function;
    };
    const _parseConfig = function _parseConfig2() {
      let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      if (!cfg || typeof cfg !== "object") cfg = {};
      cfg = clone(cfg);
      PARSER_MEDIA_TYPE = SUPPORTED_PARSER_MEDIA_TYPES.indexOf(cfg.PARSER_MEDIA_TYPE) === -1 ? DEFAULT_PARSER_MEDIA_TYPE : cfg.PARSER_MEDIA_TYPE;
      transformCaseFunc = PARSER_MEDIA_TYPE === "application/xhtml+xml" ? stringToString : stringToLowerCase;
      ALLOWED_TAGS2 = _resolveSetOption(cfg, "ALLOWED_TAGS", DEFAULT_ALLOWED_TAGS, { transform: transformCaseFunc });
      ALLOWED_ATTR = _resolveSetOption(cfg, "ALLOWED_ATTR", DEFAULT_ALLOWED_ATTR, { transform: transformCaseFunc });
      ALLOWED_NAMESPACES = _resolveSetOption(cfg, "ALLOWED_NAMESPACES", DEFAULT_ALLOWED_NAMESPACES, { transform: stringToString });
      URI_SAFE_ATTRIBUTES = _resolveSetOption(cfg, "ADD_URI_SAFE_ATTR", DEFAULT_URI_SAFE_ATTRIBUTES, {
        transform: transformCaseFunc,
        base: DEFAULT_URI_SAFE_ATTRIBUTES
      });
      DATA_URI_TAGS = _resolveSetOption(cfg, "ADD_DATA_URI_TAGS", DEFAULT_DATA_URI_TAGS, {
        transform: transformCaseFunc,
        base: DEFAULT_DATA_URI_TAGS
      });
      FORBID_CONTENTS = _resolveSetOption(cfg, "FORBID_CONTENTS", DEFAULT_FORBID_CONTENTS, { transform: transformCaseFunc });
      FORBID_TAGS = _resolveSetOption(cfg, "FORBID_TAGS", create(null), { transform: transformCaseFunc });
      FORBID_ATTR = _resolveSetOption(cfg, "FORBID_ATTR", create(null), { transform: transformCaseFunc });
      USE_PROFILES = objectHasOwnProperty(cfg, "USE_PROFILES") ? cfg.USE_PROFILES && typeof cfg.USE_PROFILES === "object" ? clone(cfg.USE_PROFILES) : cfg.USE_PROFILES : false;
      ALLOW_ARIA_ATTR = cfg.ALLOW_ARIA_ATTR !== false;
      ALLOW_DATA_ATTR = cfg.ALLOW_DATA_ATTR !== false;
      ALLOW_UNKNOWN_PROTOCOLS = cfg.ALLOW_UNKNOWN_PROTOCOLS || false;
      ALLOW_SELF_CLOSE_IN_ATTR = cfg.ALLOW_SELF_CLOSE_IN_ATTR !== false;
      SAFE_FOR_TEMPLATES = cfg.SAFE_FOR_TEMPLATES || false;
      SAFE_FOR_XML = cfg.SAFE_FOR_XML !== false;
      WHOLE_DOCUMENT = cfg.WHOLE_DOCUMENT || false;
      RETURN_DOM = cfg.RETURN_DOM || false;
      RETURN_DOM_FRAGMENT = cfg.RETURN_DOM_FRAGMENT || false;
      RETURN_TRUSTED_TYPE = cfg.RETURN_TRUSTED_TYPE || false;
      FORCE_BODY = cfg.FORCE_BODY || false;
      SANITIZE_DOM = cfg.SANITIZE_DOM !== false;
      SANITIZE_NAMED_PROPS = cfg.SANITIZE_NAMED_PROPS || false;
      KEEP_CONTENT = cfg.KEEP_CONTENT !== false;
      IN_PLACE = cfg.IN_PLACE || false;
      IS_ALLOWED_URI$1 = isRegex(cfg.ALLOWED_URI_REGEXP) ? cfg.ALLOWED_URI_REGEXP : IS_ALLOWED_URI;
      NAMESPACE = typeof cfg.NAMESPACE === "string" ? cfg.NAMESPACE : HTML_NAMESPACE;
      MATHML_TEXT_INTEGRATION_POINTS = _resolveObjectOption(cfg, "MATHML_TEXT_INTEGRATION_POINTS", DEFAULT_MATHML_TEXT_INTEGRATION_POINTS);
      HTML_INTEGRATION_POINTS = _resolveObjectOption(cfg, "HTML_INTEGRATION_POINTS", DEFAULT_HTML_INTEGRATION_POINTS);
      const customElementHandling = _resolveObjectOption(cfg, "CUSTOM_ELEMENT_HANDLING", DEFAULT_CUSTOM_ELEMENT_HANDLING);
      CUSTOM_ELEMENT_HANDLING = create(null);
      if (objectHasOwnProperty(customElementHandling, "tagNameCheck") && isRegexOrFunction(customElementHandling.tagNameCheck)) CUSTOM_ELEMENT_HANDLING.tagNameCheck = customElementHandling.tagNameCheck;
      if (objectHasOwnProperty(customElementHandling, "attributeNameCheck") && isRegexOrFunction(customElementHandling.attributeNameCheck)) CUSTOM_ELEMENT_HANDLING.attributeNameCheck = customElementHandling.attributeNameCheck;
      if (objectHasOwnProperty(customElementHandling, "allowCustomizedBuiltInElements") && typeof customElementHandling.allowCustomizedBuiltInElements === "boolean") CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements = customElementHandling.allowCustomizedBuiltInElements;
      seal(CUSTOM_ELEMENT_HANDLING);
      if (SAFE_FOR_TEMPLATES) ALLOW_DATA_ATTR = false;
      if (RETURN_DOM_FRAGMENT) RETURN_DOM = true;
      if (USE_PROFILES) {
        if ((objectHasOwnProperty(cfg, "ALLOWED_TAGS") || objectHasOwnProperty(cfg, "ALLOWED_ATTR")) && typeof console !== "undefined" && typeof console.warn === "function") console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.");
        ALLOWED_TAGS2 = addToSet({}, text);
        ALLOWED_ATTR = create(null);
        if (USE_PROFILES.html === true) {
          addToSet(ALLOWED_TAGS2, html$1);
          addToSet(ALLOWED_ATTR, html2);
        }
        if (USE_PROFILES.svg === true) {
          addToSet(ALLOWED_TAGS2, svg$1);
          addToSet(ALLOWED_ATTR, svg);
          addToSet(ALLOWED_ATTR, xml);
        }
        if (USE_PROFILES.svgFilters === true) {
          addToSet(ALLOWED_TAGS2, svgFilters);
          addToSet(ALLOWED_ATTR, svg);
          addToSet(ALLOWED_ATTR, xml);
        }
        if (USE_PROFILES.mathMl === true) {
          addToSet(ALLOWED_TAGS2, mathMl$1);
          addToSet(ALLOWED_ATTR, mathMl);
          addToSet(ALLOWED_ATTR, xml);
        }
      }
      extraTagCheck = null;
      extraAttrCheck = null;
      if (objectHasOwnProperty(cfg, "ADD_TAGS")) {
        if (typeof cfg.ADD_TAGS === "function") extraTagCheck = cfg.ADD_TAGS;
        else if (arrayIsArray(cfg.ADD_TAGS)) {
          if (ALLOWED_TAGS2 === DEFAULT_ALLOWED_TAGS) ALLOWED_TAGS2 = cloneSet(ALLOWED_TAGS2);
          addToSet(ALLOWED_TAGS2, cfg.ADD_TAGS, transformCaseFunc);
        }
      }
      if (objectHasOwnProperty(cfg, "ADD_ATTR")) {
        if (typeof cfg.ADD_ATTR === "function") extraAttrCheck = cfg.ADD_ATTR;
        else if (arrayIsArray(cfg.ADD_ATTR)) {
          if (ALLOWED_ATTR === DEFAULT_ALLOWED_ATTR) ALLOWED_ATTR = cloneSet(ALLOWED_ATTR);
          addToSet(ALLOWED_ATTR, cfg.ADD_ATTR, transformCaseFunc);
        }
      }
      if (objectHasOwnProperty(cfg, "ADD_FORBID_CONTENTS") && arrayIsArray(cfg.ADD_FORBID_CONTENTS)) {
        if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = cloneSet(FORBID_CONTENTS);
        addToSet(FORBID_CONTENTS, cfg.ADD_FORBID_CONTENTS, transformCaseFunc);
      }
      if (KEEP_CONTENT) ALLOWED_TAGS2["#text"] = true;
      if (WHOLE_DOCUMENT) addToSet(ALLOWED_TAGS2, [
        "html",
        "head",
        "body"
      ]);
      if (ALLOWED_TAGS2.table) {
        ALLOWED_TAGS2.tbody = true;
        delete FORBID_TAGS.tbody;
      }
      if (cfg.TRUSTED_TYPES_POLICY) {
        if (typeof cfg.TRUSTED_TYPES_POLICY.createHTML !== "function") throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
        if (typeof cfg.TRUSTED_TYPES_POLICY.createScriptURL !== "function") throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
        const previousTrustedTypesPolicy = trustedTypesPolicy;
        trustedTypesPolicy = cfg.TRUSTED_TYPES_POLICY;
        try {
          emptyHTML = _createTrustedHTML("");
        } catch (error) {
          trustedTypesPolicy = previousTrustedTypesPolicy;
          throw error;
        }
      } else if (cfg.TRUSTED_TYPES_POLICY === null) {
        trustedTypesPolicy = void 0;
        emptyHTML = "";
      } else {
        if (trustedTypesPolicy === void 0) trustedTypesPolicy = _getDefaultTrustedTypesPolicy();
        if (trustedTypesPolicy && typeof emptyHTML === "string") emptyHTML = _createTrustedHTML("");
      }
      CONFIG = freeze(cfg);
    };
    const ALL_SVG_TAGS = addToSet({}, [
      ...svg$1,
      ...svgFilters,
      ...svgDisallowed
    ]);
    const ALL_MATHML_TAGS = addToSet({}, [...mathMl$1, ...mathMlDisallowed]);
    const _checkSvgNamespace = function _checkSvgNamespace2(tagName, parentNamespace, parentTagName) {
      if (parentNamespace === HTML_NAMESPACE) return tagName === "svg";
      if (parentNamespace === MATHML_NAMESPACE) return tagName === "svg" && (parentTagName === "annotation-xml" || MATHML_TEXT_INTEGRATION_POINTS[parentTagName]);
      return Boolean(ALL_SVG_TAGS[tagName]);
    };
    const _checkMathMlNamespace = function _checkMathMlNamespace2(tagName, parentNamespace, parentTagName) {
      if (parentNamespace === HTML_NAMESPACE) return tagName === "math";
      if (parentNamespace === SVG_NAMESPACE) return tagName === "math" && HTML_INTEGRATION_POINTS[parentTagName];
      return Boolean(ALL_MATHML_TAGS[tagName]);
    };
    const _checkHtmlNamespace = function _checkHtmlNamespace2(tagName, parentNamespace, parentTagName) {
      if (parentNamespace === SVG_NAMESPACE && !HTML_INTEGRATION_POINTS[parentTagName]) return false;
      if (parentNamespace === MATHML_NAMESPACE && !MATHML_TEXT_INTEGRATION_POINTS[parentTagName]) return false;
      return !ALL_MATHML_TAGS[tagName] && (COMMON_SVG_AND_HTML_ELEMENTS[tagName] || !ALL_SVG_TAGS[tagName]);
    };
    const _checkValidNamespace = function _checkValidNamespace2(element) {
      const elementNamespace = _readNamespaceURI(element);
      const tagName = stringToLowerCase(_readNodeName(element));
      const parentNode = getParentNode(element);
      let parentNamespace = NAMESPACE;
      let parentTagName = "template";
      if (parentNode && _readNodeType(parentNode) === NODE_TYPE.element) {
        parentNamespace = _readNamespaceURI(parentNode);
        parentTagName = stringToLowerCase(_readNodeName(parentNode));
      }
      if (!ALLOWED_NAMESPACES[elementNamespace]) return false;
      if (elementNamespace === SVG_NAMESPACE) return _checkSvgNamespace(tagName, parentNamespace, parentTagName);
      if (elementNamespace === MATHML_NAMESPACE) return _checkMathMlNamespace(tagName, parentNamespace, parentTagName);
      if (elementNamespace === HTML_NAMESPACE) return _checkHtmlNamespace(tagName, parentNamespace, parentTagName);
      return PARSER_MEDIA_TYPE === "application/xhtml+xml";
    };
    const _forceRemove = function _forceRemove2(node) {
      arrayPush(DOMPurify.removed, { element: node });
      inPlaceTree.unmarkVisited(node);
      const parentNode = node ? getParentNode(node) : null;
      if (!parentNode) throw typeErrorCreate("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
      removeChild(parentNode, node);
    };
    const _stripAttributeNode = function _stripAttributeNode2(element, attribute, name) {
      try {
        removeAttributeNode(element, attribute);
      } catch (_) {
        try {
          element.removeAttribute(name);
        } catch (_2) {
        }
      }
    };
    const _removeAttribute = function _removeAttribute2(name, element, attr) {
      if (!attr) try {
        attr = element.getAttributeNode(name);
      } catch (_) {
        attr = null;
      }
      arrayPush(DOMPurify.removed, {
        attribute: attr || null,
        from: element
      });
      if (attr) _stripAttributeNode(element, attr, name);
      else try {
        element.removeAttribute(name);
      } catch (_) {
      }
      if (name === "is") {
        if (RETURN_DOM || RETURN_DOM_FRAGMENT) try {
          _forceRemove(element);
        } catch (_) {
        }
        else try {
          element.setAttribute(name, "");
        } catch (_) {
        }
      }
    };
    const _isPatchLinkageAttribute = function _isPatchLinkageAttribute2(lcName, lcTag) {
      if (!SAFE_FOR_XML) return false;
      if (lcName === "patchsrc") return true;
      return lcName === "for" && lcTag !== "label" && lcTag !== "output";
    };
    const inPlaceTree = createInPlaceSanitizer({
      getAttributes,
      getChildNodes,
      getParentNode,
      getShadowRoot,
      removeChild,
      MutationObserver: MutationObserver2,
      readNodeType: _readNodeType,
      readNodeName: _readNodeName,
      isDocumentFragment: (value) => _isDocumentFragment(value),
      stripAttributeNode: _stripAttributeNode,
      isPatchLinkageAttribute: _isPatchLinkageAttribute,
      transformCase: (name) => transformCaseFunc(name),
      isAllowedAttribute: (name) => Boolean(ALLOWED_ATTR[transformCaseFunc(name)]),
      isSafeForXml: () => SAFE_FOR_XML,
      getRemoved: () => DOMPurify.removed,
      createNodeIterator: (root2) => _createNodeIterator(root2),
      sanitizeNode(node, root2) {
        _sanitizeNode(node, root2);
      },
      runShadowNodeHooks(node) {
        _executeHooks(hooks.uponSanitizeShadowNode, node, null);
      }
    });
    const _removeForceBodyMarker = function _removeForceBodyMarker2(body) {
      const marker = getChildNodes(body)[0];
      if (marker && stringToLowerCase(_readNodeName(marker)) === "remove") _forceRemove(marker);
    };
    const _initDocument = function _initDocument2(dirty) {
      let doc = null;
      let leadingWhitespace = null;
      if (FORCE_BODY) dirty = "<remove></remove>" + dirty;
      else {
        const matches = stringMatch(dirty, LEADING_WHITESPACE);
        leadingWhitespace = matches && matches[0];
      }
      if (PARSER_MEDIA_TYPE === "application/xhtml+xml" && NAMESPACE === HTML_NAMESPACE) dirty = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + dirty + "</body></html>";
      const dirtyPayload = trustedTypesPolicy ? _createTrustedHTML(dirty) : dirty;
      if (NAMESPACE === HTML_NAMESPACE) try {
        doc = new DOMParser().parseFromString(dirtyPayload, PARSER_MEDIA_TYPE);
      } catch (_) {
      }
      if (!doc || !doc.documentElement) {
        doc = implementation.createDocument(NAMESPACE, "template", null);
        try {
          doc.documentElement.innerHTML = dirtyPayload;
        } catch (_) {
        }
      }
      const body = doc.body || doc.documentElement;
      if (FORCE_BODY) _removeForceBodyMarker(body);
      if (dirty && leadingWhitespace) body.insertBefore(document2.createTextNode(leadingWhitespace), body.childNodes[0] || null);
      if (NAMESPACE === HTML_NAMESPACE) return getElementsByTagName.call(doc, WHOLE_DOCUMENT ? "html" : "body")[0];
      return WHOLE_DOCUMENT ? doc.documentElement : body;
    };
    const _createNodeIterator = function _createNodeIterator2(root2) {
      let characterDataOnly = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
      const doc = getOwnerDocument ? getOwnerDocument(root2) : root2.ownerDocument;
      return createNodeIterator.call(doc || root2, root2, (characterDataOnly ? 0 : NodeFilter2.SHOW_ELEMENT) | NodeFilter2.SHOW_COMMENT | NodeFilter2.SHOW_TEXT | NodeFilter2.SHOW_PROCESSING_INSTRUCTION | NodeFilter2.SHOW_CDATA_SECTION, null);
    };
    const _stripTemplateExpressions = function _stripTemplateExpressions2(value) {
      value = stringReplace(value, MUSTACHE_EXPR$1, " ");
      value = stringReplace(value, ERB_EXPR$1, " ");
      value = stringReplace(value, TMPLIT_EXPR$1, " ");
      return value;
    };
    const _scrubTemplateExpressions2 = function _scrubTemplateExpressions(node) {
      var _node$querySelectorAl;
      _scrubOwnCharacterData(node);
      const templates = (_node$querySelectorAl = node.querySelectorAll) === null || _node$querySelectorAl === void 0 ? void 0 : _node$querySelectorAl.call(node, "template");
      if (templates) arrayForEach(templates, (tmpl) => {
        if (_isDocumentFragment(tmpl.content)) _scrubTemplateExpressions2(tmpl.content);
      });
    };
    const TABLE_STRUCTURE = "table,tbody,thead,tfoot,tr,colgroup";
    const TABLE_REORDERING_PARTS = "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr";
    const TABLE_CONTENT = addToSet({}, [
      "caption",
      "colgroup",
      "col",
      "thead",
      "tbody",
      "tfoot",
      "tr",
      "td",
      "th",
      "style",
      "script",
      "template"
    ]);
    const _fosterTableContent = function _fosterTableContent2(root2) {
      var _root$querySelectorAl;
      if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return;
      const structures = (_root$querySelectorAl = root2.querySelectorAll) === null || _root$querySelectorAl === void 0 ? void 0 : _root$querySelectorAl.call(root2, TABLE_STRUCTURE);
      if (!structures || structures.length === 0) return;
      arrayForEach(structures, (structure) => {
        arrayForEach(arraySlice(getChildNodes(structure)), (child) => {
          const nodeType = _readNodeType(child);
          if (!(nodeType === NODE_TYPE.text ? regExpTest(NON_WHITESPACE, child.data) : nodeType === NODE_TYPE.element && !TABLE_CONTENT[stringToLowerCase(_readNodeName(child))])) return;
          let table = structure;
          while (table && stringToLowerCase(_readNodeName(table)) !== "table") table = table === root2 ? null : getParentNode(table);
          const tableParent = table && table !== root2 ? getParentNode(table) : null;
          if (tableParent) try {
            tableParent.insertBefore(child, table);
          } catch (_) {
          }
        });
      });
    };
    const _tablePartReorders = function _tablePartReorders2(root2) {
      var _root$querySelectorAl2;
      if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return false;
      const parts = (_root$querySelectorAl2 = root2.querySelectorAll) === null || _root$querySelectorAl2 === void 0 ? void 0 : _root$querySelectorAl2.call(root2, TABLE_REORDERING_PARTS);
      if (!parts || parts.length === 0) return false;
      let reorders = false;
      arrayForEach(parts, (part) => {
        if (reorders) return;
        const parent = getParentNode(part);
        const nearest = parent && _readNodeType(parent) === NODE_TYPE.element ? closest(parent, "table,caption,td,th") : null;
        if (nearest && stringToLowerCase(_readNodeName(nearest)) !== "table") reorders = true;
      });
      return reorders;
    };
    const MARKER_TAIL_CHARS = "{}%$<";
    const MARKER_HEAD_CHARS = "{}%>";
    const _mayFormMarker = function _mayFormMarker2(trailing, leading) {
      return stringIndexOf(trailing, "{") !== -1 && stringIndexOf(leading, "{") !== -1 || stringIndexOf(trailing, "}") !== -1 && stringIndexOf(leading, "}") !== -1 || stringIndexOf(trailing, "$") !== -1 && stringIndexOf(leading, "{") !== -1 || stringIndexOf(trailing, "<") !== -1 && stringIndexOf(leading, "%") !== -1 || stringIndexOf(trailing, "%") !== -1 && stringIndexOf(leading, ">") !== -1;
    };
    const _scrubOwnCharacterData = function _scrubOwnCharacterData2(node) {
      _fosterTableContent(node);
      node.normalize();
      const walker = _createNodeIterator(node, true);
      let previousText = null;
      const trailingHalfNodes = [];
      let trailingChars = "";
      let leadingChars = "";
      let currentNode = walker.nextNode();
      while (currentNode) {
        let data = currentNode.data;
        if (regExpTest(NUL, data)) {
          data = stringReplace(data, NUL, "");
          currentNode.data = data;
        }
        if (regExpTest(TMPL_MARKER, data)) {
          data = _stripTemplateExpressions(data);
          currentNode.data = data;
        }
        if (data && _readNodeType(currentNode) === NODE_TYPE.text) {
          const first = data[0];
          const last = data.slice(-1);
          if (stringIndexOf(MARKER_TAIL_CHARS, last) !== -1) {
            trailingChars += last;
            arrayPush(trailingHalfNodes, currentNode);
          }
          if (stringIndexOf(MARKER_HEAD_CHARS, first) !== -1) leadingChars += first;
          if (previousText) {
            const tail = previousText.data;
            const boundary = tail[tail.length - 1] + data[0];
            if (regExpTest(TMPL_MARKER, boundary)) previousText.data = _stripTemplateExpressions(tail + data[0]);
          }
          previousText = currentNode;
        }
        currentNode = walker.nextNode();
      }
      if (_mayFormMarker(trailingChars, leadingChars) && _tablePartReorders(node)) arrayForEach(trailingHalfNodes, (textNode) => {
        textNode.data = stringReplace(textNode.data, TMPL_MARKER_TRAILING, "");
      });
    };
    const _isClobbered = function _isClobbered2(element) {
      const realTagName = getNodeName ? getNodeName(element) : null;
      if (typeof realTagName !== "string") return false;
      if (transformCaseFunc(realTagName) !== "form") return false;
      return typeof element.nodeName !== "string" || typeof element.textContent !== "string" || typeof element.removeChild !== "function" || element.attributes !== getAttributes(element) || typeof element.removeAttribute !== "function" || typeof element.removeAttributeNode !== "function" || typeof element.getAttributeNode !== "function" || typeof element.setAttribute !== "function" || typeof element.namespaceURI !== "string" || typeof element.insertBefore !== "function" || typeof element.hasChildNodes !== "function" || element.nodeType !== getNodeType(element) || element.childNodes !== getChildNodes(element);
    };
    const _nodeTypeOf = function _nodeTypeOf2(value) {
      if (!getNodeType || typeof value !== "object" || value === null) return null;
      try {
        const nodeType = getNodeType(value);
        return typeof nodeType === "number" ? nodeType : null;
      } catch (_) {
        return null;
      }
    };
    const _isDocumentFragment = function _isDocumentFragment2(value) {
      return _nodeTypeOf(value) === NODE_TYPE.documentFragment;
    };
    const _isNode = function _isNode2(value) {
      return _nodeTypeOf(value) !== null;
    };
    function _executeHooks(hooks2, currentNode, data) {
      if (hooks2.length === 0) return;
      arrayForEach(hooks2, (hook) => {
        hook.call(DOMPurify, currentNode, data, CONFIG);
      });
    }
    const _isMalformedElement = function _isMalformedElement2(currentNode, tagName) {
      const isVoid2 = Boolean(VOID_ELEMENTS[tagName]);
      const literal = Boolean(LITERAL_TEXT_ELEMENTS[tagName]);
      if (!isVoid2 && !literal && !ESCAPABLE_TEXT_ELEMENTS[tagName]) return false;
      if (_readNamespaceURI(currentNode) !== HTML_NAMESPACE) return false;
      if (isVoid2) return currentNode.hasChildNodes();
      if (_isNode(currentNode.firstElementChild)) return true;
      return literal && typeof currentNode.textContent === "string" && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent);
    };
    const _isUnsafeNode = function _isUnsafeNode2(currentNode, tagName, nodeType, root2) {
      if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && !(tagName === "body" && getParentNode(currentNode) === root2) && currentNode.hasChildNodes() && !_isNode(currentNode.firstElementChild) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.innerHTML)) return true;
      if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && _isMalformedElement(currentNode, tagName)) return true;
      if (nodeType === NODE_TYPE.processingInstruction) return true;
      if (SAFE_FOR_XML && nodeType === NODE_TYPE.comment && regExpTest(COMMENT_UNSAFE, currentNode.data)) return true;
      return false;
    };
    const _matchesNameCheck = function _matchesNameCheck2(check, name) {
      if (check instanceof RegExp) return regExpTest(check, name);
      if (check instanceof Function) {
        for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
        return Boolean(check(name, ...args));
      }
      return false;
    };
    const _sanitizeDisallowedNode = function _sanitizeDisallowedNode2(currentNode, tagName, root2) {
      if (!FORBID_TAGS[tagName] && _isBasicCustomElement(tagName) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, tagName)) return false;
      if (KEEP_CONTENT && !FORBID_CONTENTS[tagName] && !FORBID_CONTENTS[stringToLowerCase(tagName)]) {
        const parentNode = getParentNode(currentNode);
        const childNodes = getChildNodes(currentNode);
        if (childNodes && parentNode && currentNode !== root2) {
          const childCount = childNodes.length;
          for (let i = childCount - 1; i >= 0; --i) parentNode.insertBefore(childNodes[i], getNextSibling(currentNode));
        }
      }
      _forceRemove(currentNode);
      return true;
    };
    const _forkSharedAllowlist = function _forkSharedAllowlist2(hookList, set, defaultSet, setConfigSet) {
      if (hookList.length === 0) return set;
      return set === defaultSet || set === setConfigSet ? cloneSet(set) : set;
    };
    const _handleHookDetachedNode = function _handleHookDetachedNode2(currentNode, root2) {
      if (currentNode === root2 || getParentNode(currentNode) !== null) return false;
      if (IN_PLACE) inPlaceTree.neutralizeSubtree(currentNode);
      inPlaceTree.unmarkVisited(currentNode);
      return true;
    };
    const _sanitizeElements = function _sanitizeElements2(currentNode, root2) {
      inPlaceTree.markVisited(currentNode);
      _executeHooks(hooks.beforeSanitizeElements, currentNode, null);
      if (_handleHookDetachedNode(currentNode, root2)) return true;
      if (_isClobbered(currentNode)) {
        _forceRemove(currentNode);
        return true;
      }
      const tagName = transformCaseFunc(_readNodeName(currentNode));
      const nodeType = _readNodeType(currentNode);
      ALLOWED_TAGS2 = _forkSharedAllowlist(hooks.uponSanitizeElement, ALLOWED_TAGS2, DEFAULT_ALLOWED_TAGS, SET_CONFIG_ALLOWED_TAGS);
      _executeHooks(hooks.uponSanitizeElement, currentNode, {
        tagName,
        allowedTags: ALLOWED_TAGS2
      });
      if (_handleHookDetachedNode(currentNode, root2)) return true;
      if (_isUnsafeNode(currentNode, tagName, nodeType, root2)) {
        _forceRemove(currentNode);
        return true;
      }
      if ((FORBID_TAGS[tagName] || !ALLOWED_TAGS2[tagName] && !(extraTagCheck && extraTagCheck(tagName))) && _sanitizeDisallowedNode(currentNode, tagName, root2)) return true;
      if (nodeType === NODE_TYPE.element && !_checkValidNamespace(currentNode)) {
        _forceRemove(currentNode);
        return true;
      }
      if ((tagName === "noscript" || tagName === "noembed" || tagName === "noframes") && regExpTest(FALLBACK_TAG_CLOSE, currentNode.innerHTML)) {
        _forceRemove(currentNode);
        return true;
      }
      if (SAFE_FOR_TEMPLATES && nodeType === NODE_TYPE.text) {
        const text2 = currentNode.textContent;
        const content = _stripTemplateExpressions(text2);
        if (text2 !== content) {
          arrayPush(DOMPurify.removed, { element: currentNode.cloneNode() });
          currentNode.textContent = content;
        }
      }
      _executeHooks(hooks.afterSanitizeElements, currentNode, null);
      return _handleHookDetachedNode(currentNode, root2);
    };
    const _isValidAttribute = function _isValidAttribute2(lcTag, lcName, value) {
      if (FORBID_ATTR[lcName]) return false;
      if (_isPatchLinkageAttribute(lcName, lcTag)) return false;
      if (SANITIZE_DOM && (lcName === "id" || lcName === "name") && (value in document2 || value in formElement)) return false;
      if (ALLOW_DATA_ATTR && regExpTest(DATA_ATTR$1, lcName)) return true;
      if (ALLOW_ARIA_ATTR && regExpTest(ARIA_ATTR$1, lcName)) return true;
      if (!(ALLOWED_ATTR[lcName] || extraAttrCheck && extraAttrCheck(lcName, lcTag))) return _isBasicCustomElement(lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.attributeNameCheck, lcName, lcTag) || lcName === "is" && CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, value);
      if (URI_SAFE_ATTRIBUTES[lcName]) return true;
      const compactValue = stringReplace(value, ATTR_WHITESPACE$1, "");
      if (regExpTest(IS_ALLOWED_URI$1, compactValue)) return true;
      if ((lcName === "src" || lcName === "xlink:href" || lcName === "href") && lcTag !== "script" && stringIndexOf(value, "data:") === 0 && DATA_URI_TAGS[lcTag]) return true;
      if (ALLOW_UNKNOWN_PROTOCOLS && !regExpTest(IS_SCRIPT_OR_DATA$1, compactValue)) return true;
      return !value;
    };
    const RESERVED_CUSTOM_ELEMENT_NAMES = addToSet({}, [
      "annotation-xml",
      "color-profile",
      "font-face",
      "font-face-format",
      "font-face-name",
      "font-face-src",
      "font-face-uri",
      "missing-glyph"
    ]);
    const _isBasicCustomElement = function _isBasicCustomElement2(tagName) {
      return !RESERVED_CUSTOM_ELEMENT_NAMES[stringToLowerCase(tagName)] && regExpTest(CUSTOM_ELEMENT$1, tagName);
    };
    const _applyTrustedTypesToAttribute = function _applyTrustedTypesToAttribute2(lcTag, lcName, namespaceURI, value) {
      if (trustedTypesPolicy && typeof trustedTypes === "object" && typeof trustedTypes.getAttributeType === "function" && !namespaceURI) switch (trustedTypes.getAttributeType(lcTag, lcName)) {
        case "TrustedHTML":
          return _createTrustedHTML(value);
        case "TrustedScriptURL":
          return _createTrustedScriptURL(value);
      }
      return value;
    };
    const _setAttributeValue = function _setAttributeValue2(currentNode, name, namespaceURI, value) {
      try {
        if (namespaceURI) currentNode.setAttributeNS(namespaceURI, name, value);
        else currentNode.setAttribute(name, value);
        if (_isClobbered(currentNode)) {
          _forceRemove(currentNode);
          return false;
        }
        return true;
      } catch (_) {
        _removeAttribute(name, currentNode);
        return false;
      }
    };
    const _isUnsafeAttributeValue = function _isUnsafeAttributeValue2(name, value) {
      if (SAFE_FOR_XML && regExpTest(ATTR_VALUE_BREAKOUT, value)) return true;
      return stringToLowerCase(name) === "attributename" && stringIndexOf(value, "href") !== -1;
    };
    const _sanitizeAttributes = function _sanitizeAttributes2(currentNode, root2) {
      _executeHooks(hooks.beforeSanitizeAttributes, currentNode, null);
      if (_handleHookDetachedNode(currentNode, root2)) return;
      const attributes = _readAttributes(currentNode);
      if (!attributes || _isClobbered(currentNode)) return;
      ALLOWED_ATTR = _forkSharedAllowlist(hooks.uponSanitizeAttribute, ALLOWED_ATTR, DEFAULT_ALLOWED_ATTR, SET_CONFIG_ALLOWED_ATTR);
      const hookEvent = {
        attrName: "",
        attrValue: "",
        keepAttr: true,
        allowedAttributes: ALLOWED_ATTR,
        forceKeepAttr: void 0
      };
      let l = attributes.length;
      const lcTag = transformCaseFunc(_readNodeName(currentNode));
      while (l--) {
        const attr = attributes[l];
        if (!attr) continue;
        const name = attr.name, namespaceURI = attr.namespaceURI, attrValue = attr.value;
        const lcName = transformCaseFunc(name);
        const initValue = attrValue;
        let value = name === "value" ? initValue : stringTrim(initValue);
        let recreatedNamedProp = false;
        hookEvent.attrName = lcName;
        hookEvent.attrValue = value;
        hookEvent.keepAttr = true;
        hookEvent.forceKeepAttr = void 0;
        _executeHooks(hooks.uponSanitizeAttribute, currentNode, hookEvent);
        value = hookEvent.attrValue;
        if (SANITIZE_NAMED_PROPS && (lcName === "id" || lcName === "name") && stringIndexOf(value, SANITIZE_NAMED_PROPS_PREFIX) !== 0) {
          _removeAttribute(name, currentNode, attr);
          value = SANITIZE_NAMED_PROPS_PREFIX + value;
          recreatedNamedProp = true;
        }
        if (_isUnsafeAttributeValue(name, value)) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        if (hookEvent.forceKeepAttr) continue;
        if (!hookEvent.keepAttr) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        if (!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value)) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        if (SAFE_FOR_TEMPLATES) value = _stripTemplateExpressions(value);
        if (!_isValidAttribute(lcTag, lcName, value)) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        value = _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value);
        if (value !== initValue) {
          if (_setAttributeValue(currentNode, name, namespaceURI, value) && recreatedNamedProp) arrayPop(DOMPurify.removed);
        }
      }
      _executeHooks(hooks.afterSanitizeAttributes, currentNode, null);
      _handleHookDetachedNode(currentNode, root2);
    };
    const _sanitizeNode = function _sanitizeNode2(node, root2) {
      _sanitizeElements(node, root2);
      _sanitizeAttributes(node, root2);
      if (_isDocumentFragment(node.content)) _sanitizeShadowDOM2(node.content);
    };
    const _sanitizeMirrorCopies = function _sanitizeMirrorCopies2(root2) {
      var _root$querySelectorAl3;
      if (!ALLOWED_TAGS2.selectedcontent && !extraTagCheck) return;
      const mirrors = (_root$querySelectorAl3 = root2.querySelectorAll) === null || _root$querySelectorAl3 === void 0 ? void 0 : _root$querySelectorAl3.call(root2, "selectedcontent");
      if (!mirrors || mirrors.length === 0) return;
      arrayForEach(arraySlice(mirrors), (mirror) => {
        const iterator = _createNodeIterator(mirror);
        let node = iterator.nextNode();
        while (node = iterator.nextNode()) _sanitizeNode(node, mirror);
      });
    };
    const _isSanitizedShadowRoot = function _isSanitizedShadowRoot2(shadowRoot) {
      return SANITIZED_SHADOW_ROOTS !== null && setHas(SANITIZED_SHADOW_ROOTS, shadowRoot);
    };
    const _sanitizeShadowDOM2 = function _sanitizeShadowDOM(fragment) {
      if (SANITIZED_SHADOW_ROOTS) setAdd(SANITIZED_SHADOW_ROOTS, fragment);
      let shadowNode = null;
      const shadowIterator = _createNodeIterator(fragment);
      _executeHooks(hooks.beforeSanitizeShadowDOM, fragment, null);
      while (shadowNode = shadowIterator.nextNode()) {
        _executeHooks(hooks.uponSanitizeShadowNode, shadowNode, null);
        _sanitizeNode(shadowNode, fragment);
        if (_readNodeType(shadowNode) === NODE_TYPE.element) {
          const innerSr = getShadowRoot(shadowNode);
          if (_isDocumentFragment(innerSr) && !_isSanitizedShadowRoot(innerSr)) {
            _sanitizeAttachedShadowRoots(innerSr);
            _sanitizeShadowDOM2(innerSr);
          }
        }
      }
      _sanitizeMirrorCopies(fragment);
      if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(fragment);
      _executeHooks(hooks.afterSanitizeShadowDOM, fragment, null);
    };
    const _sanitizeAttachedShadowRoots = function _sanitizeAttachedShadowRoots2(root2) {
      const stack = [{
        node: root2,
        shadow: null
      }];
      while (stack.length > 0) {
        const item = stack.pop();
        if (item.shadow) {
          if (!_isSanitizedShadowRoot(item.shadow)) _sanitizeShadowDOM2(item.shadow);
          continue;
        }
        const node = item.node;
        const isElement = _readNodeType(node) === NODE_TYPE.element;
        const childNodes = getChildNodes(node);
        if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push({
          node: childNodes[i],
          shadow: null
        });
        if (isElement) {
          const rootName = getNodeName ? getNodeName(node) : null;
          if (typeof rootName === "string" && transformCaseFunc(rootName) === "template") {
            const content = node.content;
            if (_isDocumentFragment(content)) stack.push({
              node: content,
              shadow: null
            });
          }
        }
        if (isElement) {
          const sr = getShadowRoot(node);
          if (_isDocumentFragment(sr)) stack.push({
            node: null,
            shadow: sr
          }, {
            node: sr,
            shadow: null
          });
        }
      }
    };
    const _sanitize = function _sanitize2(dirty) {
      let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      let body = null;
      let importedNode = null;
      let currentNode = null;
      let returnNode = null;
      if (!dirty) dirty = "";
      if (typeof dirty !== "string" && !_isNode(dirty)) {
        dirty = stringifyValue(dirty);
        if (typeof dirty !== "string") throw typeErrorCreate("dirty is not a string, aborting");
      }
      if (!DOMPurify.isSupported) return dirty;
      if (SET_CONFIG) {
        ALLOWED_TAGS2 = SET_CONFIG_ALLOWED_TAGS;
        ALLOWED_ATTR = SET_CONFIG_ALLOWED_ATTR;
      } else _parseConfig(cfg);
      ACTIVE_CONFIG = CONFIG;
      DOMPurify.removed = [];
      const inPlace = IN_PLACE && typeof dirty !== "string" && _isNode(dirty);
      let inPlaceNodes = [];
      const outerTracking = inPlaceTree.saveTracking();
      SANITIZED_SHADOW_ROOTS = _isNode(dirty) ? setCreate() : null;
      if (inPlace) {
        inPlaceTree.neutralizePatchLinkage(dirty);
        inPlaceNodes = inPlaceTree.collectLiveNodes(dirty);
        const nn = _readNodeName(dirty);
        if (typeof nn === "string") {
          const tagName = transformCaseFunc(nn);
          if (!ALLOWED_TAGS2[tagName] || FORBID_TAGS[tagName]) {
            inPlaceTree.failClosed(dirty, inPlaceNodes);
            throw typeErrorCreate("root node is forbidden and cannot be sanitized in-place");
          }
        }
        if (_isClobbered(dirty)) {
          inPlaceTree.failClosed(dirty, inPlaceNodes);
          throw typeErrorCreate("root node is clobbered and cannot be sanitized in-place");
        }
        inPlaceTree.startTracking();
      } else if (_isNode(dirty)) {
        body = _initDocument("<!---->");
        const scratchDocument = body.ownerDocument;
        importedNode = scratchDocument.importNode(dirty, true);
        const isHtmlElement = importedNode.nodeType === NODE_TYPE.element && _readNamespaceURI(importedNode) === HTML_NAMESPACE;
        if (isHtmlElement && scratchDocument.body && importedNode.nodeName === "BODY") {
          scratchDocument.documentElement.replaceChild(importedNode, scratchDocument.body);
          body = importedNode;
        } else if (isHtmlElement && importedNode.nodeName === "HTML") {
          scratchDocument.replaceChild(importedNode, scratchDocument.documentElement);
          body = importedNode;
        } else body.appendChild(importedNode);
        _sanitizeAttachedShadowRoots(body);
      } else {
        if (!RETURN_DOM && !SAFE_FOR_TEMPLATES && !WHOLE_DOCUMENT && dirty.indexOf("<") === -1) return _signOutput(dirty);
        body = _initDocument(dirty);
        if (!body) return RETURN_DOM ? null : RETURN_TRUSTED_TYPE ? emptyHTML : "";
      }
      const walkRoot = inPlace ? dirty : body;
      let mirrorObserver = null;
      try {
        if (inPlace) {
          mirrorObserver = inPlaceTree.observeMirrorTargets(inPlaceNodes);
          _sanitizeAttachedShadowRoots(dirty);
        }
        const nodeIterator = _createNodeIterator(walkRoot);
        while (currentNode = nodeIterator.nextNode()) _sanitizeNode(currentNode, walkRoot);
        if (inPlace) inPlaceTree.sanitizeUnvisitedNodes(dirty, inPlaceNodes);
        else _sanitizeMirrorCopies(body);
      } catch (error) {
        if (inPlace) inPlaceTree.failClosed(dirty, inPlaceNodes);
        throw error;
      } finally {
        if (mirrorObserver) inPlaceTree.neutralizeMirrorCopies(mirrorObserver);
        inPlaceTree.restoreTracking(outerTracking);
      }
      if (inPlace) {
        if (inPlaceTree.neutralizeDiscarded(dirty, inPlaceNodes)) throw typeErrorCreate("a node selected for removal could not be safely returned; refusing to sanitize in place");
        if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(dirty);
        return dirty;
      }
      if (RETURN_DOM) {
        if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(body);
        if (RETURN_DOM_FRAGMENT) {
          returnNode = createDocumentFragment.call(body.ownerDocument);
          while (body.firstChild) returnNode.appendChild(body.firstChild);
        } else returnNode = body;
        if (ALLOWED_ATTR.shadowroot || ALLOWED_ATTR.shadowrootmode) returnNode = importNode.call(originalDocument, returnNode, true);
        return returnNode;
      }
      if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(body);
      let serializedHTML = WHOLE_DOCUMENT ? body.outerHTML : body.innerHTML;
      if (WHOLE_DOCUMENT && ALLOWED_TAGS2["!doctype"] && body.ownerDocument && body.ownerDocument.doctype && body.ownerDocument.doctype.name && regExpTest(DOCTYPE_NAME, body.ownerDocument.doctype.name)) serializedHTML = "<!DOCTYPE " + body.ownerDocument.doctype.name + ">\n" + serializedHTML;
      return _signOutput(serializedHTML);
    };
    DOMPurify.sanitize = function(dirty) {
      let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      const outerConfig = ACTIVE_CONFIG;
      const outerTags = ALLOWED_TAGS2;
      const outerAttr = ALLOWED_ATTR;
      const outerRemoved = DOMPurify.removed;
      const outerShadowRoots = SANITIZED_SHADOW_ROOTS;
      ACTIVE_CONFIG = null;
      try {
        return _sanitize(dirty, cfg);
      } finally {
        ACTIVE_CONFIG = outerConfig;
        SANITIZED_SHADOW_ROOTS = outerShadowRoots;
        if (outerConfig) {
          if (!SET_CONFIG) _parseConfig(outerConfig);
          ALLOWED_TAGS2 = outerTags;
          ALLOWED_ATTR = outerAttr;
          DOMPurify.removed = outerRemoved;
        }
      }
    };
    DOMPurify.setConfig = function() {
      let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      _parseConfig(cfg);
      SET_CONFIG = true;
      SET_CONFIG_ALLOWED_TAGS = ALLOWED_TAGS2;
      SET_CONFIG_ALLOWED_ATTR = ALLOWED_ATTR;
    };
    DOMPurify.clearConfig = function() {
      CONFIG = null;
      SET_CONFIG = false;
      SET_CONFIG_ALLOWED_TAGS = null;
      SET_CONFIG_ALLOWED_ATTR = null;
      trustedTypesPolicy = defaultTrustedTypesPolicy;
      emptyHTML = "";
    };
    DOMPurify.isValidAttribute = function(tag2, attr, value) {
      if (!CONFIG) _parseConfig({});
      const lcTag = transformCaseFunc(tag2);
      const lcName = transformCaseFunc(attr);
      if (typeof value === "string" && (_isUnsafeAttributeValue(attr, value) || !ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value))) return false;
      return _isValidAttribute(lcTag, lcName, value);
    };
    DOMPurify.addHook = function(entryPoint, hookFunction) {
      if (typeof hookFunction !== "function") return;
      if (!objectHasOwnProperty(hooks, entryPoint)) return;
      arrayPush(hooks[entryPoint], hookFunction);
    };
    DOMPurify.removeHook = function(entryPoint, hookFunction) {
      if (!objectHasOwnProperty(hooks, entryPoint)) return;
      if (hookFunction !== void 0) {
        const index = arrayLastIndexOf(hooks[entryPoint], hookFunction);
        return index === -1 ? void 0 : arraySplice(hooks[entryPoint], index, 1)[0];
      }
      return arrayPop(hooks[entryPoint]);
    };
    DOMPurify.removeHooks = function(entryPoint) {
      if (!objectHasOwnProperty(hooks, entryPoint)) return;
      hooks[entryPoint] = [];
    };
    DOMPurify.removeAllHooks = function() {
      hooks = _createHooksMap();
    };
    return DOMPurify;
  }
  var purify_default = createDOMPurify();

  // node_modules/diff/libesm/util/yield.js
  var enqueueTaskCalls = 0;
  var lastSetTimeoutTime = 0;
  function enqueueTask(callback) {
    if (++enqueueTaskCalls % 10 == 0 && Date.now() - lastSetTimeoutTime >= 50) {
      lastSetTimeoutTime = Date.now();
      setTimeout(callback, 0);
      return;
    }
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = () => {
      port1.close();
      callback();
    };
    port2.postMessage(void 0);
  }

  // node_modules/diff/libesm/diff/base.js
  var Diff = class _Diff {
    diff(oldStr, newStr, options2 = {}) {
      let callback;
      if (typeof options2 === "function") {
        callback = options2;
        options2 = {};
      } else if ("callback" in options2) {
        callback = options2.callback;
      }
      const oldString = this.castInput(oldStr, options2);
      const newString = this.castInput(newStr, options2);
      const oldTokens = this.removeEmpty(this.tokenize(oldString, options2));
      const newTokens = this.removeEmpty(this.tokenize(newString, options2));
      return this.diffWithOptionsObj(oldTokens, newTokens, options2, callback);
    }
    diffWithOptionsObj(oldTokens, newTokens, options2, callback) {
      var _a;
      const done = (lastComponent) => {
        let components = [];
        for (let component = lastComponent; component; ) {
          const previous = component.previousComponent;
          delete component.previousComponent;
          components.push(component);
          component = previous;
        }
        components.reverse();
        if (plan) {
          components = this.expandDiscarded(components, plan, options2);
        }
        let value = this.buildValues(components, newTokens, oldTokens);
        value = this.postProcess(value, options2);
        if (callback) {
          enqueueTask(function() {
            callback(value);
          });
          return void 0;
        } else {
          return value;
        }
      };
      let editLength = 1;
      let maxEditLength = oldTokens.length + newTokens.length;
      if (options2.maxEditLength != null) {
        maxEditLength = Math.min(maxEditLength, options2.maxEditLength);
      }
      const maxExecutionTime = (_a = options2.timeout) !== null && _a !== void 0 ? _a : Infinity;
      const abortAfterTimestamp = Date.now() + maxExecutionTime;
      const oldNormalizedAll = oldTokens.map((token) => this.normalizeToken(token, options2)), newNormalizedAll = newTokens.map((token) => this.normalizeToken(token, options2));
      const plan = this.buildDiscardPlan(oldTokens, newTokens, oldNormalizedAll, newNormalizedAll, options2);
      const oldNormalized = plan ? plan.discard.oldSkNorm : oldNormalizedAll;
      const newNormalized = plan ? plan.discard.newSkNorm : newNormalizedAll;
      const newLen = newNormalized.length, oldLen = oldNormalized.length;
      if (plan) {
        maxEditLength -= plan.discard.discardedOld + plan.discard.discardedNew;
      }
      if (maxEditLength < 0) {
        if (callback) {
          enqueueTask(function() {
            callback(void 0);
          });
        }
        return void 0;
      }
      const initialPath = { oldPos: -1, lastComponent: void 0 };
      let newPos = this.extractCommon(initialPath, newNormalized, oldNormalized, 0, options2);
      if (initialPath.oldPos + 1 >= oldLen && newPos + 1 >= newLen) {
        return done(initialPath.lastComponent);
      }
      const offset = newLen + 1;
      const bestPath = new Array(oldLen + newLen + 3);
      bestPath[offset] = initialPath;
      let minDiagonalToConsider = -Infinity, maxDiagonalToConsider = Infinity;
      if (initialPath.oldPos + 1 >= oldLen) {
        maxDiagonalToConsider = -1;
      }
      if (newPos + 1 >= newLen) {
        minDiagonalToConsider = 1;
      }
      const execEditLength = () => {
        for (let k = Math.max(minDiagonalToConsider, -editLength); k <= Math.min(maxDiagonalToConsider, editLength); k += 2) {
          let basePath;
          const removePath = bestPath[offset + k - 1], addPath = bestPath[offset + k + 1];
          if (removePath) {
            bestPath[offset + k - 1] = void 0;
          }
          const canAdd = addPath && addPath.oldPos - k < newLen;
          const canRemove = removePath && removePath.oldPos + 1 < oldLen;
          if (!canAdd && !canRemove) {
            bestPath[offset + k] = void 0;
            continue;
          }
          if (!canRemove || canAdd && removePath.oldPos < addPath.oldPos) {
            basePath = this.addToPath(addPath, true, false, 0, options2);
          } else {
            basePath = this.addToPath(removePath, false, true, 1, options2);
          }
          newPos = this.extractCommon(basePath, newNormalized, oldNormalized, k, options2);
          if (basePath.oldPos + 1 >= oldLen && newPos + 1 >= newLen) {
            return done(basePath.lastComponent) || true;
          } else {
            bestPath[offset + k] = basePath;
            if (basePath.oldPos + 1 >= oldLen) {
              maxDiagonalToConsider = Math.min(maxDiagonalToConsider, k - 1);
            }
            if (newPos + 1 >= newLen) {
              minDiagonalToConsider = Math.max(minDiagonalToConsider, k + 1);
            }
          }
        }
        editLength++;
      };
      if (callback) {
        (function exec() {
          enqueueTask(function() {
            if (editLength > maxEditLength || Date.now() > abortAfterTimestamp) {
              return callback(void 0);
            }
            if (!execEditLength()) {
              exec();
            }
          });
        })();
      } else {
        while (editLength <= maxEditLength && Date.now() <= abortAfterTimestamp) {
          const ret = execEditLength();
          if (ret) {
            return ret;
          }
        }
      }
    }
    addToPath(path, added, removed, oldPosInc, options2) {
      const last = path.lastComponent;
      if (last && !options2.oneChangePerToken && last.added === added && last.removed === removed) {
        return {
          oldPos: path.oldPos + oldPosInc,
          lastComponent: { count: last.count + 1, added, removed, previousComponent: last.previousComponent }
        };
      } else {
        return {
          oldPos: path.oldPos + oldPosInc,
          lastComponent: { count: 1, added, removed, previousComponent: last }
        };
      }
    }
    extractCommon(basePath, newTokens, oldTokens, k, options2) {
      const newLen = newTokens.length, oldLen = oldTokens.length;
      let oldPos = basePath.oldPos, newPos = oldPos - k, commonCount = 0;
      while (newPos + 1 < newLen && oldPos + 1 < oldLen && this.equals(oldTokens[oldPos + 1], newTokens[newPos + 1], options2)) {
        newPos++;
        oldPos++;
        commonCount++;
        if (options2.oneChangePerToken) {
          basePath.lastComponent = { count: 1, previousComponent: basePath.lastComponent, added: false, removed: false };
        }
      }
      if (commonCount && !options2.oneChangePerToken) {
        basePath.lastComponent = { count: commonCount, previousComponent: basePath.lastComponent, added: false, removed: false };
      }
      basePath.oldPos = oldPos;
      return newPos;
    }
    // Receives tokens that have already been through normalizeToken().
    equals(left, right, options2) {
      if (options2.comparator) {
        return options2.comparator(left, right);
      } else {
        return left === right;
      }
    }
    // Maps a token to the form it should be compared in (e.g. lowercased). Called once per token up
    // front, rather than on every call to equals(), which the diff loop makes many times per token.
    // Subclasses that override this should build on super.normalizeToken() so that ignoreCase keeps
    // working.
    normalizeToken(token, options2) {
      if (options2.ignoreCase && typeof token === "string") {
        return token.toLowerCase();
      }
      return token;
    }
    /**
     * Builds a DiscardPlan by first cutting the maximal common prefix, then collecting the distinct
     * (normalized) token values on both sides of the rump and dropping every token whose value
     * does not occur on the other side, unless a custom comparator was passed or equals was
     * overridden. NaN is a special case that is dropped.
     *
     * (Note that our default equals() method just uses `===`, which is ALMOST an equivalence
     * relation except when one operand is NaN, in which case it always returns false, and is also
     * identical to the notion of equality used by `Set`s for all values except NaN. Thus under our
     * default notion of token equality, NaN tokens are never equal to anything, including other NaN
     * tokens, so ALWAYS represent insertions or deletions. Really this is a fairly silly special
     * case that is unlikely to come up, but we handle it just in case somebody calls diffArrays with
     * an array with NaN in it.)
     *
     * Returns undefined - and leaves the caller running the plain, unoptimised algorithm - if a
     * custom `comparator` was passed or `equals` is overridden by a subclass, since then we can't
     * collect each side's items in a Set to determine which items are unique to one side (as the
     * set's notion of equality may differ from the comparator's).
     */
    buildDiscardPlan(oldTokens, newTokens, oldNormalized, newNormalized, options2) {
      if (options2.comparator) {
        return void 0;
      }
      if (this.equals !== _Diff.prototype.equals) {
        return void 0;
      }
      const minLen = Math.min(oldNormalized.length, newNormalized.length);
      let prefixLen = 0;
      while (prefixLen < minLen && oldNormalized[prefixLen] === newNormalized[prefixLen]) {
        prefixLen++;
      }
      const oldValues = /* @__PURE__ */ new Set();
      for (let i = prefixLen; i < oldNormalized.length; i++) {
        oldValues.add(oldNormalized[i]);
      }
      const newValues = /* @__PURE__ */ new Set();
      for (let i = prefixLen; i < newNormalized.length; i++) {
        newValues.add(newNormalized[i]);
      }
      function buildSkeleton(norm, otherValues) {
        const skNorm = [];
        const skToOrig = [];
        for (let i = prefixLen; i < norm.length; i++) {
          if (!Number.isNaN(norm[i]) && otherValues.has(norm[i])) {
            skNorm.push(norm[i]);
            skToOrig.push(i);
          }
        }
        return { skNorm, skToOrig };
      }
      const oldS = buildSkeleton(oldNormalized, newValues);
      const newS = buildSkeleton(newNormalized, oldValues);
      return {
        prefixLen,
        discard: {
          oldSkNorm: oldS.skNorm,
          newSkNorm: newS.skNorm,
          oldSkToOrig: oldS.skToOrig,
          newSkToOrig: newS.skToOrig,
          discardedOld: oldNormalized.length - prefixLen - oldS.skNorm.length,
          discardedNew: newNormalized.length - prefixLen - newS.skNorm.length
        }
      };
    }
    /**
     * Reinstates both the common prefix and unique-to-one-side tokens dropped by buildDiscardPlan
     * into the main loop's output. Both `components` and the return value are in output order.
     */
    expandDiscarded(components, plan, options2) {
      const { prefixLen, discard } = plan;
      const endOld = prefixLen + discard.discardedOld + discard.oldSkNorm.length;
      const endNew = prefixLen + discard.discardedNew + discard.newSkNorm.length;
      const out = [];
      function emit(count, added, removed) {
        if (options2.oneChangePerToken) {
          for (let i = 0; i < count; i++) {
            out.push({ added, removed, count: 1 });
          }
        } else if (count) {
          out.push({ added, removed, count });
        }
      }
      emit(prefixLen, false, false);
      let skOld = 0, skNew = 0;
      let oldGapStart = prefixLen, newGapStart = prefixLen;
      for (const component of components) {
        if (component.added) {
          skNew += component.count;
        } else if (component.removed) {
          skOld += component.count;
        } else {
          let equalCount = 0;
          for (let i = 0; i < component.count; i++) {
            const oldGapEnd = discard.oldSkToOrig[skOld++];
            const newGapEnd = discard.newSkToOrig[skNew++];
            if (oldGapEnd !== oldGapStart || newGapEnd !== newGapStart) {
              emit(equalCount, false, false);
              equalCount = 0;
              emit(oldGapEnd - oldGapStart, false, true);
              emit(newGapEnd - newGapStart, true, false);
            }
            equalCount++;
            oldGapStart = oldGapEnd + 1;
            newGapStart = newGapEnd + 1;
          }
          emit(equalCount, false, false);
        }
      }
      emit(endOld - oldGapStart, false, true);
      emit(endNew - newGapStart, true, false);
      return out;
    }
    removeEmpty(array) {
      const ret = [];
      for (let i = 0; i < array.length; i++) {
        if (array[i]) {
          ret.push(array[i]);
        }
      }
      return ret;
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    castInput(value, options2) {
      return value;
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    tokenize(value, options2) {
      return Array.from(value);
    }
    join(chars) {
      return chars.join("");
    }
    postProcess(changeObjects, options2) {
      return changeObjects;
    }
    get useLongestToken() {
      return false;
    }
    buildValues(components, newTokens, oldTokens) {
      const componentLen = components.length;
      let componentPos = 0, newPos = 0, oldPos = 0;
      for (; componentPos < componentLen; componentPos++) {
        const component = components[componentPos];
        if (!component.removed) {
          if (!component.added && this.useLongestToken) {
            let value = newTokens.slice(newPos, newPos + component.count);
            value = value.map(function(value2, i) {
              const oldValue = oldTokens[oldPos + i];
              return oldValue.length > value2.length ? oldValue : value2;
            });
            component.value = this.join(value);
          } else {
            component.value = this.join(newTokens.slice(newPos, newPos + component.count));
          }
          newPos += component.count;
          if (!component.added) {
            oldPos += component.count;
          }
        } else {
          component.value = this.join(oldTokens.slice(oldPos, oldPos + component.count));
          oldPos += component.count;
        }
      }
      return components;
    }
  };

  // node_modules/diff/libesm/diff/character.js
  var CharacterDiff = class extends Diff {
  };
  var characterDiff = new CharacterDiff();
  function diffChars(oldStr, newStr, options2) {
    return characterDiff.diff(oldStr, newStr, options2);
  }

  // src/markdown.js
  var ALLOWED_TAGS = [
    "p",
    "br",
    "div",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "strong",
    "b",
    "em",
    "i",
    "s",
    "del",
    "strike",
    "code",
    "pre",
    "blockquote",
    "ul",
    "ol",
    "li",
    "a",
    "img",
    "hr",
    "table",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "th",
    "td",
    "input",
    "span"
  ];
  var ALLOWED_ATTRIBUTES = [
    "href",
    "title",
    "src",
    "alt",
    "class",
    "type",
    "checked",
    "disabled",
    "align",
    "colspan",
    "rowspan",
    "start",
    "data-md-src",
    "data-md-marker",
    "data-md-delimiter"
  ];
  var SANITIZE_OPTIONS = {
    ALLOWED_TAGS,
    ALLOWED_ATTR: ALLOWED_ATTRIBUTES,
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
    FORBID_TAGS: ["script", "style", "iframe", "object", "embed", "form", "button", "textarea", "select", "option"],
    FORBID_ATTR: ["style", "id", "name", "srcset", "formaction"]
  };
  function sanitizeFragment(html3) {
    return purify_default.sanitize(html3, SANITIZE_OPTIONS);
  }
  function splitFrontmatter(text2) {
    let value = text2;
    let bom = "";
    if (value.charCodeAt(0) === 65279) {
      bom = "\uFEFF";
      value = value.slice(1);
    }
    const match = /^---[ \t]*\n[\s\S]*?\n(?:---|\.\.\.)[ \t]*(?:\n|$)/.exec(value);
    if (match === null) return { bom, frontmatter: "", body: value };
    return { bom, frontmatter: match[0], body: value.slice(match[0].length) };
  }
  function isAbsolutePath(value) {
    return value.startsWith("/") || /^[A-Za-z]:[\\/]/.test(value) || value.startsWith("\\\\");
  }
  function decodeUnicodeEscapes(value) {
    return value.replace(/(?:%[0-9A-Fa-f]{2})+/gu, (sequence) => {
      try {
        const decoded = decodeURIComponent(sequence);
        return /[^\x00-\x7f]/u.test(decoded) ? decoded : sequence;
      } catch {
        return sequence;
      }
    });
  }
  function normalizePath(value) {
    const slash = value.replace(/\\/gu, "/");
    const unc = slash.startsWith("//");
    const drive = /^[A-Za-z]:\//u.test(slash);
    const prefix = unc ? "//" : drive ? slash.slice(0, 3) : slash.startsWith("/") ? "/" : "";
    const rest = unc ? slash.slice(2) : drive ? slash.slice(3) : slash.replace(/^\/+/u, "");
    const parts = [];
    for (const part of rest.split("/")) {
      if (part === "" || part === ".") continue;
      if (part === "..") parts.pop();
      else parts.push(part);
    }
    return prefix + parts.join("/");
  }
  function resolveImageSource(baseUri, documentPath, destination) {
    if (/^(?:https?:|data:image\/|blob:)/iu.test(destination)) return destination;
    if (/^[A-Za-z][A-Za-z\d+.-]*:/u.test(destination) || destination.startsWith("//")) return void 0;
    const suffixAt = destination.search(/[?#]/u);
    const suffix = suffixAt === -1 ? "" : destination.slice(suffixAt);
    const raw = suffixAt === -1 ? destination : destination.slice(0, suffixAt);
    let decoded;
    try {
      decoded = decodeURIComponent(raw);
    } catch {
      return void 0;
    }
    if (decoded === "") return void 0;
    let resolved = decoded;
    if (!isAbsolutePath(decoded)) {
      if (typeof documentPath !== "string" || documentPath === "") return void 0;
      resolved = documentPath.replace(/[^/\\]*$/u, "") + decoded;
    }
    resolved = normalizePath(resolved);
    if (!isAbsolutePath(resolved)) return void 0;
    try {
      return new URL(`api/file?path=${encodeURIComponent(resolved)}${suffix}`, baseUri).href;
    } catch {
      return void 0;
    }
  }
  function collectMarkdownLists(tokens, result = []) {
    for (const token of tokens) {
      if (token.type === "list") {
        result.push(token);
        for (const item of token.items ?? []) collectMarkdownLists(item.tokens ?? [], result);
      } else if (Array.isArray(token.tokens)) {
        collectMarkdownLists(token.tokens, result);
      }
    }
    return result;
  }
  function markdownToEditorHtml(markdown, options2 = {}) {
    const source = String(markdown ?? "");
    const raw = marked.parse(source, { async: false, gfm: true, breaks: false });
    const template = document.createElement("template");
    template.innerHTML = sanitizeFragment(typeof raw === "string" ? raw : "");
    const content = template.content;
    const lists = collectMarkdownLists(marked.lexer(source, { gfm: true, breaks: false }));
    const listElements = content.querySelectorAll("ul, ol");
    for (let index = 0; index < Math.min(lists.length, listElements.length); index += 1) {
      const token = lists[index];
      const list2 = listElements[index];
      if (token.ordered !== (list2.tagName === "OL")) continue;
      const firstLine = token.raw.split(/\r?\n/u)[0];
      if (token.ordered) {
        const match = /^[ \t]*(?:>\s*)*\d+([.)])[ \t]+/u.exec(firstLine);
        if (match !== null) list2.setAttribute("data-md-delimiter", match[1]);
      } else {
        const match = /^[ \t]*(?:>\s*)*([-*+])[ \t]+/u.exec(firstLine);
        if (match !== null) list2.setAttribute("data-md-marker", match[1]);
      }
    }
    for (const image of content.querySelectorAll("img")) {
      const src = image.getAttribute("src");
      if (src === null || src === "") {
        image.remove();
        continue;
      }
      if (/^(?:https?:|data:image\/|blob:)/iu.test(src) || src.startsWith("/")) continue;
      const resolved = resolveImageSource(options2.baseUri ?? document.baseURI, options2.absolutePath, src);
      if (resolved === void 0) {
        image.remove();
        continue;
      }
      image.setAttribute("data-md-src", decodeUnicodeEscapes(src));
      image.setAttribute("src", resolved);
    }
    for (const checkbox of content.querySelectorAll('input[type="checkbox"]')) {
      checkbox.removeAttribute("disabled");
      checkbox.closest("li")?.classList.add("wm-task-item");
    }
    for (const anchor of content.querySelectorAll("a")) {
      const href = anchor.getAttribute("href");
      if (href !== null) anchor.setAttribute("href", decodeUnicodeEscapes(href));
      anchor.setAttribute("rel", "noopener noreferrer");
    }
    return template.innerHTML;
  }
  var converter;
  function markdownConverter() {
    if (converter !== void 0) return converter;
    converter = new TurndownService({
      headingStyle: "atx",
      hr: "---",
      bulletListMarker: "-",
      codeBlockStyle: "fenced",
      fence: "```",
      emDelimiter: "*",
      strongDelimiter: "**",
      linkStyle: "inlined",
      br: "  "
    });
    converter.use(gfm);
    converter.addRule("workspaceTaskList", {
      filter: (node) => node.type === "checkbox" && (node.parentNode?.nodeName === "LI" || node.parentNode?.nodeName === "P" && node.parentNode?.parentNode?.nodeName === "LI"),
      // The text following marked's checkbox starts with the single space that
      // separated it in Markdown, so the marker itself does not add another.
      replacement: (_content, node) => node.checked ? "[x]" : "[ ]"
    });
    converter.addRule("workspaceFencedCodeBlock", {
      filter: (node) => node.nodeName === "PRE",
      replacement: (_content, node) => {
        const code = node.firstElementChild !== null && node.firstElementChild.nodeName === "CODE" ? node.firstElementChild : node;
        const text2 = code.textContent ?? "";
        const language = /(?:^|\s)language-([^\s]+)/u.exec(code.getAttribute("class") ?? "")?.[1] ?? "";
        const longestFence = Math.max(0, ...(text2.match(/`+/gu) ?? []).map((run) => run.length));
        const fence = "`".repeat(Math.max(3, longestFence + 1));
        return `

${fence}${language}
${text2.replace(/\n$/u, "")}
${fence}

`;
      }
    });
    converter.addRule("workspaceListItem", {
      filter: "li",
      replacement: (content, node) => {
        const parent = node.parentNode;
        const ordered = parent?.nodeName === "OL";
        const start = parent?.getAttribute("start");
        const position = Array.prototype.indexOf.call(parent?.children ?? [], node);
        const startNumber = start === null || start === void 0 || start === "" ? 1 : Number(start);
        const orderedDelimiter = parent?.getAttribute("data-md-delimiter") ?? ".";
        const unorderedMarker = parent?.getAttribute("data-md-marker") ?? converter.options.bulletListMarker;
        const marker = ordered ? `${startNumber + position}${orderedDelimiter} ` : `${unorderedMarker} `;
        content = content.replace(/^\n+/u, "").replace(/\n+$/u, "\n").replace(/\n/gu, `
${" ".repeat(marker.length)}`);
        return marker + content + (node.nextSibling !== null && !/\n$/u.test(content) ? "\n" : "");
      }
    });
    converter.addRule("workspaceImageSource", {
      filter: "img",
      replacement: (_content, node) => {
        const src = node.getAttribute("data-md-src") ?? node.getAttribute("src") ?? "";
        if (src === "") return "";
        const alt = (node.getAttribute("alt") ?? "").replace(/[[\]]/gu, "\\$&");
        const title = (node.getAttribute("title") ?? "").replace(/"/gu, '\\"');
        const destination = /[\s()]/u.test(src) ? `<${src.replace(/>/gu, "%3E")}>` : src;
        return `![${alt}](${destination}${title !== "" ? ` "${title}"` : ""})`;
      }
    });
    converter.addRule("workspaceLinkDestination", {
      filter: (node) => node.nodeName === "A" && node.getAttribute("href") !== null,
      replacement: (content, node) => {
        const href = node.getAttribute("href") ?? "";
        const destination = /[\s()]/u.test(href) ? `<${href.replace(/>/gu, "%3E")}>` : href;
        const title = (node.getAttribute("title") ?? "").replace(/"/gu, '\\"');
        return `[${content || href}](${destination}${title !== "" ? ` "${title}"` : ""})`;
      }
    });
    return converter;
  }
  function editorHtmlToMarkdown(html3) {
    const clean = sanitizeFragment(String(html3 ?? "").replace(/\u200b/gu, ""));
    return markdownConverter().turndown(clean);
  }
  function sourceBoundaryMap(base, source) {
    const map = new Array(base.length + 1);
    let basePosition = 0;
    let sourcePosition = 0;
    for (const part of diffChars(base, source)) {
      const length = part.value.length;
      if (part.added) {
        sourcePosition += length;
        continue;
      }
      if (part.removed) {
        map[basePosition] = sourcePosition;
        basePosition += length;
        map[basePosition] = sourcePosition;
        continue;
      }
      for (let offset = 0; offset <= length; offset += 1) {
        map[basePosition + offset] = sourcePosition + offset;
      }
      basePosition += length;
      sourcePosition += length;
    }
    map[base.length] = source.length;
    let last = 0;
    for (let position = 0; position <= base.length; position += 1) {
      if (map[position] === void 0) map[position] = last;
      else last = map[position];
    }
    return map;
  }
  function rebaseMarkdownEdit(source, base, next2) {
    if (base === next2) return source;
    const boundaryMap = sourceBoundaryMap(base, source);
    const hunks = [];
    let basePosition = 0;
    let pending;
    for (const part of diffChars(base, next2)) {
      if (part.added) {
        pending ??= { start: basePosition, end: basePosition, text: "" };
        pending.text += part.value;
      } else if (part.removed) {
        pending ??= { start: basePosition, end: basePosition, text: "" };
        pending.end += part.value.length;
        basePosition += part.value.length;
      } else {
        if (pending !== void 0) {
          hunks.push(pending);
          pending = void 0;
        }
        basePosition += part.value.length;
      }
    }
    if (pending !== void 0) hunks.push(pending);
    const operations = [];
    for (const hunk of hunks) {
      const start = boundaryMap[hunk.start];
      const end = boundaryMap[hunk.end];
      if (!Number.isInteger(start) || !Number.isInteger(end) || start > end) return next2;
      operations.push({ start, end, text: hunk.text });
    }
    operations.sort((a, b) => a.start - b.start);
    for (let index = 1; index < operations.length; index += 1) {
      if (operations[index].start < operations[index - 1].end) return next2;
    }
    let result = source;
    for (let index = operations.length - 1; index >= 0; index -= 1) {
      const operation = operations[index];
      result = `${result.slice(0, operation.start)}${operation.text}${result.slice(operation.end)}`;
    }
    return result;
  }

  // src/shortcuts.js
  var BLOCK_TAGS = /* @__PURE__ */ new Set([
    "P",
    "DIV",
    "H1",
    "H2",
    "H3",
    "H4",
    "H5",
    "H6",
    "LI",
    "BLOCKQUOTE",
    "PRE",
    "TD",
    "TH"
  ]);
  var CODE_TAGS = /* @__PURE__ */ new Set(["PRE", "CODE"]);
  function selectionOf(root2) {
    const selection = window.getSelection();
    if (selection === null || selection.rangeCount === 0) return void 0;
    if (selection.anchorNode === null || selection.focusNode === null) return void 0;
    if (!root2.contains(selection.anchorNode) || !root2.contains(selection.focusNode)) return void 0;
    if (!selection.isCollapsed) return void 0;
    return { selection, range: selection.getRangeAt(0) };
  }
  function closestUp(root2, node, test) {
    let element = node !== null && node.nodeType === 1 ? node : node?.parentElement ?? null;
    while (element !== null && element !== root2) {
      if (test(element)) return element;
      element = element.parentElement;
    }
    return null;
  }
  function nearestBlock(root2, node) {
    return closestUp(root2, node, (element) => BLOCK_TAGS.has(element.tagName));
  }
  function ensureTopLevelBlock(root2, range) {
    const existing = nearestBlock(root2, range.startContainer);
    if (existing !== null) return existing;
    const start = range.startContainer;
    if (start === root2 || start.parentNode === null) return null;
    let top = start;
    while (top.parentNode !== null && top.parentNode !== root2) top = top.parentNode;
    if (top.parentNode !== root2) return null;
    const paragraph2 = document.createElement("p");
    root2.insertBefore(paragraph2, top);
    paragraph2.appendChild(top);
    return paragraph2;
  }
  function isInside(root2, node, names) {
    return closestUp(root2, node, (element) => names.has(element.tagName)) !== null;
  }
  function textBefore(block2, range) {
    const before = document.createRange();
    before.selectNodeContents(block2);
    before.setEnd(range.startContainer, range.startOffset);
    return before.toString();
  }
  function textAfter(block2, range) {
    const after = document.createRange();
    after.setStart(range.endContainer, range.endOffset);
    after.setEnd(block2, block2.childNodes.length);
    return after.toString();
  }
  function removePrefix(block2, range) {
    const prefix = document.createRange();
    prefix.setStart(block2, 0);
    prefix.setEnd(range.endContainer, range.endOffset);
    prefix.deleteContents();
  }
  function stripPlaceholderBreaks(block2) {
    for (const br2 of [...block2.querySelectorAll("br")]) br2.remove();
  }
  function putCaretInText(node, offset = node.nodeValue?.length ?? 0) {
    const selection = window.getSelection();
    if (selection === null) return;
    const range = document.createRange();
    range.setStart(node, offset);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
  }
  function seedEditable(element) {
    const seed = document.createTextNode("\u200B");
    element.appendChild(seed);
    putCaretInText(seed);
    return seed;
  }
  function replaceBlock(block2, tagName) {
    const wrapper = document.createElement(tagName);
    while (block2.firstChild !== null) wrapper.appendChild(block2.firstChild);
    block2.replaceWith(wrapper);
    seedEditable(wrapper);
    return wrapper;
  }
  function replaceWithList(block2, ordered, startNumber) {
    const list2 = document.createElement(ordered ? "ol" : "ul");
    if (ordered && startNumber !== 1) list2.setAttribute("start", String(startNumber));
    const item = document.createElement("li");
    while (block2.firstChild !== null) item.appendChild(block2.firstChild);
    list2.appendChild(item);
    block2.replaceWith(list2);
    seedEditable(item);
    return list2;
  }
  function replaceWithTask(block2, checked) {
    const list2 = document.createElement("ul");
    const item = document.createElement("li");
    item.className = "wm-task-item";
    while (block2.firstChild !== null) item.appendChild(block2.firstChild);
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = checked;
    if (checked) checkbox.setAttribute("checked", "");
    item.insertBefore(checkbox, item.firstChild);
    item.insertBefore(document.createTextNode(" "), checkbox.nextSibling);
    list2.appendChild(item);
    block2.replaceWith(list2);
    seedEditable(item);
    return list2;
  }
  function replaceWithFence(block2, language) {
    const pre = document.createElement("pre");
    const code = document.createElement("code");
    if (language !== "") code.className = `language-${language.replace(/[^A-Za-z0-9_+-]/gu, "")}`;
    pre.appendChild(code);
    block2.replaceWith(pre);
    seedEditable(code);
    return pre;
  }
  function replaceWithRule(block2) {
    const rule = document.createElement("hr");
    const paragraph2 = document.createElement("p");
    block2.replaceWith(rule);
    rule.after(paragraph2);
    seedEditable(paragraph2);
    return rule;
  }
  function canApplyBlockShortcut(root2, block2, node) {
    return (block2.tagName === "P" || block2.tagName === "DIV") && !isInside(root2, node, /* @__PURE__ */ new Set(["LI", "PRE", "BLOCKQUOTE", "TD", "TH"]));
  }
  function applyBlockShortcut(root2, block2, range) {
    if (!canApplyBlockShortcut(root2, block2, range.startContainer)) return false;
    const before = textBefore(block2, range).replace(/\u200b/gu, "");
    if (textAfter(block2, range).replace(/\u200b/gu, "").trim() !== "") return false;
    const task = /^(?:[-*+] )?\[([ xX]?)\][ \u00a0]$/.exec(before);
    const heading2 = /^(#{1,6})[ \u00a0]$/.exec(before);
    const quote = /^>[ \u00a0]$/.exec(before);
    const unordered = /^[-*+][ \u00a0]$/.exec(before);
    const ordered = /^(\d+)[.)][ \u00a0]$/.exec(before);
    const fence = /^```([A-Za-z0-9_+-]*)[\s\u00a0]$/.exec(before);
    if (fence !== null) {
      stripPlaceholderBreaks(block2);
      replaceWithFence(block2, fence[1]);
      return true;
    }
    if (task !== null || heading2 !== null || quote !== null || unordered !== null || ordered !== null) {
      removePrefix(block2, range);
      stripPlaceholderBreaks(block2);
      if (heading2 !== null) replaceBlock(block2, `h${heading2[1].length}`);
      else if (quote !== null) replaceBlock(block2, "blockquote");
      else if (task !== null) replaceWithTask(block2, task[1].toLowerCase() === "x");
      else if (unordered !== null) replaceWithList(block2, false, 1);
      else if (ordered !== null) replaceWithList(block2, true, Number(ordered[1]));
      return true;
    }
    return false;
  }
  function taskCheckboxOf(li) {
    const direct = Array.from(li.children).find((child) => child.tagName === "INPUT" && child.type === "checkbox");
    if (direct !== void 0) return direct;
    for (const child of li.children) {
      if (child.tagName !== "P" && child.tagName !== "DIV") continue;
      const nested = child.querySelector(':scope > input[type="checkbox"]');
      if (nested !== null) return nested;
    }
    return null;
  }
  function convertListItemToTask(li, checked) {
    let checkbox = taskCheckboxOf(li);
    if (checkbox === null) {
      checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      li.insertBefore(checkbox, li.firstChild);
      li.insertBefore(document.createTextNode(" "), checkbox.nextSibling);
    }
    checkbox.checked = checked;
    checkbox.toggleAttribute("checked", checked);
    li.classList.add("wm-task-item");
    seedEditable(li);
    return true;
  }
  function applyListItemShortcut(root2, li, range) {
    if (textAfter(li, range).replace(/\u200b/gu, "").trim() !== "") return false;
    let before = textBefore(li, range).replace(/\u200b/gu, "");
    if (taskCheckboxOf(li) !== null) before = before.replace(/^[ \u00a0]+/u, "");
    const task = /^(?:[-*+] )?\[([ xX]?)\][ \u00a0]$/u.exec(before);
    const heading2 = /^(#{1,6})[ \u00a0]$/u.exec(before);
    const quote = /^>[ \u00a0]$/u.exec(before);
    const unordered = /^[-*+][ \u00a0]$/u.exec(before);
    const ordered = /^(\d+)[.)][ \u00a0]$/u.exec(before);
    const fence = /^```([A-Za-z0-9_+-]*)[\s\u00a0]$/u.exec(before);
    if (task !== null) {
      removePrefix(li, range);
      stripPlaceholderBreaks(li);
      return convertListItemToTask(li, task[1].toLowerCase() === "x");
    }
    if (heading2 !== null || quote !== null || fence !== null) {
      const startNode = range.startContainer;
      const startOffset = range.startOffset;
      const endNode = range.endContainer;
      const endOffset = range.endOffset;
      const paragraph2 = liftListItem(li);
      if (paragraph2 === null) return false;
      const clamp = (node, offset) => node.nodeType === 3 ? Math.min(offset, node.nodeValue.length) : offset;
      const restored = document.createRange();
      restored.setStart(startNode, clamp(startNode, startOffset));
      restored.setEnd(endNode, clamp(endNode, endOffset));
      return applyBlockShortcut(root2, paragraph2, restored);
    }
    if (unordered !== null || ordered !== null) {
      removePrefix(li, range);
      stripPlaceholderBreaks(li);
      seedEditable(li);
      return true;
    }
    return false;
  }
  var INLINE_RULES = [
    { pattern: /(?<!\\)\*\*([^*\n]+)\*\*$/u, tag: "strong" },
    { pattern: /(?<!\\)__([^_\n]+)__$/u, tag: "strong" },
    { pattern: /(?<!\\)~~([^~\n]+)~~$/u, tag: "strike" },
    { pattern: /(?<!\\)\*([^*\n]+)\*$/u, tag: "em" },
    { pattern: /(?<!\\)_([^_\n]+)_$/u, tag: "em" },
    { pattern: /(?<!\\)`([^`\n]+)`$/u, tag: "code" }
  ];
  function applyInlineShortcut(root2, range) {
    const node = range.startContainer;
    if (node.nodeType !== Node.TEXT_NODE) return false;
    if (isInside(root2, node, CODE_TAGS)) return false;
    if (closestUp(root2, node, (element) => element.tagName === "A") !== null) return false;
    const text2 = node.nodeValue?.slice(0, range.startOffset) ?? "";
    for (const rule of INLINE_RULES) {
      const match = rule.pattern.exec(text2);
      if (match === null) continue;
      const start = text2.length - match[0].length;
      const marker = match[0][0];
      if (start > 0 && (text2[start - 1] === marker || text2[start - 1] === "\\")) continue;
      const target = document.createRange();
      target.setStart(node, start);
      target.setEnd(node, range.startOffset);
      target.deleteContents();
      const element = document.createElement(rule.tag);
      element.textContent = match[1];
      target.insertNode(element);
      putCaretAfter(element);
      return true;
    }
    const link2 = /(?<!\\)\[([^\]\n]+)\]\(([^)\s]+)\)$/u.exec(text2);
    if (link2 !== null) {
      const start = text2.length - link2[0].length;
      if (start > 0 && (text2[start - 1] === "\\" || text2[start - 1] === "[")) return false;
      const target = document.createRange();
      target.setStart(node, start);
      target.setEnd(node, range.startOffset);
      target.deleteContents();
      const anchor = document.createElement("a");
      anchor.setAttribute("href", link2[2]);
      anchor.setAttribute("rel", "noopener noreferrer");
      anchor.textContent = link2[1];
      target.insertNode(anchor);
      putCaretAfter(anchor);
      return true;
    }
    return false;
  }
  function putCaretAfter(node) {
    const selection = window.getSelection();
    if (selection === null) return;
    const separator = document.createTextNode("\u200B");
    node.after(separator);
    const range = document.createRange();
    range.setStart(separator, 1);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
  }
  function applyMarkdownInputShortcut(root2) {
    const current = selectionOf(root2);
    if (current === void 0) return false;
    const element = current.range.startContainer.nodeType === 1 ? current.range.startContainer : current.range.startContainer.parentElement;
    if (element === null || isInside(root2, element, CODE_TAGS)) return false;
    const listItem = closestUp(root2, current.range.startContainer, (element2) => element2.tagName === "LI");
    if (listItem !== null && applyListItemShortcut(root2, listItem, current.range)) return true;
    const block2 = ensureTopLevelBlock(root2, current.range);
    if (block2 === null) {
      return applyInlineShortcut(root2, current.range);
    }
    return applyBlockShortcut(root2, block2, current.range) || applyInlineShortcut(root2, current.range);
  }
  function applyMarkdownEnterShortcut(root2) {
    const current = selectionOf(root2);
    if (current === void 0) return false;
    if (isInside(root2, current.range.startContainer, CODE_TAGS)) return false;
    const block2 = ensureTopLevelBlock(root2, current.range);
    if (block2 === null) return false;
    if (!canApplyBlockShortcut(root2, block2, current.range.startContainer)) return false;
    if (textAfter(block2, current.range).replace(/\u200b/gu, "").trim() !== "") return false;
    const before = textBefore(block2, current.range).replace(/\u200b/gu, "");
    const fence = /^```([A-Za-z0-9_+-]*)$/u.exec(before);
    if (fence !== null) {
      replaceWithFence(block2, fence[1]);
      return true;
    }
    if (/^(?:---|\*\*\*|___)$/u.test(before)) {
      replaceWithRule(block2);
      return true;
    }
    return false;
  }
  function putCaretAtStart(block2) {
    const walker = document.createTreeWalker(block2, NodeFilter.SHOW_TEXT);
    const first = walker.nextNode();
    if (first !== null) {
      putCaretInText(first, 0);
      return;
    }
    const seed = document.createTextNode("\u200B");
    block2.insertBefore(seed, block2.firstChild);
    putCaretInText(seed);
  }
  function stripLeadingTaskMarker(paragraph2) {
    const checkbox = paragraph2.querySelector('input[type="checkbox"]');
    if (checkbox === null) return;
    const before = document.createRange();
    before.setStart(paragraph2, 0);
    before.setEndBefore(checkbox);
    if (before.toString().replace(/\u200b/gu, "").trim() !== "") return;
    checkbox.remove();
    const walker = document.createTreeWalker(paragraph2, NodeFilter.SHOW_TEXT);
    let first = walker.nextNode();
    while (first !== null) {
      const current = first.nodeValue ?? "";
      const trimmed = current.replace(/^\s+/u, "");
      if (trimmed !== current) first.nodeValue = trimmed;
      if (trimmed !== "") break;
      first = walker.nextNode();
    }
  }
  function liftListItem(li) {
    const list2 = li.parentElement;
    if (list2 === null || list2.tagName !== "UL" && list2.tagName !== "OL") return null;
    const items = Array.from(list2.children).filter((child) => child.tagName === "LI");
    const index = items.indexOf(li);
    if (index < 0) return null;
    const blockChildren = Array.from(li.children).filter((child) => /^(?:P|DIV|PRE|BLOCKQUOTE|UL|OL|TABLE)$/u.test(child.tagName));
    let paragraph2;
    if (blockChildren.length === 0) {
      paragraph2 = document.createElement("p");
      while (li.firstChild !== null) paragraph2.appendChild(li.firstChild);
    } else if (blockChildren.length === 1 && blockChildren[0].tagName === "P" && li.children.length === 1) {
      paragraph2 = blockChildren[0];
    } else {
      return null;
    }
    stripLeadingTaskMarker(paragraph2);
    const before = items.slice(0, index);
    const after = items.slice(index + 1);
    const start = Number(list2.getAttribute("start")) || 1;
    const fragment = document.createDocumentFragment();
    if (before.length > 0) {
      const beforeList = list2.cloneNode(false);
      for (const item of before) beforeList.appendChild(item);
      fragment.appendChild(beforeList);
    }
    fragment.appendChild(paragraph2);
    if (after.length > 0) {
      const afterList = list2.cloneNode(false);
      if (list2.tagName === "OL") afterList.setAttribute("start", String(start + index + 1));
      for (const item of after) afterList.appendChild(item);
      fragment.appendChild(afterList);
    }
    list2.replaceWith(fragment);
    return paragraph2;
  }
  function applyMarkdownBackspaceShortcut(root2) {
    const selection = window.getSelection();
    if (selection === null || selection.rangeCount === 0 || !selection.isCollapsed) return false;
    const range = selection.getRangeAt(0);
    if (!root2.contains(range.startContainer)) return false;
    const li = closestUp(root2, range.startContainer, (element) => element.tagName === "LI");
    if (li === null) return false;
    const list2 = li.parentElement;
    if (list2 === null || list2.tagName !== "UL" && list2.tagName !== "OL") return false;
    if (textBefore(li, range).replace(/\u200b/gu, "").trim() !== "") return false;
    const paragraph2 = liftListItem(li);
    if (paragraph2 === null) return false;
    putCaretAtStart(paragraph2);
    return true;
  }
  function isInsideCodeFence(text2, lineStart) {
    let fence = "";
    for (const line of text2.slice(0, lineStart).split(/\r?\n/u)) {
      const match = /^\s*(`{3,}|~{3,})/u.exec(line);
      if (match === null) continue;
      if (fence === "") fence = match[1];
      else if (match[1][0] === fence[0] && match[1].length >= fence.length) fence = "";
    }
    return fence !== "";
  }
  function applyMarkdownSourceTaskShortcut(text2, caret) {
    const lineStart = Math.max(0, text2.lastIndexOf("\n", caret - 1) + 1);
    const line = text2.slice(lineStart, caret);
    const match = /^([ \t]*)(?:[-*+][ \t]+)?\[([ xX]?)\][ \u00a0]$/u.exec(line);
    if (match === null) return null;
    if (isInsideCodeFence(text2, lineStart)) return null;
    const checked = match[2].toLowerCase() === "x";
    const prefix = `${match[1]}- [${checked ? "x" : " "}] `;
    const value = `${text2.slice(0, lineStart)}${prefix}${text2.slice(caret)}`;
    if (value === text2) return null;
    return { value, caret: lineStart + prefix.length };
  }
  function applyMarkdownSourceListTab(text2, selectionStart, selectionEnd, outdent) {
    const start = Math.max(0, Math.min(text2.length, selectionStart ?? 0));
    const end = Math.max(start, Math.min(text2.length, selectionEnd ?? start));
    const firstLineStart = text2.lastIndexOf("\n", Math.max(0, start - 1)) + 1;
    const endsAtLineStart = end > start && text2[end - 1] === "\n";
    const lastProbe = endsAtLineStart ? end - 1 : end;
    let lastLineEnd = text2.indexOf("\n", lastProbe);
    if (lastLineEnd === -1) lastLineEnd = text2.length;
    if (lastLineEnd < firstLineStart) return null;
    const slice = text2.slice(firstLineStart, lastLineEnd);
    const lines = slice.split("\n");
    const listPattern = /^([ \t]*)(?:[-*+]|\d+[.)])[ \t]+/u;
    let sawList = false;
    let changed = false;
    const newLines = lines.map((line) => {
      const match = listPattern.exec(line);
      if (match === null) return line;
      sawList = true;
      if (!outdent) {
        changed = true;
        return `    ${line}`;
      }
      if (match[1] === "") return line;
      const removed = match[1][0] === "	" ? 1 : Math.min(4, match[1].length);
      changed = true;
      return line.slice(removed);
    });
    if (!sawList) return null;
    if (!changed) return { value: text2, selectionStart: start, selectionEnd: end, changed: false };
    const newSlice = newLines.join("\n");
    const totalDelta = newSlice.length - slice.length;
    const mapOffset = (offset) => {
      let oldStart = firstLineStart;
      let newStart2 = firstLineStart;
      for (let index = 0; index < lines.length; index += 1) {
        const oldLength = lines[index].length;
        const newLength = newLines[index].length;
        if (offset <= oldStart + oldLength) {
          const relative = offset - oldStart;
          if (newLength >= oldLength) return newStart2 + relative + (newLength - oldLength);
          return newStart2 + Math.max(0, relative - (oldLength - newLength));
        }
        oldStart += oldLength + 1;
        newStart2 += newLength + 1;
      }
      return newStart2 + (offset - oldStart);
    };
    const newStart = mapOffset(start);
    const newEnd = endsAtLineStart ? end + totalDelta : mapOffset(end);
    const value = `${text2.slice(0, firstLineStart)}${newSlice}${text2.slice(lastLineEnd)}`;
    return { value, selectionStart: newStart, selectionEnd: newEnd, changed: true };
  }
  function indentListItem(li) {
    const list2 = li.parentElement;
    if (list2 === null || list2.tagName !== "UL" && list2.tagName !== "OL") return false;
    const previous = li.previousElementSibling;
    if (previous === null || previous.tagName !== "LI") return false;
    let sublist = previous.lastElementChild;
    if (sublist === null || sublist.tagName !== list2.tagName) {
      sublist = document.createElement(list2.tagName);
      for (const name of ["data-md-marker", "data-md-delimiter"]) {
        const value = list2.getAttribute(name);
        if (value !== null) sublist.setAttribute(name, value);
      }
      previous.appendChild(sublist);
    }
    sublist.appendChild(li);
    return true;
  }
  function outdentListItem(li) {
    const list2 = li.parentElement;
    if (list2 === null || list2.tagName !== "UL" && list2.tagName !== "OL") return false;
    const parentItem = list2.parentElement;
    if (parentItem === null || parentItem.tagName !== "LI") return false;
    const outerList = parentItem.parentElement;
    if (outerList === null || outerList.tagName !== "UL" && outerList.tagName !== "OL") return false;
    li.remove();
    if (list2.children.length === 0) list2.remove();
    parentItem.after(li);
    return true;
  }
  function applyMarkdownListTab(root2, outdent) {
    const selection = window.getSelection();
    if (selection === null || selection.rangeCount === 0) return { handled: false, changed: false };
    if (!root2.contains(selection.anchorNode) || !root2.contains(selection.focusNode)) {
      return { handled: false, changed: false };
    }
    const li = closestUp(root2, selection.anchorNode, (element) => element.tagName === "LI");
    const focusLi = closestUp(root2, selection.focusNode, (element) => element.tagName === "LI");
    if (li === null || li !== focusLi) return { handled: false, changed: false };
    if (li.parentElement === null || li.parentElement.tagName !== "UL" && li.parentElement.tagName !== "OL") {
      return { handled: false, changed: false };
    }
    const range = selection.getRangeAt(0);
    const startNode = range.startContainer;
    const startOffset = range.startOffset;
    const endNode = range.endContainer;
    const endOffset = range.endOffset;
    const changed = outdent ? outdentListItem(li) : indentListItem(li);
    if (changed) {
      const restored = document.createRange();
      restored.setStart(startNode, startOffset);
      restored.setEnd(endNode, endOffset);
      selection.removeAllRanges();
      selection.addRange(restored);
    }
    return { handled: true, changed };
  }
  function applyMarkdownListEnterShortcut(root2) {
    const current = selectionOf(root2);
    if (current === void 0 || !current.range.collapsed) return false;
    const li = closestUp(root2, current.range.startContainer, (element) => element.tagName === "LI");
    if (li === null || taskCheckboxOf(li) === null) return false;
    if (textAfter(li, current.range).replace(/\u200b/gu, "").trim() !== "") return false;
    const next2 = document.createElement("li");
    li.after(next2);
    convertListItemToTask(next2, false);
    return true;
  }

  // src/client.jsx
  var NS = "workspaceMarkdownEditor";
  var SERVICE = "workspaceMarkdownEditor";
  var TAB_KIND = "workspace-markdown";
  var TAB_ID = "@liuyaozhimali-tech/dsh-markdown-editor";
  var EMPTY_FORMAT = Object.freeze({
    bold: false,
    italic: false,
    strike: false,
    unordered: false,
    ordered: false,
    block: ""
  });
  var OUTLINE_SELECTOR = "h1,h2,h3,h4,h5,h6";
  var OUTLINE_STORAGE_KEY = "dsh.workspaceMarkdownEditor.outline.v1";
  function loadOutlinePreference() {
    try {
      return window.localStorage.getItem(OUTLINE_STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  }
  function saveOutlinePreference(open) {
    try {
      window.localStorage.setItem(OUTLINE_STORAGE_KEY, open ? "1" : "0");
    } catch {
    }
  }
  function readOutline(surface) {
    return [...surface.querySelectorAll(OUTLINE_SELECTOR)].map((heading2, index) => ({
      index,
      level: Number(heading2.tagName.slice(1)),
      text: (heading2.textContent ?? "").replace(/\u200b/gu, "").replace(/\s+/gu, " ").trim()
    }));
  }
  function sameOutline(left, right) {
    return left.length === right.length && left.every((item, index) => item.level === right[index].level && item.text === right[index].text);
  }
  var inject = ["slots", "locale", "sidebarRightTabs", "sidebarRight", "connection", "contextMenus"];
  var ZH = {
    "type.label": "Markdown \u7F16\u8F91\u5668",
    "header.reload": "\u91CD\u65B0\u8F7D\u5165",
    "header.save": "\u4FDD\u5B58",
    "header.saveTip": "\u4FDD\u5B58\uFF08\u2318/Ctrl + S\uFF09",
    "status.saving": "\u4FDD\u5B58\u4E2D\u2026",
    "status.unsaved": "\u672A\u4FDD\u5B58",
    "status.saved": "\u5DF2\u4FDD\u5B58",
    "view.label": "\u7F16\u8F91\u89C6\u56FE",
    "view.split": "\u7F16\u8F91+\u9884\u89C8",
    "view.source": "\u7F16\u8F91",
    "view.preview": "\u9884\u89C8",
    "view.rich": "\u5BCC\u6587\u672C",
    "view.sourceLabel": "Markdown \u6E90\u7801",
    "view.previewLabel": "\u6E32\u67D3\u9884\u89C8",
    "view.previewEmpty": "\u6E32\u67D3\u9884\u89C8\u4F1A\u663E\u793A\u5728\u8FD9\u91CC",
    "state.loading": "\u6B63\u5728\u8BFB\u53D6 Markdown\u2026",
    "state.loadFailed": "\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u4E2A Markdown \u6587\u4EF6",
    "state.noFileTitle": "\u8BF7\u4ECE\u5DE5\u4F5C\u533A\u6587\u4EF6\u6253\u5F00\u4E00\u4E2A Markdown \u6587\u4EF6",
    "state.noFileDetail": "\u5728\u53F3\u4FA7\u680F\u7684\u201C\u5DE5\u4F5C\u533A\u6587\u4EF6\u201D\u9875\u4E2D\uFF0C\u70B9\u51FB\u4EFB\u610F .md \u6216 .markdown \u6587\u4EF6\u5373\u53EF\u8FDB\u5165\u53EF\u89C6\u5316\u7F16\u8F91\u3002",
    "state.retry": "\u91CD\u8BD5",
    "editor.placeholder": "\u5F00\u59CB\u5199\u70B9\u4EC0\u4E48\u2026",
    "editor.label": "Markdown \u6B63\u6587",
    "editor.frontmatter": "YAML \u5143\u6570\u636E",
    "editor.frontmatterHint": "\u5143\u6570\u636E\u6309\u539F\u6587\u7F16\u8F91\uFF1B\u4E0B\u65B9\u6B63\u6587\u4F7F\u7528\u53EF\u89C6\u5316\u7F16\u8F91\u5668\u3002",
    "editor.linkHint": "\u2318/Ctrl + \u70B9\u51FB\u6253\u5F00\u94FE\u63A5",
    "toolbar.undo": "\u64A4\u9500",
    "toolbar.redo": "\u91CD\u505A",
    "toolbar.paragraph": "\u6B63\u6587",
    "toolbar.h1": "\u4E00\u7EA7\u6807\u9898",
    "toolbar.h2": "\u4E8C\u7EA7\u6807\u9898",
    "toolbar.h3": "\u4E09\u7EA7\u6807\u9898",
    "toolbar.bold": "\u52A0\u7C97",
    "toolbar.italic": "\u659C\u4F53",
    "toolbar.strike": "\u5220\u9664\u7EBF",
    "toolbar.inlineCode": "\u884C\u5185\u4EE3\u7801",
    "toolbar.bulletList": "\u9879\u76EE\u7B26\u53F7\u5217\u8868",
    "toolbar.orderedList": "\u7F16\u53F7\u5217\u8868",
    "toolbar.taskList": "\u4EFB\u52A1\u5217\u8868",
    "toolbar.quote": "\u5F15\u7528",
    "toolbar.codeBlock": "\u4EE3\u7801\u5757",
    "toolbar.link": "\u94FE\u63A5",
    "toolbar.table": "\u8868\u683C",
    "toolbar.divider": "\u5206\u9694\u7EBF",
    "toolbar.taskPlaceholder": "\u65B0\u4EFB\u52A1",
    "toolbar.codePlaceholder": "\u4EE3\u7801",
    "toolbar.tableHeader1": "\u5217 1",
    "toolbar.tableHeader2": "\u5217 2",
    "toolbar.tableCell1": "\u5185\u5BB9",
    "toolbar.tableCell2": "\u5185\u5BB9",
    "toolbar.label": "\u683C\u5F0F\u5DE5\u5177\u680F",
    "toolbar.outline": "\u5927\u7EB2",
    "toolbar.outlineShow": "\u663E\u793A\u6587\u6863\u5927\u7EB2",
    "toolbar.outlineHide": "\u9690\u85CF\u6587\u6863\u5927\u7EB2",
    "outline.label": "\u6587\u6863\u5927\u7EB2",
    "outline.empty": "\u5F53\u524D\u6587\u6863\u6CA1\u6709\u6807\u9898",
    "outline.untitled": "\uFF08\u7A7A\u6807\u9898\uFF09",
    "link.title": "\u7F16\u8F91\u94FE\u63A5",
    "link.label": "\u94FE\u63A5\u5730\u5740",
    "link.placeholder": "https://example.com \u6216 ./\u5176\u4ED6\u6587\u4EF6.md",
    "link.invalid": "\u8BF7\u8F93\u5165 http / https / mailto\u3001\u9875\u9762\u5185\u951A\u70B9\u6216\u76F8\u5BF9\u8DEF\u5F84\u94FE\u63A5\u3002",
    "link.selectionRequired": "\u8BF7\u5148\u628A\u5149\u6807\u653E\u5728\u6B63\u6587\u4E2D\uFF0C\u518D\u63D2\u5165\u94FE\u63A5\u3002",
    "notice.conflict": "\u6587\u4EF6\u5DF2\u5728\u5916\u90E8\u4FEE\u6539\uFF0C\u5F53\u524D\u5185\u5BB9\u6CA1\u6709\u4FDD\u5B58\u3002\u5148\u590D\u5236\u4F60\u7684 Markdown \u7248\u672C\uFF0C\u6216\u91CD\u65B0\u8F7D\u5165\u6700\u65B0\u6587\u4EF6\u3002",
    "notice.copyDraft": "\u590D\u5236\u6211\u7684 Markdown",
    "notice.copied": "\u5DF2\u590D\u5236",
    "notice.copyFailed": "\u65E0\u6CD5\u5199\u5165\u526A\u8D34\u677F\uFF0C\u8BF7\u624B\u52A8\u9009\u62E9\u5E76\u590D\u5236\u6B63\u6587\u3002",
    "notice.saveFailed": "\u4FDD\u5B58\u5931\u8D25\uFF1A{message}",
    "notice.readFailed": "\u8BFB\u53D6\u5931\u8D25\uFF1A{message}",
    "notice.detailReadFailed": "\u8BFB\u53D6\u6587\u4EF6\u65F6\u51FA\u9519\uFF1A{message}",
    "notice.detailSaveFailed": "\u5199\u5165\u6587\u4EF6\u65F6\u51FA\u9519\uFF1A{message}",
    "notice.saveFailedShort": "\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u6743\u9650\u6216\u78C1\u76D8\u72B6\u6001\u3002",
    "error.notFound": "\u6587\u4EF6\u6216\u76EE\u5F55\u4E0D\u5B58\u5728\u3002",
    "error.notFile": "\u8FD9\u4E2A\u8DEF\u5F84\u4E0D\u662F\u666E\u901A\u6587\u4EF6\u3002",
    "error.notMarkdown": "\u8FD9\u91CC\u53EA\u6253\u5F00 .md \u6216 .markdown \u6587\u4EF6\u3002",
    "error.tooLarge": "\u8FD9\u4E2A Markdown \u6587\u4EF6\u8D85\u8FC7 4 MB\uFF0C\u65E0\u6CD5\u5728\u8FD9\u91CC\u7F16\u8F91\u3002",
    "error.noWorkspace": "\u8FD9\u4E2A\u4F1A\u8BDD\u6CA1\u6709\u53EF\u7528\u7684\u5DE5\u4F5C\u533A\u76EE\u5F55\u3002",
    "error.outsideWorkspace": "\u8FD9\u4E2A\u8DEF\u5F84\u5728\u5DE5\u4F5C\u533A\u4E4B\u5916\uFF0C\u5DF2\u62D2\u7EDD\u64CD\u4F5C\u3002",
    "error.generic": "\u53D1\u751F\u4E86\u672A\u77E5\u9519\u8BEF\u3002",
    "dialog.cancel": "\u53D6\u6D88",
    "dialog.reloadTitle": "\u91CD\u65B0\u8F7D\u5165\u6587\u4EF6",
    "dialog.reloadCopy": "\u91CD\u65B0\u8F7D\u5165\u4F1A\u4E22\u5F03\u5F53\u524D\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u3002\u7EE7\u7EED\u5417\uFF1F",
    "dialog.discardAndReload": "\u4E22\u5F03\u4FEE\u6539\u5E76\u91CD\u65B0\u8F7D\u5165",
    "dialog.closeTitle": "\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539",
    "dialog.closeCopy": "\u5173\u95ED\u6807\u7B7E\u9875\u524D\uFF0C\u8981\u5148\u4FDD\u5B58\u8FD9\u4EFD Markdown \u5417\uFF1F",
    "dialog.saveAndClose": "\u4FDD\u5B58\u5E76\u5173\u95ED",
    "dialog.discardAndClose": "\u4E0D\u4FDD\u5B58\u5E76\u5173\u95ED",
    "dialog.closeBlocked": "\u8FD9\u4E2A Markdown \u6587\u4EF6\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u8BF7\u5148\u4FDD\u5B58\u6216\u653E\u5F03\u4FEE\u6539\u3002",
    "close.confirm": "\u8FD9\u4E2A Markdown \u6587\u4EF6\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\u3002\u4ECD\u8981\u5173\u95ED\u5417\uFF1F",
    "folder.dialogTitle": "\u65B0\u5EFA\u6587\u4EF6\u5939",
    "folder.newHere": "\u5728\u6B64\u65B0\u5EFA\u6587\u4EF6\u5939",
    "folder.rename": "\u91CD\u547D\u540D\u6587\u4EF6\u5939",
    "folder.renameConfirm": "\u91CD\u547D\u540D",
    "folder.renamePreview": "\u91CD\u547D\u540D\u4E3A\uFF1A{path}",
    "folder.renameTitle": "\u91CD\u547D\u540D\u6587\u4EF6\u5939",
    "folder.delete": "\u5220\u9664\u6587\u4EF6\u5939",
    "folder.deleteTitle": "\u5220\u9664\u6587\u4EF6\u5939",
    "folder.deleteCopy": "\u201C{name}\u201D\u53CA\u5176\u4E2D\u7684\u5168\u90E8\u5185\u5BB9\u5C06\u88AB\u6C38\u4E45\u5220\u9664\uFF0C\u65E0\u6CD5\u6062\u590D\u3002",
    "folder.deleteConfirm": "\u6C38\u4E45\u5220\u9664",
    "folder.nameLabel": "\u6587\u4EF6\u5939\u540D\u79F0",
    "folder.namePlaceholder": "\u4F8B\u5982\uFF1A\u65B0\u65B9\u6848",
    "folder.location": "\u4F4D\u7F6E\uFF1A{path}",
    "folder.preview": "\u5C06\u521B\u5EFA\uFF1A{path}",
    "folder.create": "\u521B\u5EFA",
    "folder.creating": "\u6B63\u5728\u521B\u5EFA\u2026",
    "folder.working": "\u5904\u7406\u4E2D\u2026",
    "folder.invalid": "\u8BF7\u8F93\u5165\u4E00\u4E2A\u4E0D\u542B\u659C\u6760\u3001\u5192\u53F7\u6216\u63A7\u5236\u5B57\u7B26\u7684\u540D\u79F0\u3002",
    "folder.exists": "\u5DF2\u7ECF\u6709\u540C\u540D\u7684\u6587\u4EF6\u6216\u6587\u4EF6\u5939\u3002",
    "folder.notDirectory": "\u5F53\u524D\u7236\u8DEF\u5F84\u4E0D\u662F\u6587\u4EF6\u5939\u3002",
    "folder.failed": "\u521B\u5EFA\u5931\u8D25\uFF1A{message}",
    "folder.renameFailed": "\u91CD\u547D\u540D\u5931\u8D25\uFF1A{message}",
    "folder.deleteFailed": "\u5220\u9664\u5931\u8D25\uFF1A{message}",
    "folder.moveFailed": "\u79FB\u52A8\u5931\u8D25\uFF1A{message}",
    "folder.moveTo": "\u79FB\u52A8\u5230\u2026",
    "folder.moveTitle": "\u79FB\u52A8\u6587\u4EF6\u5939",
    "folder.moveTargetLabel": "\u76EE\u6807\u6587\u4EF6\u5939\uFF08\u76F8\u5BF9\u5DE5\u4F5C\u533A\uFF1B\u7559\u7A7A = \u6839\u76EE\u5F55\uFF09",
    "folder.moveTargetPlaceholder": "\u4F8B\u5982\uFF1A\u9910\u996E/\u6B63\u9910",
    "folder.moveHint": "\u76EE\u6807\u6587\u4EF6\u5939\u5FC5\u987B\u5DF2\u5B58\u5728\uFF1B\u4E0D\u80FD\u79FB\u52A8\u5230\u5B83\u81EA\u8EAB\u6216\u5B83\u7684\u5B50\u76EE\u5F55\u91CC\u3002",
    "folder.moveConfirm": "\u79FB\u52A8\u5230\u6B64\u5904",
    "folder.unsavedTabs": "\u8BE5\u6587\u4EF6\u5939\u4E2D\u6709\u672A\u4FDD\u5B58\u7684 Markdown \u6807\u7B7E\u9875\u3002\u8BF7\u5148\u4FDD\u5B58\u6216\u5173\u95ED\u5B83\u4EEC\uFF0C\u518D\u91CD\u547D\u540D\u3001\u79FB\u52A8\u6216\u5220\u9664\u6587\u4EF6\u5939\u3002",
    "folder.retargetFailed": "\u6587\u4EF6\u5939\u64CD\u4F5C\u6210\u529F\uFF0C\u4F46\u90E8\u5206\u5DF2\u6253\u5F00\u7684 Markdown \u6807\u7B7E\u9875\u672A\u80FD\u6539\u5740\uFF0C\u8BF7\u5173\u95ED\u540E\u91CD\u65B0\u6253\u5F00\u3002",
    "folder.intoSelf": "\u4E0D\u80FD\u628A\u6587\u4EF6\u5939\u79FB\u52A8\u5230\u5B83\u81EA\u5DF1\u6216\u5B83\u7684\u5B50\u76EE\u5F55\u91CC\u3002",
    "folder.protectedRoot": "\u4E0D\u80FD\u91CD\u547D\u540D\u3001\u79FB\u52A8\u6216\u5220\u9664\u5DE5\u4F5C\u533A\u6839\u76EE\u5F55\u3002",
    "folder.symlink": "\u8FD9\u91CC\u4E0D\u652F\u6301\u91CD\u547D\u540D\u3001\u79FB\u52A8\u6216\u5220\u9664\u7B26\u53F7\u94FE\u63A5\u3002",
    "folder.created": "\u5DF2\u521B\u5EFA\u6587\u4EF6\u5939\uFF1A{name}",
    "folder.renamed": "\u5DF2\u91CD\u547D\u540D\u6587\u4EF6\u5939\uFF1A{name}",
    "folder.deleted": "\u5DF2\u5220\u9664\u6587\u4EF6\u5939\uFF1A{name}",
    "folder.moved": "\u5DF2\u79FB\u52A8\u6587\u4EF6\u5939\uFF1A{name}",
    "file.newTitle": "\u65B0\u5EFA Markdown \u6587\u4EF6",
    "file.newHere": "\u5728\u6B64\u65B0\u5EFA Markdown \u6587\u4EF6",
    "file.rename": "\u91CD\u547D\u540D\u6587\u4EF6",
    "file.renameConfirm": "\u91CD\u547D\u540D",
    "file.renameTitle": "\u91CD\u547D\u540D\u6587\u4EF6",
    "file.moveTo": "\u79FB\u52A8\u6587\u4EF6\u5230\u2026",
    "file.moveTitle": "\u79FB\u52A8\u6587\u4EF6",
    "file.moveTargetLabel": "\u76EE\u6807\u6587\u4EF6\u5939\uFF08\u76F8\u5BF9\u5DE5\u4F5C\u533A\uFF1B\u7559\u7A7A = \u6839\u76EE\u5F55\uFF09",
    "file.moveTargetPlaceholder": "\u4F8B\u5982\uFF1A\u9910\u996E/\u6B63\u9910",
    "file.moveHint": "\u76EE\u6807\u6587\u4EF6\u5939\u5FC5\u987B\u5DF2\u5B58\u5728\u3002",
    "file.moveConfirm": "\u79FB\u52A8\u5230\u6B64\u5904",
    "file.delete": "\u5220\u9664\u6587\u4EF6",
    "file.deleteTitle": "\u5220\u9664\u6587\u4EF6",
    "file.deleteCopy": "\u201C{name}\u201D\u5C06\u88AB\u6C38\u4E45\u5220\u9664\uFF0C\u65E0\u6CD5\u6062\u590D\u3002",
    "file.deleteConfirm": "\u6C38\u4E45\u5220\u9664",
    "file.nameLabel": "\u6587\u4EF6\u540D",
    "file.namePlaceholder": "\u4F8B\u5982\uFF1A\u65B0\u65B9\u6848.md",
    "file.newPreview": "\u5C06\u521B\u5EFA\uFF1A{path}",
    "file.renamePreview": "\u91CD\u547D\u540D\u4E3A\uFF1A{path}",
    "file.created": "\u5DF2\u521B\u5EFA\u6587\u4EF6\uFF1A{name}",
    "file.renamed": "\u5DF2\u91CD\u547D\u540D\u6587\u4EF6\uFF1A{name}",
    "file.moved": "\u5DF2\u79FB\u52A8\u6587\u4EF6\uFF1A{name}",
    "file.deleted": "\u5DF2\u5220\u9664\u6587\u4EF6\uFF1A{name}",
    "file.createFailed": "\u521B\u5EFA\u6587\u4EF6\u5931\u8D25\uFF1A{message}",
    "file.renameFailed": "\u91CD\u547D\u540D\u5931\u8D25\uFF1A{message}",
    "file.moveFailed": "\u79FB\u52A8\u5931\u8D25\uFF1A{message}",
    "file.deleteFailed": "\u5220\u9664\u5931\u8D25\uFF1A{message}",
    "link.confirm": "\u5E94\u7528\u94FE\u63A5"
  };
  var EN = {
    "type.label": "Markdown editor",
    "header.reload": "Reload",
    "header.save": "Save",
    "header.saveTip": "Save (\u2318/Ctrl + S)",
    "status.saving": "Saving\u2026",
    "status.unsaved": "Unsaved",
    "status.saved": "Saved",
    "view.label": "Editor view",
    "view.split": "Edit + preview",
    "view.source": "Markdown source",
    "view.preview": "Preview",
    "view.rich": "Rich text",
    "view.sourceLabel": "Markdown source",
    "view.previewLabel": "Rendered preview",
    "view.previewEmpty": "The rendered preview appears here",
    "state.loading": "Reading Markdown\u2026",
    "state.loadFailed": "Could not read this Markdown file",
    "state.noFileTitle": "Open a Markdown file from Workspace files",
    "state.noFileDetail": "In the right sidebar\u2019s Workspace files page, click any .md or .markdown file to edit it visually.",
    "state.retry": "Retry",
    "editor.placeholder": "Start writing\u2026",
    "editor.label": "Markdown body",
    "editor.frontmatter": "YAML metadata",
    "editor.frontmatterHint": "Edit metadata as raw text; the body below uses the visual editor.",
    "editor.linkHint": "\u2318/Ctrl + click to open link",
    "toolbar.undo": "Undo",
    "toolbar.redo": "Redo",
    "toolbar.paragraph": "Body text",
    "toolbar.h1": "Heading 1",
    "toolbar.h2": "Heading 2",
    "toolbar.h3": "Heading 3",
    "toolbar.bold": "Bold",
    "toolbar.italic": "Italic",
    "toolbar.strike": "Strikethrough",
    "toolbar.inlineCode": "Inline code",
    "toolbar.bulletList": "Bulleted list",
    "toolbar.orderedList": "Numbered list",
    "toolbar.taskList": "Task list",
    "toolbar.quote": "Blockquote",
    "toolbar.codeBlock": "Code block",
    "toolbar.link": "Link",
    "toolbar.table": "Table",
    "toolbar.divider": "Divider",
    "toolbar.taskPlaceholder": "New task",
    "toolbar.codePlaceholder": "code",
    "toolbar.tableHeader1": "Column 1",
    "toolbar.tableHeader2": "Column 2",
    "toolbar.tableCell1": "Cell",
    "toolbar.tableCell2": "Cell",
    "toolbar.label": "Formatting toolbar",
    "toolbar.outline": "Outline",
    "toolbar.outlineShow": "Show document outline",
    "toolbar.outlineHide": "Hide document outline",
    "outline.label": "Document outline",
    "outline.empty": "No headings in this document",
    "outline.untitled": "(Untitled heading)",
    "link.title": "Edit link",
    "link.label": "Link address",
    "link.placeholder": "https://example.com or ./other-file.md",
    "link.invalid": "Use an http, https, mailto, in-page anchor, or relative-path link.",
    "link.selectionRequired": "Place the caret in the Markdown body before inserting a link.",
    "notice.conflict": "This file changed on disk and your text was not saved. Copy your Markdown version first, or reload the latest file.",
    "notice.copyDraft": "Copy my Markdown",
    "notice.copied": "Copied",
    "notice.copyFailed": "Could not write to the clipboard. Select and copy the text manually.",
    "notice.saveFailed": "Save failed: {message}",
    "notice.readFailed": "Read failed: {message}",
    "notice.detailReadFailed": "Error reading the file: {message}",
    "notice.detailSaveFailed": "Error writing the file: {message}",
    "notice.saveFailedShort": "Save failed. Check the file permissions or disk state.",
    "error.notFound": "The file or folder does not exist.",
    "error.notFile": "That path is not a regular file.",
    "error.notMarkdown": "Only .md and .markdown files open here.",
    "error.tooLarge": "This Markdown file is larger than 4 MB and cannot be edited here.",
    "error.noWorkspace": "This session has no available workspace directory.",
    "error.outsideWorkspace": "That path is outside the workspace and was refused.",
    "error.generic": "An unknown error occurred.",
    "dialog.cancel": "Cancel",
    "dialog.reloadTitle": "Reload file",
    "dialog.reloadCopy": "Reloading discards your unsaved edits. Continue?",
    "dialog.discardAndReload": "Discard edits and reload",
    "dialog.closeTitle": "Unsaved changes",
    "dialog.closeCopy": "Save this Markdown file before closing the tab?",
    "dialog.saveAndClose": "Save and close",
    "dialog.discardAndClose": "Close without saving",
    "dialog.closeBlocked": "This Markdown file has unsaved changes. Save or discard them first.",
    "close.confirm": "This Markdown file has unsaved changes. Close it anyway?",
    "folder.dialogTitle": "New folder",
    "folder.newHere": "New folder here",
    "folder.rename": "Rename folder",
    "folder.renameConfirm": "Rename",
    "folder.renamePreview": "Rename to: {path}",
    "folder.renameTitle": "Rename folder",
    "folder.delete": "Delete folder",
    "folder.deleteTitle": "Delete folder",
    "folder.deleteCopy": "\u201C{name}\u201D and everything inside it will be permanently deleted and cannot be recovered.",
    "folder.deleteConfirm": "Delete permanently",
    "folder.nameLabel": "Folder name",
    "folder.namePlaceholder": "e.g. New proposal",
    "folder.location": "Location: {path}",
    "folder.preview": "Will create: {path}",
    "folder.create": "Create",
    "folder.creating": "Creating\u2026",
    "folder.working": "Working\u2026",
    "folder.invalid": "Enter a name without slashes, colons, or control characters.",
    "folder.exists": "A file or folder with that name already exists.",
    "folder.notDirectory": "The current parent path is not a folder.",
    "folder.failed": "Create failed: {message}",
    "folder.renameFailed": "Rename failed: {message}",
    "folder.deleteFailed": "Delete failed: {message}",
    "folder.moveFailed": "Move failed: {message}",
    "folder.moveTo": "Move to\u2026",
    "folder.moveTitle": "Move folder",
    "folder.moveTargetLabel": "Destination folder (workspace-relative; blank = root)",
    "folder.moveTargetPlaceholder": "e.g. Teams/Design",
    "folder.moveHint": "The destination must already exist. A folder cannot be moved inside itself.",
    "folder.moveConfirm": "Move here",
    "folder.unsavedTabs": "This folder contains unsaved Markdown tabs. Save or close them before renaming, moving, or deleting the folder.",
    "folder.retargetFailed": "Folder operation succeeded, but some open Markdown tabs could not be moved to the new path. Close and reopen them.",
    "folder.intoSelf": "A folder cannot be moved inside itself.",
    "folder.protectedRoot": "The workspace root cannot be renamed, moved, or deleted.",
    "folder.symlink": "Renaming, moving, or deleting symbolic links is not supported here.",
    "folder.created": "Created folder: {name}",
    "folder.renamed": "Renamed folder: {name}",
    "folder.deleted": "Deleted folder: {name}",
    "folder.moved": "Moved folder: {name}",
    "file.newTitle": "New Markdown file",
    "file.newHere": "New Markdown file here",
    "file.rename": "Rename file",
    "file.renameConfirm": "Rename",
    "file.renameTitle": "Rename file",
    "file.moveTo": "Move file to\u2026",
    "file.moveTitle": "Move file",
    "file.moveTargetLabel": "Destination folder (workspace-relative; blank = root)",
    "file.moveTargetPlaceholder": "e.g. Teams/Design",
    "file.moveHint": "The destination folder must already exist.",
    "file.moveConfirm": "Move here",
    "file.delete": "Delete file",
    "file.deleteTitle": "Delete file",
    "file.deleteCopy": "\u201C{name}\u201D will be permanently deleted and cannot be recovered.",
    "file.deleteConfirm": "Delete permanently",
    "file.nameLabel": "File name",
    "file.namePlaceholder": "e.g. New proposal.md",
    "file.newPreview": "Will create: {path}",
    "file.renamePreview": "Rename to: {path}",
    "file.created": "Created file: {name}",
    "file.renamed": "Renamed file: {name}",
    "file.moved": "Moved file: {name}",
    "file.deleted": "Deleted file: {name}",
    "file.createFailed": "Create file failed: {message}",
    "file.renameFailed": "Rename failed: {message}",
    "file.moveFailed": "Move failed: {message}",
    "file.deleteFailed": "Delete failed: {message}",
    "link.confirm": "Apply link"
  };
  var LOCALES = { zh: ZH, en: EN, ja: EN, es: EN, fr: EN, de: EN, ru: EN, pt: EN };
  function parseFileAddress(address) {
    const prefix = "dsh-resource://file/";
    try {
      if (typeof address !== "string" || !address.startsWith(prefix)) return void 0;
      const end = address.search(/[?#]/u);
      const [scope, ...rest] = address.slice(prefix.length, end === -1 ? void 0 : end).split("/");
      if (scope === "session") {
        const [id, ...segments] = rest;
        if (id === void 0 || id === "" || segments.length === 0) return void 0;
        return {
          scope,
          sessionId: decodeURIComponent(id),
          path: segments.map(decodeURIComponent).join("/")
        };
      }
      if (scope === "absolute") {
        const unc = rest[0] === "" && rest.length > 1;
        const segments = (unc ? rest.slice(1) : rest).map(decodeURIComponent);
        if (segments.length === 0 || segments[0] === "") return void 0;
        if (unc) return { scope, path: `//${segments.join("/")}` };
        return { scope, path: /^[A-Za-z]:$/u.test(segments[0]) ? segments.join("/") : `/${segments.join("/")}` };
      }
      return void 0;
    } catch {
      return void 0;
    }
  }
  function fileNameFromAddress(address) {
    const parsed = parseFileAddress(address);
    if (parsed === void 0) return "";
    const name = parsed.path.split("/").pop() ?? "";
    return name;
  }
  function displayPathOf(absolutePath, root2) {
    if (typeof absolutePath !== "string") return "";
    if (typeof root2 !== "string" || root2 === "") return absolutePath;
    const absolute = absolutePath.replace(/\\/gu, "/");
    const base = root2.replace(/\\/gu, "/").replace(/\/+$/u, "");
    if (absolute === base) return "";
    if (absolute.startsWith(`${base}/`)) {
      return absolute.slice(base.length + 1);
    }
    return absolutePath;
  }
  function errorCodeOf(error) {
    return error !== null && typeof error === "object" && typeof error.code === "string" ? error.code : void 0;
  }
  function errorMessageOf(error) {
    if (error instanceof Error) return error.message;
    if (error !== null && typeof error === "object" && typeof error.message === "string") return error.message;
    return String(error);
  }
  function describeError(error, t) {
    switch (errorCodeOf(error)) {
      case "workspace-md/not-found":
        return t("error.notFound");
      case "workspace-md/not-file":
        return t("error.notFile");
      case "workspace-md/not-markdown":
        return t("error.notMarkdown");
      case "workspace-md/too-large":
        return t("error.tooLarge");
      case "workspace-md/no-workspace":
        return t("error.noWorkspace");
      case "workspace-md/outside-workspace":
        return t("error.outsideWorkspace");
      case "workspace-md/conflict":
        return t("notice.conflict");
      case "workspace-md/read-failed":
        return t("notice.detailReadFailed", { message: errorMessageOf(error) });
      case "workspace-md/save-failed":
        return t("notice.detailSaveFailed", { message: errorMessageOf(error) });
      default:
        return errorMessageOf(error) || t("error.generic");
    }
  }
  function folderErrorMessage(error, t) {
    switch (errorCodeOf(error)) {
      case "workspace-md/name-invalid":
        return t("folder.invalid");
      case "workspace-md/exists":
        return t("folder.exists");
      case "workspace-md/not-directory":
        return t("folder.notDirectory");
      case "workspace-md/into-self":
        return t("folder.intoSelf");
      case "workspace-md/protected-root":
        return t("folder.protectedRoot");
      case "workspace-md/symlink":
        return t("folder.symlink");
      case "workspace-md/outside-workspace":
        return t("error.outsideWorkspace");
      default:
        return describeError(error, t);
    }
  }
  function tabKeyOf(sessionId, tabId) {
    return `${sessionId}:${tabId}`;
  }
  function escapeHtmlText(value) {
    return String(value).replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;").replace(/"/gu, "&quot;").replace(/'/gu, "&#39;");
  }
  function normalizeHref(value) {
    const href = value.trim();
    if (href === "") return null;
    if (href.startsWith("#")) return href;
    if (/^[A-Za-z][A-Za-z\d+.-]*:/u.test(href)) {
      const scheme = href.slice(0, href.indexOf(":") + 1).toLowerCase();
      return scheme === "http:" || scheme === "https:" || scheme === "mailto:" ? href : null;
    }
    if (href.startsWith("//")) return `https:${href}`;
    if (/^www\./iu.test(href)) return `https://${href}`;
    return href;
  }
  function isValidFolderName(value) {
    if (typeof value !== "string" || value === "" || value !== value.trim()) return false;
    if (value === "." || value === "..") return false;
    return !/[\\/:\u0000-\u001f\u007f]/u.test(value);
  }
  function normalizeClickPath(value) {
    const slash = value.replace(/\\/gu, "/");
    const unc = slash.startsWith("//");
    const drive = /^[A-Za-z]:\//u.test(slash);
    const prefix = unc ? "//" : drive ? slash.slice(0, 3) : slash.startsWith("/") ? "/" : "";
    const rest = unc ? slash.slice(2) : drive ? slash.slice(3) : slash.replace(/^\/+/u, "");
    const parts = [];
    for (const part of rest.split("/")) {
      if (part === "" || part === ".") continue;
      if (part === "..") parts.pop();
      else parts.push(part);
    }
    return prefix + parts.join("/");
  }
  function localLinkPath(documentPath, href) {
    const end = href.search(/[?#]/u);
    let decoded;
    try {
      decoded = decodeURIComponent(end === -1 ? href : href.slice(0, end));
    } catch {
      return void 0;
    }
    if (decoded === "" || decoded.startsWith("#")) return void 0;
    if (/^(?:\/|[A-Za-z]:[\\/]|\\\\)/u.test(decoded)) return normalizeClickPath(decoded);
    const base = documentPath.replace(/[^\\/]*$/u, "");
    return normalizeClickPath(`${base}${decoded}`);
  }
  function sessionFileAddress(sessionId, path) {
    const encodedPath = path.replace(/\\/gu, "/").replace(/^(?:\.\/)+/u, "").split("/").map((segment) => encodeURIComponent(segment).replace(/%3A/giu, ":")).join("/");
    return `dsh-resource://file/session/${encodeURIComponent(sessionId)}/${encodedPath}`;
  }
  async function copyMarkdownText(text2) {
    try {
      if (navigator.clipboard !== void 0 && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text2);
        return;
      }
    } catch {
    }
    const scratch = document.createElement("textarea");
    scratch.value = text2;
    scratch.setAttribute("readonly", "");
    scratch.style.position = "fixed";
    scratch.style.opacity = "0";
    document.body.appendChild(scratch);
    try {
      scratch.select();
      if (!document.execCommand("copy")) throw new Error("copy command refused");
    } finally {
      scratch.remove();
    }
  }
  function trimDirectoryPath(value) {
    const normalized = value.replace(/\\/gu, "/");
    return normalized.length > 1 ? normalized.replace(/\/+$/u, "") : normalized;
  }
  function isWithinDirectory(root2, path) {
    const base = trimDirectoryPath(root2);
    const target = trimDirectoryPath(path);
    return target === base || target.startsWith(base.endsWith("/") ? base : `${base}/`);
  }
  function parentDirectoryOf(value) {
    const normalized = trimDirectoryPath(value);
    const slash = Math.max(normalized.lastIndexOf("/"), normalized.lastIndexOf("\\"));
    if (slash < 0) return "";
    return slash === 0 ? normalized.slice(0, 1) : normalized.slice(0, slash);
  }
  function resolveFolderTargetPath(root2, value) {
    const input = value.trim();
    if (input === "") return trimDirectoryPath(root2);
    if (/^(?:\/|[A-Za-z]:[\\/]|\\\\)/u.test(input)) return normalizeClickPath(input);
    const base = trimDirectoryPath(root2);
    return normalizeClickPath(base.endsWith("/") ? `${base}${input}` : `${base}/${input}`);
  }
  var knownRoots = /* @__PURE__ */ new Map();
  function rememberWorkspaceRoot(sessionId, root2) {
    if (typeof sessionId === "string" && typeof root2 === "string" && root2 !== "") {
      knownRoots.set(sessionId, trimDirectoryPath(root2));
    }
  }
  var folderDialogRequest = null;
  var folderDialogSerial = 0;
  var folderDialogListeners = /* @__PURE__ */ new Set();
  function notifyFolderDialogChanged() {
    for (const listener of folderDialogListeners) {
      try {
        listener();
      } catch {
      }
    }
  }
  function subscribeFolderDialog(listener) {
    folderDialogListeners.add(listener);
    return () => folderDialogListeners.delete(listener);
  }
  function getFolderDialogSnapshot() {
    return folderDialogRequest;
  }
  function openFolderDialog(request) {
    folderDialogSerial += 1;
    folderDialogRequest = { ...request, serial: folderDialogSerial };
    notifyFolderDialogChanged();
  }
  function closeFolderDialog() {
    if (folderDialogRequest === null) return;
    folderDialogRequest = null;
    notifyFolderDialogChanged();
  }
  function closestAnchor(node) {
    if (node === null || node === void 0) return null;
    const element = node.nodeType === 1 ? node : node.parentElement;
    return element && typeof element.closest === "function" ? element.closest("a") : null;
  }
  function Modal({ title, children, onDismiss }) {
    const ref = (0, import_react.useRef)(null);
    const dismissRef = (0, import_react.useRef)(onDismiss);
    dismissRef.current = onDismiss;
    (0, import_react.useEffect)(() => {
      const dialog = ref.current;
      const previous = document.activeElement;
      const focusable = dialog !== null ? [...dialog.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')] : [];
      const preferred = dialog?.querySelector("[data-autofocus]") ?? focusable[0] ?? dialog;
      if (preferred !== null && typeof preferred.focus === "function") preferred.focus();
      const onKeyDown = (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          dismissRef.current();
          return;
        }
        if (event.key !== "Tab") return;
        const nodes = [...ref.current?.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])') ?? []];
        if (nodes.length === 0) {
          event.preventDefault();
          return;
        }
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && (document.activeElement === first || !ref.current?.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      };
      document.addEventListener("keydown", onKeyDown, true);
      return () => {
        document.removeEventListener("keydown", onKeyDown, true);
        if (previous !== null && typeof previous.focus === "function" && document.contains(previous)) previous.focus();
      };
    }, []);
    return (0, import_react_dom.createPortal)(
      /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-modal-backdrop", onMouseDown: (event) => {
        if (event.target === event.currentTarget) onDismiss();
      } }, /* @__PURE__ */ import_react.default.createElement("div", { ref, className: "wm-modal", role: "dialog", "aria-modal": "true", "aria-label": title, tabIndex: -1 }, /* @__PURE__ */ import_react.default.createElement("h2", { className: "wm-modal-title" }, title), children)),
      document.body
    );
  }
  function MarkdownFileIcon({ size = 16 }) {
    return /* @__PURE__ */ import_react.default.createElement("svg", { viewBox: "0 0 20 20", width: size, height: size, "aria-hidden": "true", focusable: "false" }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M4 2.5h8l4 4v11H4z", fill: "none", stroke: "currentColor", strokeWidth: "1.4", strokeLinejoin: "round" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M12 2.5v4h4M6.5 11.5h7M6.5 14.5h4.5", fill: "none", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" }));
  }
  function makeRpc(connection) {
    return async function rpc(method, args, signal) {
      const result = await connection.rpc.call("/api", `${SERVICE}/${method}`, { args }, signal);
      if (!result.ok) {
        const error = new Error(result.error.message);
        error.code = result.error.code;
        error.details = result.error.details;
        throw error;
      }
      const value = result.value;
      if (value !== null && typeof value === "object" && typeof value.ok === "boolean") {
        if (value.ok) return value.value;
        const error = new Error(typeof value.message === "string" ? value.message : "Workspace Markdown request failed");
        error.code = value.code;
        error.details = value.details;
        throw error;
      }
      return value;
    };
  }
  function createEditorComponent(rpc) {
    return function WorkspaceMarkdownEditor(props) {
      const { sessionId, useTabInfo, t: translate, renderFactorySlot } = props;
      const { tab } = useTabInfo();
      const file = (0, import_react.useMemo)(() => parseFileAddress(tab.contentId), [tab.contentId]);
      const path = file?.path;
      const [doc, setDoc] = (0, import_react.useState)(null);
      const [loading, setLoading] = (0, import_react.useState)(true);
      const [loadError, setLoadError] = (0, import_react.useState)(null);
      const [frontmatterText, setFrontmatterText] = (0, import_react.useState)("");
      const [sourceText, setSourceText] = (0, import_react.useState)("");
      const [viewMode, setViewMode] = (0, import_react.useState)("rich");
      const [dirty, setDirty] = (0, import_react.useState)(false);
      const [format, setFormat] = (0, import_react.useState)(EMPTY_FORMAT);
      const [outlineOpen, setOutlineOpen] = (0, import_react.useState)(loadOutlinePreference);
      const [outlineItems, setOutlineItems] = (0, import_react.useState)([]);
      const [outlineActive, setOutlineActive] = (0, import_react.useState)(-1);
      const [saving, setSaving] = (0, import_react.useState)(false);
      const [notice, setNotice] = (0, import_react.useState)(null);
      const [copied, setCopied] = (0, import_react.useState)(false);
      const [dialog, setDialog] = (0, import_react.useState)(null);
      const [linkOpen, setLinkOpen] = (0, import_react.useState)(false);
      const [linkValue, setLinkValue] = (0, import_react.useState)("");
      const [linkError, setLinkError] = (0, import_react.useState)("");
      const linkInputId = (0, import_react.useId)();
      const linkErrorId = (0, import_react.useId)();
      const [reloadKey, setReloadKey] = (0, import_react.useState)(0);
      const rootRef = (0, import_react.useRef)(null);
      const toolbarRef = (0, import_react.useRef)(null);
      const surfaceRef = (0, import_react.useRef)(null);
      const sourceRef = (0, import_react.useRef)(null);
      const sourceCaretRef = (0, import_react.useRef)(null);
      const focusAfterViewChangeRef = (0, import_react.useRef)(false);
      const lastRangeRef = (0, import_react.useRef)(null);
      const linkRangeRef = (0, import_react.useRef)(null);
      const savingRef = (0, import_react.useRef)(false);
      const editSerialRef = (0, import_react.useRef)(0);
      const saveRef = (0, import_react.useRef)(null);
      const formatRef = (0, import_react.useRef)(EMPTY_FORMAT);
      const composingRef = (0, import_react.useRef)(false);
      const richBaselineRef = (0, import_react.useRef)("");
      const key = tabKeyOf(sessionId, tab.id);
      const markChanged = (0, import_react.useCallback)(() => {
        editSerialRef.current += 1;
        setDirty(true);
      }, []);
      const toggleOutline = (0, import_react.useCallback)(() => {
        setOutlineOpen((open) => {
          const next2 = !open;
          saveOutlinePreference(next2);
          return next2;
        });
      }, []);
      const jumpToOutline = (0, import_react.useCallback)((index) => {
        const surface = surfaceRef.current;
        if (surface === null) return;
        const heading2 = [...surface.querySelectorAll(OUTLINE_SELECTOR)][index];
        if (heading2 === void 0) return;
        const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
        heading2.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
        setOutlineActive(index);
      }, []);
      const openFromFileNavigator = (0, import_react.useCallback)((address) => {
        tab.actions.openResource(address, { replaceTab: true });
      }, [tab.actions]);
      (0, import_react.useEffect)(() => {
        if (path === void 0) {
          setDoc(null);
          setLoadError(null);
          setLoading(false);
          return void 0;
        }
        const controller = new AbortController();
        setLoading(true);
        setLoadError(null);
        setDoc(null);
        setSourceText("");
        setDirty(false);
        setNotice(null);
        setDialog(null);
        setLinkOpen(false);
        setFormat(EMPTY_FORMAT);
        formatRef.current = EMPTY_FORMAT;
        setOutlineItems([]);
        setOutlineActive(-1);
        lastRangeRef.current = null;
        (async () => {
          try {
            const result = await rpc("readMarkdown", { sessionId, path }, controller.signal);
            if (controller.signal.aborted) return;
            const eol = result.text.includes("\r\n") ? "\r\n" : "\n";
            const normalized = result.text.replace(/\r\n?/gu, "\n");
            const split = splitFrontmatter(normalized);
            const html3 = markdownToEditorHtml(split.body, {
              absolutePath: result.absolutePath,
              baseUri: document.baseURI
            });
            setFrontmatterText(split.frontmatter);
            setSourceText(split.body);
            setDoc({
              html: html3,
              absolutePath: result.absolutePath,
              root: result.root,
              version: result.version,
              bom: split.bom,
              eol,
              loadId: `${reloadKey}:${Date.now()}`
            });
            setLoading(false);
            editSerialRef.current = 0;
            focusAfterViewChangeRef.current = true;
          } catch (error) {
            if (controller.signal.aborted) return;
            setLoadError(error);
            setLoading(false);
          }
        })();
        return () => controller.abort();
      }, [sessionId, path, reloadKey, rpc]);
      (0, import_react.useLayoutEffect)(() => {
        ensureMarkdownStyle();
        const surface = surfaceRef.current;
        if (surface === null || doc === null) return;
        surface.innerHTML = doc.html;
        for (const anchor of surface.querySelectorAll("a")) {
          const existing = anchor.getAttribute("title");
          const hint = translate("editor.linkHint");
          anchor.setAttribute("title", existing === null || existing === "" ? hint : `${existing} \xB7 ${hint}`);
        }
        try {
          document.execCommand("styleWithCSS", false, false);
        } catch {
        }
        richBaselineRef.current = surface.innerHTML;
        lastRangeRef.current = null;
      }, [doc?.loadId]);
      (0, import_react.useEffect)(() => {
        if (viewMode !== "rich" || !outlineOpen) return void 0;
        const surface = surfaceRef.current;
        if (surface === null) return void 0;
        const update = () => setOutlineItems((current) => {
          const next2 = readOutline(surface);
          return sameOutline(current, next2) ? current : next2;
        });
        update();
        const observer = new MutationObserver(update);
        observer.observe(surface, { childList: true, subtree: true, characterData: true });
        return () => observer.disconnect();
      }, [doc?.loadId, outlineOpen, viewMode]);
      (0, import_react.useEffect)(() => {
        if (viewMode !== "rich" || !outlineOpen) return void 0;
        const surface = surfaceRef.current;
        const scroller = surface?.closest?.(".wm-content");
        if (surface === null || scroller === null || scroller === void 0) return void 0;
        const updateActive = () => {
          const headings = [...surface.querySelectorAll(OUTLINE_SELECTOR)];
          const threshold = scroller.getBoundingClientRect().top + 24;
          let active = -1;
          for (let index = 0; index < headings.length; index += 1) {
            if (headings[index].getBoundingClientRect().top <= threshold) active = index;
          }
          setOutlineActive(active);
        };
        updateActive();
        scroller.addEventListener("scroll", updateActive, { passive: true });
        return () => scroller.removeEventListener("scroll", updateActive);
      }, [doc?.loadId, outlineItems, outlineOpen, viewMode]);
      (0, import_react.useEffect)(() => {
        if (!dirty) return void 0;
        const entry = {
          sessionId,
          path: path === void 0 ? void 0 : trimDirectoryPath(path),
          requestClose: () => setDialog("close"),
          allowClose: false
        };
        dirtyTabs.set(key, entry);
        notifyDirtyChanged();
        return () => {
          if (dirtyTabs.get(key) === entry) {
            dirtyTabs.delete(key);
            notifyDirtyChanged();
          }
        };
      }, [dirty, key, path, sessionId]);
      (0, import_react.useEffect)(() => {
        if (!copied) return void 0;
        const timer = setTimeout(() => setCopied(false), 2e3);
        return () => clearTimeout(timer);
      }, [copied]);
      (0, import_react.useEffect)(() => {
        if (!dirty) return void 0;
        const onBeforeUnload = (event) => {
          event.preventDefault();
          event.returnValue = "";
        };
        window.addEventListener("beforeunload", onBeforeUnload);
        return () => window.removeEventListener("beforeunload", onBeforeUnload);
      }, [dirty]);
      const refreshFormatState = (0, import_react.useCallback)(() => {
        const surface = surfaceRef.current;
        const selection = window.getSelection();
        if (surface === null || selection === null || selection.rangeCount === 0 || selection.anchorNode === null || !surface.contains(selection.anchorNode)) return;
        const queryState = (command) => {
          try {
            return typeof document.queryCommandState === "function" && document.queryCommandState(command);
          } catch {
            return false;
          }
        };
        let block2 = "";
        try {
          block2 = String(document.queryCommandValue?.("formatBlock") ?? "").toLowerCase();
        } catch {
          block2 = "";
        }
        const next2 = {
          bold: queryState("bold"),
          italic: queryState("italic"),
          strike: queryState("strikeThrough"),
          unordered: queryState("insertUnorderedList"),
          ordered: queryState("insertOrderedList"),
          block: block2
        };
        if (next2.bold === formatRef.current.bold && next2.italic === formatRef.current.italic && next2.strike === formatRef.current.strike && next2.unordered === formatRef.current.unordered && next2.ordered === formatRef.current.ordered && next2.block === formatRef.current.block) return;
        formatRef.current = next2;
        setFormat(next2);
      }, []);
      (0, import_react.useEffect)(() => {
        const onSelectionChange = () => {
          const selection = window.getSelection();
          const surface = surfaceRef.current;
          if (selection === null || selection.rangeCount === 0 || surface === null) return;
          const range = selection.getRangeAt(0);
          if (surface.contains(range.commonAncestorContainer)) lastRangeRef.current = range.cloneRange();
          refreshFormatState();
        };
        document.addEventListener("selectionchange", onSelectionChange);
        return () => document.removeEventListener("selectionchange", onSelectionChange);
      }, [refreshFormatState]);
      const restoreSelection = (0, import_react.useCallback)(() => {
        const surface = surfaceRef.current;
        if (surface === null) return null;
        const selection = window.getSelection();
        if (selection !== null && selection.rangeCount > 0 && surface.contains(selection.anchorNode)) {
          return selection.getRangeAt(0);
        }
        const saved = lastRangeRef.current;
        if (saved !== null && surface.contains(saved.commonAncestorContainer)) {
          surface.focus();
          selection.removeAllRanges();
          selection.addRange(saved);
          return saved;
        }
        surface.focus();
        const range = document.createRange();
        range.selectNodeContents(surface);
        range.collapse(false);
        selection.removeAllRanges();
        selection.addRange(range);
        return range;
      }, []);
      const runCommand = (0, import_react.useCallback)((command, value) => {
        restoreSelection();
        try {
          document.execCommand(command, false, value);
        } catch {
        }
        markChanged();
        refreshFormatState();
      }, [markChanged, refreshFormatState, restoreSelection]);
      const insertInlineCode = (0, import_react.useCallback)(() => {
        const range = restoreSelection();
        if (range === null) return;
        const code = document.createElement("code");
        code.textContent = range.collapsed ? translate("toolbar.codePlaceholder") : range.toString();
        if (!range.collapsed) range.deleteContents();
        range.insertNode(code);
        const selection = window.getSelection();
        const after = document.createRange();
        after.setStartAfter(code);
        after.collapse(true);
        selection.removeAllRanges();
        selection.addRange(after);
        markChanged();
      }, [markChanged, restoreSelection, translate]);
      const insertTaskList = (0, import_react.useCallback)(() => {
        restoreSelection();
        const placeholder = escapeHtmlText(translate("toolbar.taskPlaceholder"));
        try {
          document.execCommand("insertHTML", false, `<ul><li><input type="checkbox"> ${placeholder}</li></ul>`);
        } catch {
        }
        markChanged();
      }, [markChanged, restoreSelection, translate]);
      const insertTable = (0, import_react.useCallback)(() => {
        restoreSelection();
        const a = escapeHtmlText(translate("toolbar.tableHeader1"));
        const b = escapeHtmlText(translate("toolbar.tableHeader2"));
        const c = escapeHtmlText(translate("toolbar.tableCell1"));
        const d = escapeHtmlText(translate("toolbar.tableCell2"));
        const table = `<table><thead><tr><th>${a}</th><th>${b}</th></tr></thead><tbody><tr><td>${c}</td><td>${d}</td></tr></tbody></table><p><br></p>`;
        try {
          document.execCommand("insertHTML", false, table);
        } catch {
        }
        markChanged();
      }, [markChanged, restoreSelection, translate]);
      const openLinkDialog = (0, import_react.useCallback)(() => {
        const range = restoreSelection();
        if (range === null) return;
        linkRangeRef.current = range.cloneRange();
        const existing = closestAnchor(range.commonAncestorContainer);
        setLinkValue(existing?.getAttribute("href") ?? "https://");
        setLinkError("");
        setLinkOpen(true);
      }, [restoreSelection]);
      const applyLink = (0, import_react.useCallback)(() => {
        const href = normalizeHref(linkValue);
        if (href === null) {
          setLinkError(translate("link.invalid"));
          return;
        }
        const surface = surfaceRef.current;
        if (surface === null) {
          setLinkError(translate("link.selectionRequired"));
          return;
        }
        const saved = linkRangeRef.current;
        const range = saved !== null && surface.contains(saved.commonAncestorContainer) ? saved : null;
        if (range === null) {
          setLinkError(translate("link.selectionRequired"));
          return;
        }
        setLinkOpen(false);
        setLinkError("");
        surface.focus();
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        const existing = closestAnchor(range.commonAncestorContainer);
        if (existing !== null) {
          existing.setAttribute("href", href);
          existing.setAttribute("rel", "noopener noreferrer");
        } else if (!range.collapsed) {
          try {
            document.execCommand("createLink", false, href);
          } catch {
          }
        } else {
          const anchor = document.createElement("a");
          anchor.setAttribute("href", href);
          anchor.setAttribute("rel", "noopener noreferrer");
          anchor.textContent = href;
          range.insertNode(anchor);
          const after = document.createRange();
          after.setStartAfter(anchor);
          after.collapse(true);
          selection.removeAllRanges();
          selection.addRange(after);
        }
        markChanged();
      }, [linkValue, markChanged, translate]);
      const composeMarkdownText = (0, import_react.useCallback)((frontmatter, bodyText, currentDoc) => {
        let body = String(bodyText ?? "").replace(/\r\n?/gu, "\n").replace(/^\n+|\n+$/gu, "");
        let fm = frontmatter.replace(/\r\n?/gu, "\n");
        if (fm !== "") fm = `${fm.replace(/\n*$/u, "")}
`;
        let text2 = `${currentDoc.bom}${fm}${body === "" ? "" : `${body}
`}`;
        if (currentDoc.eol === "\r\n") text2 = text2.replace(/\n/gu, "\r\n");
        return text2;
      }, []);
      const richHtmlToMarkdown = (0, import_react.useCallback)((html3) => {
        const template = document.createElement("template");
        template.innerHTML = html3;
        const hint = translate("editor.linkHint");
        for (const anchor of template.content.querySelectorAll("a")) {
          const title = anchor.getAttribute("title");
          if (title === hint) anchor.removeAttribute("title");
          else if (title !== null && title.endsWith(` \xB7 ${hint}`)) {
            anchor.setAttribute("title", title.slice(0, -hint.length - 3));
          }
        }
        return editorHtmlToMarkdown(template.innerHTML);
      }, [translate]);
      const changedRichBodyText = (0, import_react.useCallback)((html3) => {
        if (richBaselineRef.current === "") return richHtmlToMarkdown(html3);
        const base = richHtmlToMarkdown(richBaselineRef.current);
        const next2 = richHtmlToMarkdown(html3);
        return rebaseMarkdownEdit(sourceText, base, next2);
      }, [richHtmlToMarkdown, sourceText]);
      const saveDocument = (0, import_react.useCallback)(async () => {
        if (!dirty || doc === null || path === void 0 || savingRef.current) return false;
        const surface = surfaceRef.current;
        const richUnchanged = viewMode === "rich" && surface !== null && surface.innerHTML === richBaselineRef.current;
        const bodyText = viewMode === "rich" && !richUnchanged ? changedRichBodyText(surface === null ? doc.html : surface.innerHTML) : sourceText;
        const content = composeMarkdownText(frontmatterText, bodyText, doc);
        const serialAtStart = editSerialRef.current;
        savingRef.current = true;
        setSaving(true);
        setNotice(null);
        setCopied(false);
        try {
          const result = await rpc("saveMarkdown", {
            sessionId,
            path,
            content,
            expectedVersion: doc.version
          });
          setDoc((current) => current === null ? current : { ...current, version: result.version });
          if (editSerialRef.current === serialAtStart) setDirty(false);
          return true;
        } catch (error) {
          const conflict = errorCodeOf(error) === "workspace-md/conflict";
          setNotice(conflict ? { kind: "conflict", message: translate("notice.conflict") } : { kind: "error", message: translate("notice.saveFailed", { message: describeError(error, translate) }) });
          return false;
        } finally {
          savingRef.current = false;
          setSaving(false);
        }
      }, [changedRichBodyText, composeMarkdownText, dirty, doc, frontmatterText, path, rpc, sessionId, sourceText, translate, viewMode]);
      saveRef.current = saveDocument;
      const switchViewMode = (0, import_react.useCallback)((next2) => {
        if (doc === null || next2 === viewMode) return;
        if (viewMode === "rich") {
          const surface = surfaceRef.current;
          const html3 = surface === null ? doc.html : surface.innerHTML;
          if (surface === null || html3 !== richBaselineRef.current) {
            setSourceText(changedRichBodyText(html3));
          }
        } else if (next2 === "rich") {
          const html3 = markdownToEditorHtml(sourceText, {
            absolutePath: doc.absolutePath,
            baseUri: document.baseURI
          });
          setDoc((current) => current === null ? current : { ...current, html: html3, loadId: `${reloadKey}:${Date.now()}:view` });
        }
        setViewMode(next2);
        focusAfterViewChangeRef.current = next2 !== "preview";
      }, [changedRichBodyText, doc, reloadKey, sourceText, viewMode]);
      const copyDraft = (0, import_react.useCallback)(async () => {
        if (doc === null) return;
        const surface = surfaceRef.current;
        const richUnchanged = viewMode === "rich" && surface !== null && surface.innerHTML === richBaselineRef.current;
        const bodyText = viewMode === "rich" && !richUnchanged ? changedRichBodyText(surface === null ? doc.html : surface.innerHTML) : sourceText;
        try {
          await copyMarkdownText(composeMarkdownText(frontmatterText, bodyText, doc));
          setCopied(true);
        } catch {
          setNotice({ kind: "error", message: translate("notice.copyFailed") });
        }
      }, [changedRichBodyText, composeMarkdownText, doc, frontmatterText, sourceText, translate, viewMode]);
      const reloadNow = (0, import_react.useCallback)(() => {
        setDialog(null);
        const entry = dirtyTabs.get(key);
        if (entry !== void 0) {
          dirtyTabs.delete(key);
          notifyDirtyChanged();
        }
        setDirty(false);
        setReloadKey((value) => value + 1);
      }, [key]);
      const closeTabNow = (0, import_react.useCallback)(() => {
        const entry = dirtyTabs.get(key);
        if (entry !== void 0) entry.allowClose = true;
        tab.actions.close();
      }, [key, tab.actions]);
      const requestReload = (0, import_react.useCallback)(() => {
        if (dirty) setDialog("reload");
        else reloadNow();
      }, [dirty, reloadNow]);
      const saveAndClose = (0, import_react.useCallback)(async () => {
        setDialog(null);
        const saved = await saveDocument();
        if (saved) closeTabNow();
      }, [closeTabNow, saveDocument]);
      const discardAndClose = (0, import_react.useCallback)(() => {
        setDialog(null);
        closeTabNow();
      }, [closeTabNow]);
      const setToolbarNode = (0, import_react.useCallback)((node) => {
        toolbarRef.current = node;
        if (node === null) return;
        const buttons = [...node.querySelectorAll("button:not([disabled])")];
        buttons.forEach((button, index) => {
          button.tabIndex = index === 0 ? 0 : -1;
        });
      }, []);
      const handleToolbarKeyDown = (0, import_react.useCallback)((event) => {
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
        const buttons = [...toolbarRef.current?.querySelectorAll("button:not([disabled])") ?? []];
        if (buttons.length === 0) return;
        const current = buttons.indexOf(document.activeElement);
        if (current === -1) return;
        event.preventDefault();
        let next2 = current;
        if (event.key === "ArrowRight") next2 = (current + 1) % buttons.length;
        if (event.key === "ArrowLeft") next2 = (current - 1 + buttons.length) % buttons.length;
        if (event.key === "Home") next2 = 0;
        if (event.key === "End") next2 = buttons.length - 1;
        buttons.forEach((button, index) => {
          button.tabIndex = index === next2 ? 0 : -1;
        });
        buttons[next2].focus();
      }, []);
      (0, import_react.useEffect)(() => {
        const onKeyDown = (event) => {
          if (!tab.visible) return;
          if (event.isComposing) return;
          if (rootRef.current === null || !(event.target instanceof Node) || !rootRef.current.contains(event.target)) return;
          if ((event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === "s") {
            event.preventDefault();
            event.stopPropagation();
            void saveRef.current?.();
          }
        };
        window.addEventListener("keydown", onKeyDown, true);
        return () => window.removeEventListener("keydown", onKeyDown, true);
      }, [tab.visible]);
      const previewHtml = (0, import_react.useMemo)(() => {
        if (doc === null || viewMode === "rich" || viewMode === "source") return "";
        try {
          return markdownToEditorHtml(sourceText, {
            absolutePath: doc.absolutePath,
            baseUri: document.baseURI
          });
        } catch {
          return "";
        }
      }, [doc, sourceText, viewMode]);
      (0, import_react.useLayoutEffect)(() => {
        const caret = sourceCaretRef.current;
        if (caret === null) return;
        const input = sourceRef.current;
        if (input === null) {
          sourceCaretRef.current = null;
          return;
        }
        input.setSelectionRange(caret.start, caret.end);
        sourceCaretRef.current = null;
      }, [sourceText]);
      (0, import_react.useLayoutEffect)(() => {
        if (viewMode !== "source" && viewMode !== "split") return void 0;
        const input = sourceRef.current;
        if (input === null) return void 0;
        const resize = () => {
          const active = sourceRef.current;
          if (active === null) return;
          active.style.height = "auto";
          const available = active.parentElement?.clientHeight ?? 0;
          active.style.height = `${Math.max(active.scrollHeight, available, 1)}px`;
        };
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
      }, [doc?.loadId, sourceText, viewMode]);
      (0, import_react.useEffect)(() => {
        if (!focusAfterViewChangeRef.current) return;
        focusAfterViewChangeRef.current = false;
        if (viewMode === "rich") {
          const surface = surfaceRef.current;
          if (surface === null) return;
          surface.focus();
          const selection = window.getSelection();
          if (selection !== null) {
            const range = document.createRange();
            range.selectNodeContents(surface);
            range.collapse(false);
            selection.removeAllRanges();
            selection.addRange(range);
          }
        } else if (viewMode === "source" || viewMode === "split") {
          sourceRef.current?.focus();
        }
      }, [doc?.loadId, viewMode]);
      if (path === void 0) {
        return /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-root" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-state" }, /* @__PURE__ */ import_react.default.createElement(MarkdownFileIcon, { size: 28 }), /* @__PURE__ */ import_react.default.createElement("p", { className: "wm-state-title" }, translate("state.noFileTitle")), /* @__PURE__ */ import_react.default.createElement("p", { className: "wm-state-detail" }, translate("state.noFileDetail"))));
      }
      if (loading) {
        return /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-root" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-state", role: "status", "aria-live": "polite" }, /* @__PURE__ */ import_react.default.createElement(MarkdownFileIcon, { size: 28 }), /* @__PURE__ */ import_react.default.createElement("p", { className: "wm-state-detail" }, translate("state.loading"))));
      }
      if (loadError !== null || doc === null) {
        return /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-root" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-state" }, /* @__PURE__ */ import_react.default.createElement(MarkdownFileIcon, { size: 28 }), /* @__PURE__ */ import_react.default.createElement("p", { className: "wm-state-title" }, translate("state.loadFailed")), /* @__PURE__ */ import_react.default.createElement("p", { className: "wm-state-detail" }, describeError(loadError, translate)), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "wm-button wm-button-outline", onClick: () => setReloadKey((value) => value + 1) }, translate("state.retry"))));
      }
      const fileName = doc.absolutePath.split(/[\\/]/u).pop() ?? "";
      const pathText = displayPathOf(doc.absolutePath, doc.root);
      const statusText = saving ? translate("status.saving") : dirty ? translate("status.unsaved") : translate("status.saved");
      const statusDot = saving ? "wm-dot wm-dot-busy" : dirty ? "wm-dot wm-dot-dirty" : "wm-dot wm-dot-saved";
      const disabledForLoad = saving;
      const handleContentClick = (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;
        if (target instanceof HTMLInputElement && target.type === "checkbox") {
          if (viewMode === "rich") {
            target.toggleAttribute("checked", target.checked);
            markChanged();
          } else {
            event.preventDefault();
          }
          return;
        }
        const anchor = target.closest("a");
        if (anchor === null) return;
        event.preventDefault();
        if (!(event.metaKey || event.ctrlKey)) return;
        const href = anchor.getAttribute("href");
        if (href === null) return;
        if (/^(?:https?:|mailto:)/iu.test(href)) {
          window.open(href, "_blank", "noopener,noreferrer");
        } else if (href.startsWith("dsh-resource://")) {
          tab.actions.openResource(href);
        } else if (!href.startsWith("#")) {
          const targetPath = localLinkPath(doc.absolutePath, href);
          if (targetPath !== void 0) {
            tab.actions.openResource(sessionFileAddress(sessionId, targetPath));
          }
        }
      };
      return /* @__PURE__ */ import_react.default.createElement("div", { ref: rootRef, className: "wm-root" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-header" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-file" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-file-icon" }, /* @__PURE__ */ import_react.default.createElement(MarkdownFileIcon, { size: 18 })), /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-file-text" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-file-name", title: doc.absolutePath }, fileName), /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-file-path", title: doc.absolutePath }, pathText))), /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-actions" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-status", role: "status", "aria-live": "polite" }, /* @__PURE__ */ import_react.default.createElement("span", { className: statusDot, "aria-hidden": "true" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-status-text" }, statusText)), /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "wm-button wm-button-outline",
          disabled: disabledForLoad,
          onClick: requestReload,
          title: translate("header.reload"),
          "aria-label": translate("header.reload")
        },
        /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-reload-icon", "aria-hidden": "true" }, "\u21BB"),
        /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-reload-label" }, translate("header.reload"))
      ), /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "wm-button wm-button-primary",
          "data-wm-save": true,
          disabled: !dirty || saving,
          onClick: () => {
            void saveDocument();
          },
          title: translate("header.saveTip")
        },
        saving ? translate("status.saving") : translate("header.save")
      ), renderFactorySlot("sidebar.files.navigator.toggle", { useTabInfo }))), /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-viewbar", role: "group", "aria-label": translate("view.label") }, ["split", "source", "preview", "rich"].map((mode) => /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          key: mode,
          type: "button",
          className: "wm-view-button",
          "aria-pressed": viewMode === mode,
          disabled: saving,
          onClick: () => switchViewMode(mode)
        },
        translate(`view.${mode}`)
      ))), viewMode === "rich" && /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          ref: setToolbarNode,
          className: "wm-toolbar",
          role: "toolbar",
          "aria-label": translate("toolbar.label"),
          onKeyDown: handleToolbarKeyDown,
          onMouseDown: (event) => {
            if (event.target instanceof Element && event.target.closest("button") !== null) event.preventDefault();
          }
        },
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool",
            title: translate("toolbar.undo"),
            "aria-label": translate("toolbar.undo"),
            onClick: () => runCommand("undo")
          },
          "\u21B6"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool",
            title: translate("toolbar.redo"),
            "aria-label": translate("toolbar.redo"),
            onClick: () => runCommand("redo")
          },
          "\u21B7"
        ),
        /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-sep", "aria-hidden": "true" }),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool",
            onClick: () => runCommand("formatBlock", "<p>"),
            title: translate("toolbar.paragraph"),
            "aria-label": translate("toolbar.paragraph"),
            "aria-pressed": format.block === "p"
          },
          translate("toolbar.paragraph")
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool wm-bold",
            onClick: () => runCommand("formatBlock", "<h1>"),
            title: translate("toolbar.h1"),
            "aria-label": translate("toolbar.h1"),
            "aria-pressed": format.block === "h1"
          },
          "H1"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool wm-bold",
            onClick: () => runCommand("formatBlock", "<h2>"),
            title: translate("toolbar.h2"),
            "aria-label": translate("toolbar.h2"),
            "aria-pressed": format.block === "h2"
          },
          "H2"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool wm-bold",
            onClick: () => runCommand("formatBlock", "<h3>"),
            title: translate("toolbar.h3"),
            "aria-label": translate("toolbar.h3"),
            "aria-pressed": format.block === "h3"
          },
          "H3"
        ),
        /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-sep", "aria-hidden": "true" }),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool wm-bold",
            onClick: () => runCommand("bold"),
            title: translate("toolbar.bold"),
            "aria-label": translate("toolbar.bold"),
            "aria-pressed": format.bold
          },
          "B"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool wm-italic",
            onClick: () => runCommand("italic"),
            title: translate("toolbar.italic"),
            "aria-label": translate("toolbar.italic"),
            "aria-pressed": format.italic
          },
          "I"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool wm-strike",
            onClick: () => runCommand("strikeThrough"),
            title: translate("toolbar.strike"),
            "aria-label": translate("toolbar.strike"),
            "aria-pressed": format.strike
          },
          "S"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool wm-mono",
            onClick: insertInlineCode,
            title: translate("toolbar.inlineCode"),
            "aria-label": translate("toolbar.inlineCode")
          },
          "`code`"
        ),
        /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-sep", "aria-hidden": "true" }),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool",
            onClick: () => runCommand("insertUnorderedList"),
            title: translate("toolbar.bulletList"),
            "aria-label": translate("toolbar.bulletList"),
            "aria-pressed": format.unordered
          },
          "\u2022 \u2261"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool",
            onClick: () => runCommand("insertOrderedList"),
            title: translate("toolbar.orderedList"),
            "aria-label": translate("toolbar.orderedList"),
            "aria-pressed": format.ordered
          },
          "1. \u2261"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool",
            onClick: insertTaskList,
            title: translate("toolbar.taskList"),
            "aria-label": translate("toolbar.taskList")
          },
          "\u2611"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool",
            onClick: () => runCommand("formatBlock", "<blockquote>"),
            title: translate("toolbar.quote"),
            "aria-label": translate("toolbar.quote"),
            "aria-pressed": format.block === "blockquote"
          },
          "\u275D"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool",
            onClick: () => runCommand("formatBlock", "<pre>"),
            title: translate("toolbar.codeBlock"),
            "aria-label": translate("toolbar.codeBlock"),
            "aria-pressed": format.block === "pre"
          },
          "\u25A4"
        ),
        /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-sep", "aria-hidden": "true" }),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool",
            onClick: openLinkDialog,
            title: translate("toolbar.link"),
            "aria-label": translate("toolbar.link")
          },
          "\u2197"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool",
            onClick: insertTable,
            title: translate("toolbar.table"),
            "aria-label": translate("toolbar.table")
          },
          "\u25A6"
        ),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool",
            onClick: () => runCommand("insertHorizontalRule"),
            title: translate("toolbar.divider"),
            "aria-label": translate("toolbar.divider")
          },
          "\u2015"
        ),
        /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-sep", "aria-hidden": "true" }),
        /* @__PURE__ */ import_react.default.createElement(
          "button",
          {
            type: "button",
            className: "wm-tool wm-outline-toggle",
            "data-wm-outline-toggle": true,
            onClick: toggleOutline,
            title: translate(outlineOpen ? "toolbar.outlineHide" : "toolbar.outlineShow"),
            "aria-label": translate(outlineOpen ? "toolbar.outlineHide" : "toolbar.outlineShow"),
            "aria-pressed": outlineOpen
          },
          translate("toolbar.outline")
        )
      ), notice !== null && /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-notice-wrap" }, /* @__PURE__ */ import_react.default.createElement("div", { className: `wm-notice ${notice.kind === "error" ? "wm-notice-error" : "wm-notice-warn"}`, role: "alert" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-notice-text" }, notice.message), notice.kind === "conflict" && /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "wm-button wm-button-outline", onClick: () => {
        void copyDraft();
      } }, copied ? translate("notice.copied") : translate("notice.copyDraft")), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "wm-button wm-button-primary", onClick: requestReload }, translate("header.reload"))))), /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-layout" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-content-wrap" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-content" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-paper" }, frontmatterText !== "" && /* @__PURE__ */ import_react.default.createElement("details", { className: "wm-frontmatter" }, /* @__PURE__ */ import_react.default.createElement("summary", null, translate("editor.frontmatter")), /* @__PURE__ */ import_react.default.createElement("p", { className: "wm-frontmatter-note" }, translate("editor.frontmatterHint")), /* @__PURE__ */ import_react.default.createElement(
        "textarea",
        {
          "aria-label": translate("editor.frontmatter"),
          spellCheck: false,
          value: frontmatterText,
          onChange: (event) => {
            setFrontmatterText(event.target.value);
            markChanged();
          }
        }
      )), viewMode === "rich" ? /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          key: doc.loadId,
          ref: surfaceRef,
          className: "wm-editor",
          contentEditable: true,
          suppressContentEditableWarning: true,
          "data-wm-editor": true,
          role: "textbox",
          "aria-multiline": "true",
          "aria-label": translate("editor.label"),
          spellCheck: false,
          "data-placeholder": translate("editor.placeholder"),
          onInput: (event) => {
            markChanged();
            if (composingRef.current || event.nativeEvent?.isComposing === true) return;
            const surface = surfaceRef.current;
            if (surface !== null && applyMarkdownInputShortcut(surface)) refreshFormatState();
          },
          onCompositionStart: () => {
            composingRef.current = true;
          },
          onCompositionEnd: () => {
            composingRef.current = false;
          },
          onKeyDown: (event) => {
            if (composingRef.current || event.nativeEvent?.isComposing === true) return;
            const surface = surfaceRef.current;
            if (surface === null) return;
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            if (event.key === "Tab") {
              const result = applyMarkdownListTab(surface, event.shiftKey);
              if (result.handled) {
                event.preventDefault();
                if (result.changed) {
                  markChanged();
                  refreshFormatState();
                }
              }
              return;
            }
            if (event.shiftKey) return;
            if (event.key === "Enter" && applyMarkdownListEnterShortcut(surface)) {
              event.preventDefault();
              markChanged();
              refreshFormatState();
            } else if (event.key === "Enter" && applyMarkdownEnterShortcut(surface)) {
              event.preventDefault();
              markChanged();
              refreshFormatState();
            } else if (event.key === "Backspace" && applyMarkdownBackspaceShortcut(surface)) {
              event.preventDefault();
              markChanged();
              refreshFormatState();
            }
          },
          onPaste: (event) => {
            const data = event.clipboardData;
            if (data === null) return;
            event.preventDefault();
            const html3 = data.getData("text/html");
            const text2 = data.getData("text/plain");
            if (html3 !== "") {
              const clean = sanitizeFragment(html3);
              if (clean !== "") document.execCommand("insertHTML", false, clean);
              else if (text2 !== "") document.execCommand("insertText", false, text2);
            } else if (text2 !== "") {
              document.execCommand("insertText", false, text2);
            }
            markChanged();
          },
          onClick: handleContentClick
        }
      ) : /* @__PURE__ */ import_react.default.createElement("div", { className: `wm-workbench wm-workbench-${viewMode}` }, viewMode !== "preview" && /* @__PURE__ */ import_react.default.createElement(
        "textarea",
        {
          ref: sourceRef,
          className: "wm-source",
          "aria-label": translate("view.sourceLabel"),
          spellCheck: false,
          value: sourceText,
          onKeyDown: (event) => {
            if (event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey) return;
            const input = event.target;
            const result = applyMarkdownSourceListTab(input.value, input.selectionStart, input.selectionEnd, event.shiftKey);
            if (result === null) return;
            event.preventDefault();
            if (!result.changed) return;
            setSourceText(result.value);
            sourceCaretRef.current = { start: result.selectionStart, end: result.selectionEnd };
            markChanged();
          },
          onChange: (event) => {
            const input = event.target;
            const converted = applyMarkdownSourceTaskShortcut(input.value, input.selectionStart ?? input.value.length);
            setSourceText(converted === null ? input.value : converted.value);
            markChanged();
            if (converted !== null) {
              sourceCaretRef.current = { start: converted.caret, end: converted.caret };
            }
          }
        }
      ), viewMode !== "source" && /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          className: "wm-editor wm-preview",
          role: "document",
          "aria-label": translate("view.previewLabel"),
          "data-placeholder": translate("view.previewEmpty"),
          onClick: handleContentClick,
          dangerouslySetInnerHTML: { __html: previewHtml }
        }
      )))), viewMode === "rich" && outlineOpen && /* @__PURE__ */ import_react.default.createElement("nav", { className: "wm-outline", "aria-label": translate("outline.label") }, /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-outline-head" }, /* @__PURE__ */ import_react.default.createElement("span", null, translate("outline.label")), /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "wm-outline-close",
          onClick: toggleOutline,
          "aria-label": translate("toolbar.outlineHide")
        },
        "\xD7"
      )), outlineItems.length === 0 ? /* @__PURE__ */ import_react.default.createElement("p", { className: "wm-outline-empty" }, translate("outline.empty")) : /* @__PURE__ */ import_react.default.createElement("ol", { className: "wm-outline-list" }, outlineItems.map((item) => /* @__PURE__ */ import_react.default.createElement("li", { key: item.index }, /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "wm-outline-link",
          style: { paddingLeft: `${12 + (item.level - 1) * 12}px` },
          "aria-current": outlineActive === item.index ? "location" : void 0,
          onClick: () => jumpToOutline(item.index)
        },
        item.text === "" ? translate("outline.untitled") : item.text
      )))))), renderFactorySlot("sidebar.files.navigator", {
        useTabInfo,
        page: false,
        onOpen: openFromFileNavigator
      })), dialog === "reload" && /* @__PURE__ */ import_react.default.createElement(Modal, { title: translate("dialog.reloadTitle"), onDismiss: () => setDialog(null) }, /* @__PURE__ */ import_react.default.createElement("p", { className: "wm-modal-copy" }, translate("dialog.reloadCopy")), /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-modal-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "wm-button wm-button-outline", "data-autofocus": true, onClick: () => setDialog(null) }, translate("dialog.cancel")), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "wm-button wm-button-primary", onClick: reloadNow }, translate("dialog.discardAndReload")))), dialog === "close" && /* @__PURE__ */ import_react.default.createElement(Modal, { title: translate("dialog.closeTitle"), onDismiss: () => setDialog(null) }, /* @__PURE__ */ import_react.default.createElement("p", { className: "wm-modal-copy" }, translate("dialog.closeCopy")), /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-modal-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "wm-button wm-button-outline", "data-autofocus": true, onClick: () => setDialog(null) }, translate("dialog.cancel")), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "wm-button wm-button-outline", onClick: discardAndClose }, translate("dialog.discardAndClose")), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "wm-button wm-button-primary", onClick: () => {
        void saveAndClose();
      } }, translate("dialog.saveAndClose")))), linkOpen && /* @__PURE__ */ import_react.default.createElement(Modal, { title: translate("link.title"), onDismiss: () => {
        setLinkOpen(false);
        setLinkError("");
      } }, /* @__PURE__ */ import_react.default.createElement("label", { className: "wm-field-label", htmlFor: linkInputId }, translate("link.label")), /* @__PURE__ */ import_react.default.createElement(
        "input",
        {
          id: linkInputId,
          className: "wm-input",
          "data-autofocus": true,
          value: linkValue,
          "aria-invalid": linkError !== "",
          "aria-describedby": linkError !== "" ? linkErrorId : void 0,
          placeholder: translate("link.placeholder"),
          onChange: (event) => {
            setLinkValue(event.target.value);
            setLinkError("");
          },
          onKeyDown: (event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              applyLink();
            }
          }
        }
      ), linkError !== "" && /* @__PURE__ */ import_react.default.createElement("p", { id: linkErrorId, className: "wm-modal-error", role: "alert" }, linkError), /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-modal-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "wm-button wm-button-outline", onClick: () => {
        setLinkOpen(false);
        setLinkError("");
      } }, translate("dialog.cancel")), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "wm-button wm-button-primary", onClick: applyLink }, translate("link.confirm")))));
    };
  }
  function TabTitle({ useTabInfo, sessionId, t }) {
    const { tab } = useTabInfo();
    const dirty = (0, import_react.useSyncExternalStore)(
      subscribeDirtyChanged,
      () => dirtyTabs.has(tabKeyOf(sessionId, tab.id)),
      () => false
    );
    return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-title-icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement(MarkdownFileIcon, { size: 15 })), tab.title, dirty && /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-title-dirty", title: t("status.unsaved") }, /* @__PURE__ */ import_react.default.createElement("span", { "aria-hidden": "true" }, "\u25CF"), /* @__PURE__ */ import_react.default.createElement("span", { className: "wm-sr-only" }, t("status.unsaved"))));
  }
  function FolderDialog({ request, t, ctx, rpc }) {
    const isFile = request.kind === "file";
    const isRename = request.mode === "rename";
    const isDelete = request.mode === "delete";
    const isMove = request.mode === "move";
    const isNewFile = isFile && request.mode === "new";
    const [name, setName] = (0, import_react.useState)(isRename ? request.name : "");
    const [busy, setBusy] = (0, import_react.useState)(false);
    const [error, setError] = (0, import_react.useState)("");
    const inputId = (0, import_react.useId)();
    const errorId = (0, import_react.useId)();
    const dialogKey = isFile ? "file" : "folder";
    const dismiss = (0, import_react.useCallback)(() => {
      if (!busy) closeFolderDialog();
    }, [busy]);
    const notify = (0, import_react.useCallback)((message, success = true) => {
      try {
        ctx.contextMenus.notify(message, success);
      } catch {
      }
    }, [ctx]);
    const submit = async (event) => {
      event.preventDefault();
      if (busy) return;
      if (isDelete) {
        if (hasUnsavedFolderTabs(ctx, request.sessionId, request.path)) {
          setError(t("folder.unsavedTabs"));
          return;
        }
        setBusy(true);
        setError("");
        try {
          await rpc(isFile ? "deleteFile" : "deleteDirectory", { sessionId: request.sessionId, path: request.path });
          closeOpenFolderTabs(ctx, request.sessionId, request.path);
          setBusy(false);
          closeFolderDialog();
          notify(t(`${dialogKey}.deleted`, { name: request.name }));
        } catch (failure) {
          setBusy(false);
          setError(t(`${dialogKey}.deleteFailed`, { message: folderErrorMessage(failure, t) }));
        }
        return;
      }
      if (isMove) {
        if (hasUnsavedFolderTabs(ctx, request.sessionId, request.path)) {
          setError(t("folder.unsavedTabs"));
          return;
        }
        setBusy(true);
        setError("");
        try {
          const root2 = knownRoots.get(request.sessionId) ?? await workspaceRootFor(rpc, request.sessionId);
          const targetParentPath = resolveFolderTargetPath(root2, name);
          const result = await rpc(isFile ? "moveFile" : "moveDirectory", {
            sessionId: request.sessionId,
            path: request.path,
            targetParentPath
          });
          if (!result.unchanged) {
            const failed = rebaseOpenFolderTabs(ctx, request.sessionId, request.path, result.path);
            notify(t(`${dialogKey}.moved`, { name: result.name }));
            if (failed) notify(t("folder.retargetFailed"), false);
          }
          setBusy(false);
          closeFolderDialog();
        } catch (failure) {
          setBusy(false);
          setError(t(`${dialogKey}.moveFailed`, { message: folderErrorMessage(failure, t) }));
        }
        return;
      }
      const trimmed = name.trim();
      if (!isValidFolderName(trimmed)) {
        setError(t("folder.invalid"));
        return;
      }
      if (isRename && trimmed === request.name) {
        closeFolderDialog();
        return;
      }
      if (isRename && hasUnsavedFolderTabs(ctx, request.sessionId, request.path)) {
        setError(t("folder.unsavedTabs"));
        return;
      }
      setBusy(true);
      setError("");
      try {
        if (isRename) {
          const result = await rpc(isFile ? "renameFile" : "renameDirectory", {
            sessionId: request.sessionId,
            path: request.path,
            name: trimmed
          });
          if (!result.unchanged) {
            const failed = rebaseOpenFolderTabs(ctx, request.sessionId, request.path, result.path);
            notify(t(`${dialogKey}.renamed`, { name: result.name ?? trimmed }));
            if (failed) notify(t("folder.retargetFailed"), false);
          }
        } else if (isNewFile) {
          const fileName = /\.(md|markdown)$/iu.test(trimmed) ? trimmed : `${trimmed}.md`;
          const result = await rpc("createFile", {
            sessionId: request.sessionId,
            parentPath: request.parentPath,
            name: fileName
          });
          notify(t("file.created", { name: result.name ?? fileName }));
          try {
            ctx.sidebarRight.openResource(sessionFileAddress(request.sessionId, result.path));
          } catch {
          }
        } else {
          await rpc("createDirectory", { sessionId: request.sessionId, parentPath: request.parentPath, name: trimmed });
          notify(t("folder.created", { name: trimmed }));
        }
        setBusy(false);
        closeFolderDialog();
      } catch (failure) {
        setBusy(false);
        setError(t(`${dialogKey}.${isRename ? "renameFailed" : isNewFile ? "createFailed" : "failed"}`, {
          message: folderErrorMessage(failure, t)
        }));
      }
    };
    const title = isDelete ? t(`${dialogKey}.deleteTitle`) : isRename ? t(`${dialogKey}.renameTitle`) : isMove ? t(`${dialogKey}.moveTitle`) : isNewFile ? t("file.newTitle") : t("folder.dialogTitle");
    const location = isDelete || isRename || isMove ? request.path : request.parentPath;
    const inputLabel = isMove ? t(`${dialogKey}.moveTargetLabel`) : t(`${dialogKey}.nameLabel`);
    const inputPlaceholder = isMove ? t(`${dialogKey}.moveTargetPlaceholder`) : t(`${dialogKey}.namePlaceholder`);
    const parent = isRename ? parentDirectoryOf(request.path) : request.parentPath;
    const shownName = isNewFile && name.trim() !== "" && !/\.(md|markdown)$/iu.test(name.trim()) ? `${name.trim()}.md` : name.trim();
    const previewPath = isMove ? "" : `${trimDirectoryPath(parent ?? "")}/${shownName === "" ? "\u2026" : shownName}`;
    return /* @__PURE__ */ import_react.default.createElement(Modal, { title, onDismiss: dismiss }, /* @__PURE__ */ import_react.default.createElement("form", { onSubmit: submit }, isDelete ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("p", { className: "wm-modal-copy" }, t(`${dialogKey}.deleteCopy`, { name: request.name })), /* @__PURE__ */ import_react.default.createElement("p", { className: "wm-field-hint" }, request.path)) : /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("p", { className: "wm-modal-copy wm-folder-location" }, t("folder.location", { path: location })), /* @__PURE__ */ import_react.default.createElement("label", { className: "wm-field-label", htmlFor: inputId }, inputLabel), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        id: inputId,
        className: "wm-input",
        "data-autofocus": true,
        value: name,
        placeholder: inputPlaceholder,
        disabled: busy,
        "aria-invalid": error !== "",
        "aria-describedby": error !== "" ? errorId : void 0,
        onChange: (event) => {
          setName(event.target.value);
          setError("");
        }
      }
    ), /* @__PURE__ */ import_react.default.createElement("p", { className: "wm-field-hint" }, isMove ? t(`${dialogKey}.moveHint`) : isNewFile ? t("file.newPreview", { path: previewPath }) : isRename ? t(`${dialogKey}.renamePreview`, { path: previewPath }) : t("folder.preview", { path: previewPath }))), error !== "" && /* @__PURE__ */ import_react.default.createElement("p", { id: errorId, className: "wm-modal-error", role: "alert" }, error), /* @__PURE__ */ import_react.default.createElement("div", { className: "wm-modal-actions" }, /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "wm-button wm-button-outline",
        disabled: busy,
        "data-autofocus": isDelete || void 0,
        onClick: dismiss
      },
      t("dialog.cancel")
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "submit",
        className: isDelete ? "wm-button wm-button-danger" : "wm-button wm-button-primary",
        disabled: busy || !isDelete && !isMove && name.trim() === ""
      },
      busy ? t(isRename || isDelete || isMove ? "folder.working" : "folder.creating") : isDelete ? t(`${dialogKey}.deleteConfirm`) : isRename ? t(`${dialogKey}.renameConfirm`) : isMove ? t(`${dialogKey}.moveConfirm`) : t("folder.create")
    ))));
  }
  function createFolderDialogHost(ctx, rpc) {
    return function FolderDialogHost(props) {
      const { t } = props;
      const request = (0, import_react.useSyncExternalStore)(subscribeFolderDialog, getFolderDialogSnapshot, () => null);
      if (request === null) return null;
      return /* @__PURE__ */ import_react.default.createElement(FolderDialog, { key: request.serial, request, t, ctx, rpc });
    };
  }
  var dirtyTabs = /* @__PURE__ */ new Map();
  var dirtyListeners = /* @__PURE__ */ new Set();
  function notifyDirtyChanged() {
    for (const listener of dirtyListeners) {
      try {
        listener();
      } catch {
      }
    }
  }
  function subscribeDirtyChanged(listener) {
    dirtyListeners.add(listener);
    return () => dirtyListeners.delete(listener);
  }
  function openFolderTabsUnder(ctx, sessionId, folderPath) {
    let tabs;
    try {
      tabs = ctx.sidebarRight.openTabs?.getSnapshot?.() ?? [];
    } catch {
      tabs = [];
    }
    const folder = trimDirectoryPath(folderPath);
    const matches = [];
    for (const tab of tabs) {
      if (tab.sessionId !== sessionId) continue;
      const parsed = parseFileAddress(tab.contentId);
      if (parsed === void 0) continue;
      const path = trimDirectoryPath(parsed.path);
      if (path === folder || path.startsWith(`${folder}/`)) matches.push({ tab, path });
    }
    return matches;
  }
  function hasUnsavedFolderTabs(ctx, sessionId, folderPath) {
    for (const entry of dirtyTabs.values()) {
      if (entry.sessionId === sessionId && entry.path !== void 0 && isWithinDirectory(folderPath, entry.path)) {
        return true;
      }
    }
    return openFolderTabsUnder(ctx, sessionId, folderPath).some(({ tab }) => dirtyTabs.has(tabKeyOf(sessionId, tab.tabId)));
  }
  function rebaseOpenFolderTabs(ctx, sessionId, oldFolder, newFolder) {
    const oldPrefix = trimDirectoryPath(oldFolder);
    const newPrefix = trimDirectoryPath(newFolder);
    let failed = false;
    for (const { tab, path } of openFolderTabsUnder(ctx, sessionId, oldPrefix)) {
      const suffix = path.slice(oldPrefix.length);
      if (suffix !== "" && !suffix.startsWith("/")) continue;
      try {
        ctx.sidebarRight.openResource(sessionFileAddress(sessionId, `${newPrefix}${suffix}`), {
          replaceTab: tab.tabId,
          revealIfOpened: false
        });
      } catch {
        failed = true;
        try {
          ctx.sidebarRight.close(tab.tabId);
        } catch {
        }
      }
    }
    return failed;
  }
  function closeOpenFolderTabs(ctx, sessionId, folderPath) {
    for (const { tab } of openFolderTabsUnder(ctx, sessionId, folderPath)) {
      try {
        ctx.sidebarRight.close(tab.tabId);
      } catch {
      }
    }
  }
  var markdownStyleOwner = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `wm-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  var activeMarkdownStyleOwner = "";
  function ensureMarkdownStyle() {
    let style = document.querySelector("style[data-workspace-markdown-style]");
    if (style === null) {
      style = document.createElement("style");
      style.setAttribute("data-workspace-markdown-style", "");
      document.head.appendChild(style);
    }
    if (style.textContent !== STYLES) style.textContent = STYLES;
    if (activeMarkdownStyleOwner !== "") {
      style.setAttribute("data-workspace-markdown-style-owner", activeMarkdownStyleOwner);
    }
    return style;
  }
  function installStyles() {
    activeMarkdownStyleOwner = markdownStyleOwner;
    const owner = markdownStyleOwner;
    ensureMarkdownStyle();
    return () => {
      const style = document.querySelector("style[data-workspace-markdown-style]");
      if (style !== null && style.getAttribute("data-workspace-markdown-style-owner") === owner) style.remove();
    };
  }
  function createFolderInteractions(ctx, rpc, t) {
    const mountedSession = () => {
      try {
        return ctx.sidebarRight.mounted.getSnapshot();
      } catch {
        return void 0;
      }
    };
    const notify = (message, success = true) => {
      try {
        ctx.contextMenus.notify(message, success);
      } catch {
      }
    };
    let press;
    let drag;
    let suppressClick = false;
    const clearDropTarget = () => {
      if (drag?.targetButton !== null && drag?.targetButton !== void 0) {
        drag.targetButton.removeAttribute("data-wm-drop-target");
      }
      if (drag !== void 0) {
        drag.targetButton = void 0;
        drag.targetPath = void 0;
      }
    };
    const dropTargetAt = (x, y) => {
      if (drag === void 0) return void 0;
      const element = document.elementFromPoint(x, y);
      if (!(element instanceof Element)) return void 0;
      const button = element.closest("button[aria-expanded]");
      if (button === null) return void 0;
      const row = button.closest('[data-files-entry="directory"]');
      if (row === null) return void 0;
      const aside = button.closest("[data-files-root]");
      if (aside === null || aside.getAttribute("data-files-root") !== drag.root) return void 0;
      const path = row.getAttribute("data-files-path");
      if (path === null) return void 0;
      const normalized = trimDirectoryPath(path);
      if (normalized === drag.path || normalized.startsWith(`${drag.path}/`)) return void 0;
      return { button, path: normalized };
    };
    const updateDrag = (event) => {
      if (drag === void 0 || event.pointerId !== drag.pointerId) return;
      drag.ghost.style.left = `${event.clientX + 14}px`;
      drag.ghost.style.top = `${event.clientY + 14}px`;
      const target = dropTargetAt(event.clientX, event.clientY);
      if (target?.button !== drag.targetButton) {
        clearDropTarget();
        if (target !== void 0) {
          drag.targetButton = target.button;
          drag.targetPath = target.path;
          target.button.setAttribute("data-wm-drop-target", "true");
        }
      }
    };
    const finishDrag = (event, cancelled) => {
      if (drag === void 0 || event.pointerId !== drag.pointerId) return;
      event.preventDefault();
      suppressClick = true;
      setTimeout(() => {
        suppressClick = false;
      }, 0);
      const source = drag.path;
      const sessionId = drag.sessionId;
      const kind = drag.kind;
      const targetPath = cancelled ? void 0 : drag.targetPath;
      clearDropTarget();
      drag.ghost.remove();
      drag = void 0;
      document.body.classList.remove("wm-folder-dragging");
      if (sessionId === void 0 || targetPath === void 0) return;
      if (hasUnsavedFolderTabs(ctx, sessionId, source)) {
        notify(t("folder.unsavedTabs"), false);
        return;
      }
      void (async () => {
        try {
          const result = await rpc(kind === "file" ? "moveFile" : "moveDirectory", {
            sessionId,
            path: source,
            targetParentPath: targetPath
          });
          if (!result.unchanged) {
            const failed = rebaseOpenFolderTabs(ctx, sessionId, source, result.path);
            notify(t(kind === "file" ? "file.moved" : "folder.moved", { name: result.name }));
            if (failed) notify(t("folder.retargetFailed"), false);
          }
        } catch (failure) {
          notify(t(kind === "file" ? "file.moveFailed" : "folder.moveFailed", { message: folderErrorMessage(failure, t) }), false);
        }
      })();
    };
    const onPointerDown = (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const row = event.target.closest("[data-files-entry]");
      if (row === null || event.target.closest("[data-files-entry]") !== row) return;
      const kind = row.getAttribute("data-files-entry");
      if (kind !== "directory" && kind !== "file") return;
      if (event.target.closest("button") === null) return;
      const path = row.getAttribute("data-files-path");
      const aside = row.closest("[data-files-root]");
      const sessionId = mountedSession();
      if (path === null || aside === null || typeof sessionId !== "string") return;
      const root2 = aside.getAttribute("data-files-root") ?? "";
      rememberWorkspaceRoot(sessionId, root2);
      press = {
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        path: trimDirectoryPath(path),
        kind,
        root: root2,
        sessionId,
        name: trimDirectoryPath(path).split("/").pop() ?? trimDirectoryPath(path)
      };
    };
    const onPointerMove = (event) => {
      if (drag !== void 0) {
        if (event.pointerId !== drag.pointerId) return;
        event.preventDefault();
        updateDrag(event);
        return;
      }
      if (press === void 0 || event.pointerId !== press.pointerId) return;
      if (Math.hypot(event.clientX - press.x, event.clientY - press.y) < 7) return;
      const ghost = document.createElement("div");
      ghost.className = "wm-drag-ghost";
      ghost.setAttribute("aria-hidden", "true");
      ghost.textContent = press.name;
      ghost.style.left = `${event.clientX + 14}px`;
      ghost.style.top = `${event.clientY + 14}px`;
      document.body.appendChild(ghost);
      document.body.classList.add("wm-folder-dragging");
      drag = { ...press, ghost, targetButton: void 0, targetPath: void 0 };
      press = void 0;
      event.preventDefault();
      updateDrag(event);
    };
    const onPointerUp = (event) => {
      if (drag !== void 0 && event.pointerId === drag.pointerId) {
        finishDrag(event, false);
        return;
      }
      if (press !== void 0 && event.pointerId === press.pointerId) press = void 0;
    };
    const onPointerCancel = (event) => {
      if (drag !== void 0 && event.pointerId === drag.pointerId) finishDrag(event, true);
      if (press !== void 0 && event.pointerId === press.pointerId) press = void 0;
    };
    const onClickCapture = (event) => {
      if (!suppressClick) return;
      suppressClick = false;
      event.preventDefault();
      event.stopPropagation();
    };
    document.addEventListener("click", onClickCapture, true);
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("pointermove", onPointerMove, { capture: true, passive: false });
    document.addEventListener("pointerup", onPointerUp, true);
    document.addEventListener("pointercancel", onPointerCancel, true);
    return () => {
      document.removeEventListener("click", onClickCapture, true);
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("pointermove", onPointerMove, true);
      document.removeEventListener("pointerup", onPointerUp, true);
      document.removeEventListener("pointercancel", onPointerCancel, true);
      if (drag !== void 0) {
        clearDropTarget();
        drag.ghost.remove();
        drag = void 0;
      }
      document.body.classList.remove("wm-folder-dragging");
    };
  }
  async function workspaceRootFor(rpc, sessionId, signal) {
    const cached = knownRoots.get(sessionId);
    if (cached !== void 0) return cached;
    const info = await rpc("workspaceInfo", { sessionId }, signal);
    rememberWorkspaceRoot(sessionId, info.root);
    return trimDirectoryPath(info.root);
  }
  function apply2(ctx) {
    const t = ctx.locale.bind(NS);
    const rpc = makeRpc(ctx.connection);
    const Editor = createEditorComponent(rpc);
    const FolderDialogHost = createFolderDialogHost(ctx, rpc);
    ctx.effect(() => ctx.locale.register(NS, LOCALES), "workspace-markdown: dictionaries");
    ctx.effect(installStyles, "workspace-markdown: styles");
    ctx.effect(() => createFolderInteractions(ctx, rpc, t), "workspace-markdown: folder and file drag");
    ctx.effect(() => ctx.sidebarRightTabs.register({
      id: TAB_ID,
      kind: TAB_KIND,
      patterns: ["*.md", "*.markdown"],
      priority: "extension",
      title: (address) => fileNameFromAddress(address) || t("type.label"),
      keepMounted: true
    }), "workspace-markdown: tab type");
    ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab", () => ctx.slots.register({
      name: "sidebar.right.pane.tab",
      key: TAB_ID,
      locale: NS
    }, Editor)), "workspace-markdown: editor body");
    ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab.title", () => ctx.slots.register({
      name: "sidebar.right.pane.tab.title",
      key: TAB_ID,
      locale: NS
    }, TabTitle)), "workspace-markdown: editor title");
    ctx.effect(() => ctx.slots.inject("shell.overlay", () => ctx.slots.register({
      name: "shell.overlay",
      id: "workspace-markdown-folder-dialog",
      order: 60,
      locale: NS
    }, FolderDialogHost)), "workspace-markdown: folder dialog host");
    ctx.effect(() => ctx.contextMenus.register({
      id: "workspace-markdown-directory-actions",
      target: "directory",
      order: 20,
      resolve: async (target, signal) => {
        if (typeof target.hostId === "string" && target.hostId !== "") return [];
        const path = trimDirectoryPath(target.path);
        let isRoot = false;
        try {
          const root2 = await workspaceRootFor(rpc, target.sessionId, signal);
          isRoot = trimDirectoryPath(root2) === path;
        } catch {
        }
        const openFromMenu = (request) => () => {
          openFolderDialog({ ...request, sessionId: target.sessionId });
        };
        const name = path.split(/[\\/]/u).pop() ?? path;
        const actions = [
          {
            id: "new-file",
            label: t("file.newHere"),
            run: openFromMenu({ kind: "file", mode: "new", parentPath: path })
          },
          {
            id: "new-folder",
            label: t("folder.newHere"),
            run: openFromMenu({ kind: "folder", mode: "new", parentPath: path })
          }
        ];
        if (!isRoot) {
          actions.push(
            {
              id: "rename-folder",
              label: t("folder.rename"),
              run: openFromMenu({ kind: "folder", mode: "rename", path, name })
            },
            {
              id: "move-folder",
              label: t("folder.moveTo"),
              run: openFromMenu({ kind: "folder", mode: "move", path, name })
            },
            {
              id: "delete-folder",
              label: t("folder.delete"),
              danger: true,
              separatorBefore: true,
              run: openFromMenu({ kind: "folder", mode: "delete", path, name })
            }
          );
        }
        return actions;
      }
    }), "workspace-markdown: directory actions");
    ctx.effect(() => ctx.contextMenus.register({
      id: "workspace-markdown-file-actions",
      target: "file",
      order: 20,
      resolve: (target) => {
        if (typeof target.hostId === "string" && target.hostId !== "") return [];
        const path = trimDirectoryPath(target.path);
        const name = path.split(/[\\/]/u).pop() ?? path;
        const openFromMenu = (request) => () => {
          openFolderDialog({ ...request, kind: "file", sessionId: target.sessionId });
        };
        return [
          {
            id: "rename-file",
            label: t("file.rename"),
            run: openFromMenu({ mode: "rename", path, name })
          },
          {
            id: "move-file",
            label: t("file.moveTo"),
            run: openFromMenu({ mode: "move", path, name })
          },
          {
            id: "delete-file",
            label: t("file.delete"),
            danger: true,
            separatorBefore: true,
            run: openFromMenu({ mode: "delete", path, name })
          }
        ];
      }
    }), "workspace-markdown: file actions");
    ctx.effect(() => ctx.sidebarRight.registerCloseHandler(TAB_KIND, (sessionId, tab) => {
      const key = tabKeyOf(sessionId, tab.id);
      const entry = dirtyTabs.get(key);
      if (entry === void 0) return;
      if (entry.allowClose) {
        dirtyTabs.delete(key);
        notifyDirtyChanged();
        return;
      }
      entry.requestClose();
      const error = new Error(t("dialog.closeBlocked"));
      error.code = "workspace-md/close-blocked";
      throw error;
    }), "workspace-markdown: close guard");
  }
  return __toCommonJS(client_exports);
})();
/*! Bundled license information:

dompurify/dist/purify.es.mjs:
  (*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE *)
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/

    return __workspaceMarkdownModule;
  },
});
