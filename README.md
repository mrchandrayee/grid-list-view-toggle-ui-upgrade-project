# Grid List View Toggle UI Upgrade — Runnable Project

Recreation of the uploaded **“GRID LIST VIEW TOGGLE UI UPGRADE — HTML | CSS | JS”** video.

## Video UI recreated

### Basic Grid List View
- Categories header.
- Compact grid/list toggle controls.
- Two category tiles: Laptops and Mobiles.
- Blue selected toggle button.
- Grid layout displays the two category cards side by side.
- List layout stacks the cards vertically.

### Premium Grid List View
- Categories header with a two-button segmented toggle.
- Purple/blue gradient active toggle indicator.
- Premium category cards with circular gradient icon backgrounds.
- Grid layout: two columns.
- List layout: full-width stacked rows with left-aligned icons and labels.
- Smooth layout transition and subtle card shadows.

## Working interactions
- Grid and List buttons work independently in Basic and Premium sections.
- Active toggle state and `aria-pressed` update on every click.
- Premium indicator slides between the two toggle options.
- Category cards animate between two-column grid and one-column list layouts.

## Readable source code transcribed from the video

### HTML (visible structure)

```html
<button class="view-btn" data-view="grid">
  <i data-lucide="grid-2x2"></i>
</button>
<button class="view-btn" data-view="list">
  <i data-lucide="list"></i>
</button>
</div>
</div>
<div class="category-grid premium-grid">
  <article class="category-item"></article>
</div>
```

### CSS (readable portions)

```css
.premium-toggle .view-btn {
  width: 48px;
  height: 42px;
}

.category-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  transition: grid-template-columns 0.45s ease, gap 0.45s ease;
}

.category-grid.list {
  grid-template-columns: 1fr;
}
```

The screen clearly shows the above layout rules and the HTML structure for the view buttons and category grid. The rest of the HTML, styling and JavaScript are reconstructed to make the demo independently runnable. The video shows the premium toggle in a compact rendered size; its source CSS width/height snippet is preserved above.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
grid-list-view-toggle-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a functional recreation of the visible video UI and readable code, not a byte-for-byte extraction of the creator's complete original source project.
