# Studio Site — UI Kit

A marketing / portfolio site for **objet a research**, designed as a sketchbook the public can leaf through.

## Surfaces (click-through prototype)

1. **Index** — wordmark, lede, current reading, project shelf, letter signup, colophon.
2. **Project case study** (clicking a project on the shelf) — a long-form notes view with marginalia.
3. **Reading list** (clicking "reading" in nav) — what the studio is reading this month.
4. **About** — studio philosophy + the pencil swatch.

## Components

- `TopNav.jsx` — wordmark + lowercase nav, current-page squiggle.
- `Hero.jsx` — italic display headline, italic lede paragraph, "currently looking at" line.
- `ProjectShelf.jsx` + `ProjectCard.jsx` — rough-box cards, asymmetric, alternating motifs.
- `ReadingList.jsx` — pencil-numbered list of books with marginalia.
- `LetterSignup.jsx` — underlined input + ghost submit button.
- `Colophon.jsx` — small print, studio info, copyright in mono.
- `MarkGlyph.jsx` — helper that renders an SVG mark by id.

Open `index.html` directly.
