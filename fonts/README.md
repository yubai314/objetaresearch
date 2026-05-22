# Fonts

The studio ships **three brand families**, all bundled locally in this folder.

| Family | File | Used for |
|---|---|---|
| **TeX Gyre Termes** | `texgyretermes-regular.otf` | Latin display, headlines, body, lede. A Times Roman-compatible classical serif. |
| **Noto Serif SC** | `NotoSerifSC-VariableFont_wght.ttf` | Simplified-Chinese body and display, paired on the same baseline. Variable weight 300–900. |
| **Caveat** | *(Google Fonts CDN — fallback)* | Marginalia, handwritten captions, and the occasional aside. Never a primary heading. |
| **JetBrains Mono** | *(Google Fonts CDN — fallback)* | Labels, tags, metadata, code. Tracked wide, often uppercased at 12px. |

Both local fonts are wired in via `@font-face` at the top of `colors_and_type.css`. The CSS variable `--font-serif` is set to:

```css
'TeX Gyre Termes', 'Noto Serif SC', 'Times New Roman', 'Iowan Old Style', 'Songti SC', Georgia, serif;
```

— so Latin runs render in TeX Gyre Termes, CJK runs fall through to Noto Serif SC, and everything else falls through to system fallbacks.

## ⚠ Italic & bold are currently synthesised

The studio uploaded **only the regular cut** of TeX Gyre Termes. The rest of the family exists upstream and ships in the same package — please send the rest when you have them:

- `texgyretermes-italic.otf`
- `texgyretermes-bold.otf`
- `texgyretermes-bolditalic.otf`

Until then, browsers slant the regular for italic and embolden it for bold. Faux-italic on a classical Times-like serif is acceptable, but the real italic has different letterforms (e.g. a true italic `a`) and will significantly sharpen the look — particularly in the display headlines, ledes, pull-quotes, and the wordmark, all of which are italic.

## Noto Serif SC is variable

`NotoSerifSC-VariableFont_wght.ttf` is a variable-weight file (300 → 900). You can dial weight with `font-weight: 500` etc. without loading another file. The studio uses 400 for body, 500 for emphasis, 600+ sparingly.

## Where the fonts are referenced

- `colors_and_type.css` — `@font-face` declarations + `--font-serif`, `--font-cjk`, `--font-hand`, `--font-mono` variables.
- All UI kit components consume the variables (`var(--font-serif)` etc.) — swap a future font by editing the variable definition only.
