> Paths such as `tools/…` and `refs/…` below refer to the development repository this bundle was built in (they hold the measuring harness and copies of the installed DSH stylesheets). This repository ships the theme itself.

# Components layer (stage 4)

File: `client.components.js` → `COMPONENTS_CSS`, injected as a separate
`<style data-dsh-layer="components">`. The palette and geometry live in other layers; here
there is only what those tokens and the global reset cannot express — **structure** that
the stock rules never declared.

## Why a separate layer, not tokens

The token map (stage 2) sets 157 color variables, the shape layer (stage 3) sets radii,
frames, shadows and focus. But `box-shadow: var(--dsw-elevation-*)` cannot add a 6px rule
to a quote, and `border-radius: 0` cannot turn a borderless table into a brutalist
container: those are literals in the component sheets. This layer overrides them.

## How we hook into components

Classes are CSS-modules hashes where both the prefix and the trailing number change
(`._markdown_13jw0_5`, `.mP3x-q_sidebarCol`). There are two stable anchors:

| Anchor | What it is | Why it is stable |
|---|---|---|
| `[class*="_markdown_"]` | root of the rendered markdown | `_markdown_` is an infix shared by all builds; the tail is ignored |
| `.md-code-block` | wrapper of a fenced block | a second, **unhashed** class: the frontend renders `<div class="<hash>_block_kjs70_4 md-code-block" data-code-wrap>`. Confirmed in `dsh-web-frontend/dist/assets/index-*.js` |

Everything else is tags (`h1`, `h2`, `blockquote`, `hr`, `table`, `th`, `td`,
`:not(pre) > code`, `a`, `mark`) and element pseudo-elements (`::-webkit-scrollbar-thumb`,
`::selection`).

## What is ported from the source theme

Sections 5, 6, 9, 10, 11 of `obsidian-brutalgarden/theme.css`.

| Surface | Source (Obsidian) | Here |
|---|---|---|
| H1 | `uppercase`, `letter-spacing:-0.02em`, 700 | same, additive to `font: var(--dsw-font-markdown-h1)` |
| H2 | `border-bottom:3px`, `padding-bottom:.25em` | same |
| Quote | background `secondary` + `border-left:6px` in blue | background `--dsw-alias-bg-layer-2`, rule `--dsw-alias-link` (paper — blue `#2e5cff`, stone — lime) |
| HR | `--hr-thickness:3px` | `height:3px` (stock — `.5px`) |
| Inline code | `border:2px` | `2px` in color `border-l3` (stock — `.5px` in color `border-l1`) |
| Code block | `border:3px` + `shadow-brutal` | 3px frame + `3px 3px 0 var(--dsh-hard-shadow)` |
| Table | 3px frame, shadow, `th` lime/uppercase/700, `td` 2px | same, `th` in the dark scheme — lime 18% |
| Link | fill-underline | 2px underline in the link color, `offset 3px`, full color on hover |
| Mark | lime + 1px frame | same |

**Why links are not a gradient fill.** In the source it is
`linear-gradient(transparent 60%, var(--neo-orange) 60%)` on internal links and a
translucent blue on external ones. In chat the link length is arbitrary, and there is
already a lime accent around it — the fill starts competing with the background. A thick
line under the text reads the same way but does not break the line's horizontal flow.

## Dark scheme

Three rules with `body[data-ds-dark-theme]` — where the source itself makes a separate
variant: table header (lime 18% instead of solid lime), `mark` (lime 25% + a translucent
frame), text selection (lime 28%).

## Scrollbar and selection

- The stock CSS draws the thumb as a pill: `border-radius:999px` + `corner-shape:round`.
  The universal reset of the shape layer (`*, *::before, *::after`) does not reach
  **element** pseudo-elements, so the thumb stayed round. Here it is named explicitly and
  zeroed; the width (12px) and the inset (2px) go through variables the stock rules
  already read (`--dsh-scrollbar-width`, `--dsh-scrollbar-thumb-border`).
- `::selection` is not declared **even once** in the bundle (checked: zero rules), meaning the
  OS highlight was in effect. Now: paper — black background with white text, stone — lime
  28% (as in the source).

## Gates

- `node tools/module-harness.cjs` — loader semantics: the third chunk resolves, `apply`
  mounts **two** sheets tagged `shape`/`components`, dispose removes both, 16 CSS fragments
  are in place.
- `node tools/components-preview.cjs` — **48 checks × 2 schemes** on real sheets from the
  bundle and real hash classes. It checks `getComputedStyle` (who actually won the
  cascade), not the presence of a declaration: the stock CSS already declares a `.5px` code
  frame and `padding-left:0` on the first cell, so a text test would pass without the layer
  too. Separately it checks that the layer's `::-webkit-scrollbar-thumb` rule is **last**
  in the cascade, and that `::selection` comes from the scheme actually applied to the
  document.
- `node tools/shape-preview.cjs` — 30/30 × 2, shape regression.

## Fonts: the decision

The theme **does not set fonts**, and that is deliberate:

- The source theme does not bundle them either — it declares stacks on Obsidian variables
  (`--font-text-theme: "iA Writer Duo S"`, `--font-interface-theme: "iA Writer
  Quattro S"`, `--font-monospace-theme: "iA Writer Mono S"`) and notes that user settings
  override them.
- The DSH profile already has exactly this set: `textFontFamily: "iA Writer Duo S"`,
  `codeFontFamily: "iA Writer Mono S"`, `terminalFontFamily: "iA Writer Quattro S"`,
  `fontSize: 14`. All three families are installed on the system (verified with
  `InstalledFontCollection`).
- Overriding `--dsw-font-family` from the theme would mean breaking the user's font choice
  in settings, which in DSH is written onto `body` through `--dsh-font-family-text`.
- `--dsw-font-family-brand: 'Montserrat'` is **DSH's own** font, not the theme's: it is
  used only on the onboarding screen (`.GAdqeW_page :lang(en) h1`, the brand) and is not
  installed on the system, so it silently falls back to the text stack. There is nothing to
  change for brutalism's sake: it is a screen the user sees once.
