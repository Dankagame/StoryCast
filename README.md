# StoryCast Microsite

An accessible 3-page microsite built with Vanilla HTML5, SCSS, and minimal JavaScript.

## Folder structure

```text
StoryCast/
├── index.html
├── about.html
├── README.md
├── scripts/
│   └── main.js
├── media/
│   ├── story-1-captions.vtt
│   └── story-1-cover.svg
├── story/
│   └── story-1.html
├── transcripts/
│   └── story-1-transcript.txt
└── styles/
    ├── css/
    │   └── main.css
    └── scss/
        ├── _colors.scss
        ├── _layout.scss
        ├── _spacing.scss
        ├── _typography.scss
        └── main.scss
```

## Pages

- `index.html`: Home page with hero and featured story cards.
- `about.html`: Accessibility statement and support details.
- `story/story-1.html`: Story detail page with captioned media and transcript.

## SCSS architecture

- Tokens and foundations are split into partials:
  - `_colors.scss`
  - `_typography.scss`
  - `_spacing.scss`
  - `_layout.scss`
- `main.scss` imports the partials and defines styles in cascade layers:
  - `@layer base`
  - `@layer components`
  - `@layer utilities`
- Class naming uses BEM (`site-header__inner`, `story-card__body`, `button--ghost`).

## Container query implementation

The story card and media card are set as containers:

- `container-type: inline-size;`
- `container-name: story-card` / `media-card`

Responsive behavior is handled with container queries:

- `@container story-card (min-width: 36rem)` switches story cards to a 2-column card layout.
- `@container media-card (max-width: 30rem)` reduces media card padding and caption size in narrow parent containers.

This allows components to adapt based on their own rendered width, not only viewport size.

## WCAG 2.1 AA compliance approach

- Semantic landmarks: `header`, `nav`, `main`, `section`, `article`, `footer`, `figure`, `figcaption`.
- One `h1` per page with logical heading order.
- Keyboard support:
  - Visible `:focus-visible` outline
  - Skip link to `#main-content`
  - Native keyboard-accessible links and media controls
- Captions provided via `.vtt` `track` on media.
- Full transcript included directly below media.
- Color contrast selected for text and interactive controls at AA target ratios.
- ARIA used only where helpful (`aria-label`, `aria-labelledby`, `aria-current`).

## Accessibility checklist

- [x] Skip-to-content link on all pages
- [x] One `h1` per page
- [x] Logical heading hierarchy (`h1` > `h2` > `h3`)
- [x] Semantic landmarks and minimal non-semantic wrappers
- [x] Media includes caption track (`media/story-1-captions.vtt`)
- [x] Transcript section below media (`story/story-1.html`)
- [x] Visible keyboard focus states
- [x] Keyboard-accessible navigation
- [x] Descriptive image alt text
- [x] Sufficient contrast color tokens

## How to run locally

1. Open terminal in project root:
   ```bash
   cd /Users/Prince/StoryCast
   ```
2. Start a local static server (Python example):
   ```bash
   python3 -m http.server 5500
   ```
3. Open:
   - `http://localhost:5500/index.html`
   - `http://localhost:5500/about.html`
   - `http://localhost:5500/story/story-1.html`

## Optional SCSS compile command

If you have Dart Sass installed:

```bash
sass styles/scss/main.scss styles/css/main.css --style=expanded
```

## Design reference

Figma reference provided: [StoryCast design](https://www.figma.com/design/T9m3JMuqbNlNVivSDqTqbB/story-cast-design?node-id=0-1&p=f&t=AfY3N9RuEcfRh68x-0)

