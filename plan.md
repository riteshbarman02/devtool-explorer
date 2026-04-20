# Local Dev Companion App — Plan

## 1. Goal

Build a desktop app that provides:

* Live preview of a running localhost app
* File system explorer
* DevTools-like inspector and style editor
* Two-way sync between UI edits and source files (initially CSS only)

---

## 2. Scope (MVP First)

### Included

* Load and display `http://localhost:3000`
* File explorer (read-only initially)
* Click-to-inspect DOM elements
* View computed styles
* Edit inline styles (temporary)

### Excluded (later phases)

* Tailwind class editing
* JSX mapping
* Full DevTools parity

---

## 3. Tech Stack

### UI

* Next.js
* Zustand
* Tailwind CSS

### Desktop

* Electron

### File System

* fs
* chokidar

### Parsing (later)

* postcss
* @babel/parser
* recast

---

## 4. Architecture

```
Electron
 ├── Main Process
 └── Renderer (Next.js)
      ├── Sidebar (File Explorer)
      ├── Preview (Webview)
      └── DevTools Panel
```

### Key Modules

#### 4.1 Preview Engine

* Use Electron `<webview>`
* Load local server
* Inject custom inspection script

#### 4.2 File System Layer

* Read directory structure
* Watch files using chokidar
* Write updates to CSS files

#### 4.3 Inspector Bridge

* Inject script into preview
* Capture clicked element
* Send selector/path to renderer

Example:

```js
window.addEventListener("click", (e) => {
  const path = getDomPath(e.target);
  window.postMessage({ type: "ELEMENT_SELECTED", path });
});
```

#### 4.4 Style Engine (MVP)

* Extract styles of selected element
* Allow editing (inline first)
* Persist using PostCSS (Phase 3)

---

## 5. UI Layout

```
 -------------------------------------------------
| Sidebar |        Preview        | DevTools      |
|         |                       |               |
| Files   |   Live App View       | Styles        |
|         |                       | Layout        |
|         |                       | Computed      |
 -------------------------------------------------
```

### Panels

#### Left Sidebar

* Folder tree
* Expand/collapse

#### Center Preview

* Webview
* Toolbar:

  * Reload
  * URL input
  * Device toggle

#### Right Panel (DevTools)

* Styles
* Layout (margin/padding)
* Typography

---

## 6. Development Phases

### Phase 1 (MVP)

* Setup Electron + Next.js
* Load localhost in webview
* Basic file explorer
* Click-to-select DOM element

### Phase 2

* Display styles of selected element
* Enable inline editing (non-persistent)

### Phase 3

* Persist CSS changes to files
* Use PostCSS to update rules

### Phase 4

* Tailwind class detection and editing

### Phase 5

* JSX mapping using AST

---

## 7. Key Challenges

### DOM → Source Mapping

* Hard due to React abstraction
* Initial workaround: operate on computed styles only

### Style Persistence

* CSS: manageable via PostCSS
* Tailwind: class-level manipulation required

### Stability

* Avoid full DevTools replication
* Limit scope to styling first

---

## 8. Alternative Approach

Build as extension for VS Code instead of Electron:

* File system already handled
* Easier integration
* Faster development

---

## 9. Milestone Checklist

* [ ] Electron app boots
* [ ] Next.js UI renders inside Electron
* [ ] Webview loads localhost
* [ ] File tree displays project
* [ ] Element selection works
* [ ] Styles panel displays data
* [ ] Inline editing works
* [ ] CSS persistence implemented

---

## 10. Future Enhancements

* Tailwind visual editor
* Drag-and-drop layout editing
* Component awareness
* Multi-framework support

---

## 11. Summary

Start small:

* Focus on CSS editing
* Avoid solving JSX mapping early
* Build stable feedback loop first

This ensures the tool is usable before expanding complexity.
