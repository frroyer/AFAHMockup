# AccountingSniffer Style Guide

This document defines the visual design system for the AccountingSniffer application.

## Table of Contents

1. [Design Tokens](#design-tokens) - Colors, Typography, Spacing
2. [Layout Patterns](#layout-patterns) - Application Shell, Navigation, Master-Detail
3. [Component Library](#component-library) - Buttons, Forms, Tables, Tabs, Status
4. [Complex Patterns](#complex-patterns) - Workflow Management, Data Visualization
5. [Implementation Guidelines](#implementation-guidelines) - Best Practices, Accessibility

---

## Design Tokens

### Color System

```css
:root {
    /* Primary Colors */
    --primary: #407CA0;
    --primary-hover: #366FE1;
    --primary-pressed: #6893E8;
    --secondary: #DFE4F2;
    --accent-color: #2263a4;

    /* Text Colors */
    --color-text-primary: #10181F;
    --color-text-secondary: #606060;
    --color-text-disabled: #a0a0a0;

    /* Background Colors */
    --bg-primary: #3d4051;
    --bg-secondary: #555766;
    --bg-tertiary: #f3f4f4;
    --bg-white: #FFFFFF;
    --bg-light: #f5f5f5;
    --bg-lighter: #f9f9f9;

    /* Border Colors */
    --border-primary: #989998;
    --border-secondary: #E9EAEA;
    --border-light: #e0e0e0;
    --border-dark: #c0c0c0;

    /* Semantic Colors */
    --success: #16a34a;
    --success-bg: #d1fae5;
    --success-text: #065f46;
    --warning: #f59e0b;
    --warning-bg: #fef3c7;
    --warning-text: #92400e;
    --error: #dc2626;
    --error-bg: #fee2e2;
    --error-text: #991b1b;
    --info: #0e7490;
    --info-bg: #e0f2f7;
    --info-text: #0e7490;
}
```

### Typography

**Font Families:**
- UI Text: `'Open Sans', sans-serif`
- Code: `'Consolas', 'Courier New', monospace`
- Body: `Inter, sans-serif`

**Font Sizes:** 11px (tiny), 12px (small), 13px (default), 14px (medium), 16px (large), 18px (XL)

**Font Weights:** 400 (regular), 500 (medium), 600 (semi-bold)

### Spacing System

```css
:root {
    --spacing-xs: 4px;   --spacing-sm: 8px;   --spacing-md: 12px;
    --spacing-lg: 16px;  --spacing-xl: 24px;  --spacing-2xl: 32px;
    --spacing-3xl: 48px;
}
```

### Other Tokens

**Border Radius:** 4px (sm), 6px (md), 8px (lg), 12px (xl), 9999px (full)

**Shadows:**
- `--shadow-sm: 0 1px 2px rgba(0,0,0,0.05)`
- `--shadow-md: 0 4px 6px rgba(0,0,0,0.07)`
- `--shadow-lg: 0 10px 15px rgba(0,0,0,0.1)`
- `--shadow-xl: 0 20px 25px rgba(0,0,0,0.15)`

**Transitions:** 0.1s (fast), 0.2s (base), 0.3s (slow)

---

## Layout Patterns

### Application Shell

```css
.app-container {
    display: flex;
    height: 100vh;
    overflow: hidden;
}

.app-sidebar {
    width: 200px;
    background-color: var(--bg-primary);
    transition: width 0.3s ease;
}

.app-sidebar.collapsed { width: 50px; }

.app-content {
    flex: 1;
    overflow-y: auto;
    background-color: var(--bg-tertiary);
}
```

**Features:** Collapsible sidebar (200px → 50px), tooltips on collapsed state

### Navigation Sidebar

```css
.sidebar-item {
    display: flex;
    align-items: center;
    padding: 12px 16px;
    color: white;
    cursor: pointer;
    transition: background-color 0.2s ease;
}

.sidebar-item:hover {
    background-color: rgba(255, 255, 255, 0.1);
}

.sidebar-item.active {
    background-color: var(--primary);
}
```

**Menu Items:** Accueil, Design, Auto-Documentation, Tâches, Configurations, Documents, Rapport des documents, Administration, Accès

### Master-Detail Layout

```css
.master-detail-container {
    display: flex;
    height: 100vh;
}

.master-pane {
    width: 600px;
    border-right: 1px solid var(--border-light);
}

.detail-pane {
    flex: 1;
    display: flex;
    flex-direction: column;
}
```

**Use Cases:** Task tracking, document management, workflow monitoring

---

## Component Library

### Buttons

**Primary:**
```css
.btn-primary {
    background-color: var(--primary);
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 4px;
    cursor: pointer;
}
.btn-primary:hover { background-color: var(--primary-hover); }
```

**Outline:**
```css
.btn-outline {
    background-color: transparent;
    color: var(--primary);
    border: 1.5px solid var(--primary);
    padding: 6px 14px;
}
.btn-outline:hover {
    background-color: var(--primary);
    color: white;
}
```

**Icon:**
```css
.btn-icon {
    background: transparent;
    border: none;
    color: var(--color-text-secondary);
    padding: 6px 8px;
    font-size: 16px;
}
.btn-icon:hover { color: var(--primary); }
```

### Forms & Inputs

**Text Input:**
```css
.form-input {
    padding: 6px 12px;
    border: 1px solid var(--border-dark);
    border-radius: 4px;
    font-size: 13px;
    width: 100%;
}
.form-input:focus {
    outline: 2px solid var(--primary);
    border-color: var(--primary);
}
.form-input:disabled {
    background-color: var(--bg-light);
    color: var(--color-text-disabled);
}
```

**Form Grid:**
```css
.form-grid {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 16px 20px;
}

.form-label {
    font-size: 13px;
    color: var(--color-text-secondary);
    font-weight: 600;
    text-align: right;
}
```

**Toggle Switch:**
```css
.toggle-switch {
    width: 50px;
    height: 26px;
    background-color: #e0e0e0;
    border-radius: 13px;
    cursor: pointer;
}
.toggle-switch.active { background-color: var(--primary); }

.toggle-handle {
    width: 22px;
    height: 22px;
    background: white;
    border-radius: 50%;
    transition: transform 0.2s;
}
.toggle-switch.active .toggle-handle { transform: translateX(24px); }
```

**Badge:**
```css
.badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 12px;
    background-color: #e0e0e0;
    border-radius: 4px;
    font-size: 12px;
}
```

### Tables

**Basic Table:**
```css
.data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
}

.data-table thead {
    background-color: var(--bg-light);
    position: sticky;
    top: 0;
}

.data-table th {
    padding: 10px 12px;
    text-align: left;
    font-weight: 600;
    border-bottom: 2px solid var(--border-light);
}

.data-table tbody tr:nth-child(odd) { background-color: #fafbfc; }
.data-table tbody tr:hover { background-color: var(--info-bg); }

.data-table td {
    padding: 8px 12px;
    border-bottom: 1px solid var(--border-light);
}
```

**Hierarchical Tree:**
```css
.tree-toggle.collapsed::before { content: '▶'; }
.tree-toggle.expanded::before { content: '▼'; }

.tree-row[data-level="1"] { padding-left: 24px; }
.tree-row[data-level="2"] { padding-left: 48px; }
.tree-row[data-level="3"] { padding-left: 72px; }
```

### Tabs & Navigation

**Tabs:**
```css
.tabs-container {
    display: flex;
    border-bottom: 2px solid var(--border-light);
    background-color: var(--bg-light);
}

.tab {
    padding: 12px 24px;
    background: transparent;
    border: none;
    color: var(--color-text-secondary);
    cursor: pointer;
}
.tab:hover {
    background-color: #e8e8e8;
    color: var(--primary);
}
.tab.active {
    background-color: var(--primary);
    color: white;
}
```

**Breadcrumb:**
```css
.breadcrumb {
    font-size: 14px;
    color: var(--color-text-secondary);
}
.breadcrumb a {
    color: var(--primary);
    text-decoration: none;
}
.breadcrumb a:hover { text-decoration: underline; }
```

### Status Indicators

**Status Badge:**
```css
.status-badge {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
}

.status-badge.success {
    background-color: var(--success-bg);
    color: var(--success-text);
}
.status-badge.warning {
    background-color: var(--warning-bg);
    color: var(--warning-text);
}
.status-badge.error {
    background-color: var(--error-bg);
    color: var(--error-text);
}
```

---

## Complex Patterns

### 1. Workflow-Based List with Folder Tree

**Description:** Split layout with collapsible folder tree sidebar (250px) and multi-select data table with bulk actions.

**Key Features:**
- Folder tree navigation with expand/collapse
- Active state highlighting (primary blue)
- Multi-select checkboxes
- Bulk action toolbar (shows on selection)
- Status badges and pagination

**Main CSS:**
```css
.workflow-sidebar {
    width: 250px;
    background-color: var(--bg-light);
}

.folder-item.active {
    background-color: var(--primary);
    color: white;
}

.bulk-action-toolbar {
    display: none;
    background-color: var(--info-bg);
}
.bulk-action-toolbar.active { display: flex; }
```

**Use Cases:** Document management, task queues, collection status tracking

### 2. Master-Detail with Multi-Tab Views

**Description:** Task list (left 600px) + detail panel (right) with 5 tabs: Général, Activités, Graphique, Résultats, Événement.

**Key Features:**
- Active item: dark blue (#4a7b98)
- Status badges: Failed=red, Success=green
- Form with badges and toggles
- Activity timeline with color-coded borders
- Interactive graph visualization
- File list with download links
- Expandable event cards

**Main CSS:**
```css
.master-item.active {
    background-color: #4a7b98;
    color: white;
}

.activity-item.success { border-left: 4px solid var(--success); }
.activity-item.error { border-left: 4px solid var(--error); }

.event-expandable.expanded .event-expandable-content {
    max-height: 500px;
}
```

**Use Cases:** Task execution monitoring, job tracking, data processing sessions

### 3. Static Data Table with Advanced Filtering

**Description:** Large dataset table with column-based filtering, pagination, and CSV export.

**Filter Syntax:**
```
column:operator value
Examples:
  Domaine:= Axway
  Application:contains nexus
  username:!= admin
```

**Operators:** `=`, `contains`, `starts`, `ends`, `!=`

**Key Features:**
- Sticky header
- Zebra striping (#fafbfc odd rows)
- Page sizes: 10/25/50/100
- Export to CSV
- Real-time filtering

**Use Cases:** User rights (6800+ records), audit trails, administrative data

### 4. File Upload Drop Zone

**Features:**
- Dashed border (default)
- Blue highlight on drag-over
- Multiple file support
- File list with remove buttons

```css
.file-drop-zone {
    border: 2px dashed #a0b5c8;
    background-color: #f0f5f9;
    min-height: 400px;
}
.file-drop-zone.drag-over {
    border-color: var(--primary);
    background-color: var(--info-bg);
}
```

### 5. Code Editor with Syntax Highlighting

**Features:**
- Line numbers (gray background)
- Syntax colors: variables=blue, operators=gray, keywords=purple, strings=red, comments=green
- Inline row editing (yellow background)
- Monospace font (Consolas)

### 6. Dual-Panel Selection List

**Features:**
- Left: reference list
- Right: selected items (orange #f57c00)
- Click to select/deselect
- Search filters

```css
.reference-list-item.selected {
    color: #f57c00;
    font-weight: 500;
}
```

### 7. Collapsible Form Sections

**Features:**
- Chevron rotation (0deg → -90deg)
- Max-height transition
- Radio buttons disable non-selected controls
- Nested options with left border

```css
.section-header.collapsed .chevron {
    transform: rotate(-90deg);
}
.section-content {
    max-height: 2000px;
    transition: max-height 0.3s;
}
.section-content.collapsed { max-height: 0; }
```

### 8. AI Assistant Chatbot

**Features:**
- Fixed bottom-right position
- User messages: right-aligned blue
- Assistant messages: left-aligned gray
- Typing indicator
- Auto-resize textarea

```css
.chatbot-container {
    position: fixed;
    bottom: 24px;
    right: 24px;
    width: 400px;
    max-height: 600px;
}
```

### 9. Dependencies View

**Features:**
- Two sections: "Objects that use this" + "Objects used by this"
- Sortable tables
- State badges
- Expandable sections

---

## Implementation Guidelines

### Best Practices

1. **CSS Variables First** - Always use custom properties
2. **Component Isolation** - BEM naming convention
3. **Responsive Design** - Mobile-first approach
4. **Performance** - Use transform/opacity for animations
5. **Accessibility** - WCAG AA minimum

### Form Alignment Standards

- Labels: 14px font, 22px line-height, right-aligned
- Values: 14px font, 22px line-height
- Inputs: 26px height, 2px vertical padding

### Edit Mode Pattern

1. Boolean state variable
2. Button toggle (Edit → Save/Cancel)
3. Transform spans to inputs
4. Preserve data for Cancel

### Collapsible Sections

- Chevron: `rotate(0deg)` expanded, `rotate(-90deg)` collapsed
- Content: `max-height` transition
- Animation: `0.2s ease`

### Color Consistency

| Usage | Color |
|-------|-------|
| Input borders | #c0c0c0 |
| Section dividers | #e0e0e0 |
| Non-editable cells | #f5f5f5 |
| Section headers | #315f7c |
| Destructive actions | #dc2626 |
| Selected items (dual-list) | #f57c00 |

### Accessibility

**Focus States:**
```css
*:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 2px;
}
```

**Requirements:**
- Color contrast: 4.5:1 (normal), 3:1 (large)
- Touch targets: 44x44px minimum
- Keyboard navigation required
- Screen reader labels for icons

### Dark Mode

```css
@media (prefers-color-scheme: dark) {
    :root {
        --main-bg-color: #202124;
        --main-color: #e8eaed;
    }
}
```

### shadcn/ui Integration

```css
:root {
    --background: var(--grayscale-gs-background);
    --foreground: var(--grayscale-gs-primary);
    --primary: var(--primary);
    --destructive: #DC2626;
    --border: var(--grayscale-gs-quarterly-1);
    --radius: 6px;
}
```

---

## Quick Reference

**Common Spacing:** Form gap 16px, Section margin 20px, Card padding 16px, Button 8px/16px, Input 6px/12px

**Common Colors:** Primary #407CA0, Success #16a34a, Warning #f59e0b, Error #dc2626, Info #0e7490, Orange #f57c00

**Icon Sizes:** Small 16px, Medium 20px, Large 24px, Actions 18px

**Border Widths:** Standard 1px, Emphasis 1.5px, Thick 2px, Status 4px

---

**End of Style Guide** - All patterns follow established design tokens for visual consistency.
