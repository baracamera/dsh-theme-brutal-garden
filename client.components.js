// Brutal Garden — component layer (stage 4).
//
// The palette (stage 2) and the shape layer (stage 3) are token-driven: they
// can recolour anything and flatten anything, but they cannot add structure that
// the stock sheets never declared — a 6px quote rule, a boxed table, an
// underlined link. Those are literals in component CSS, so they need their own
// sheet. Ported from obsidian-brutalgarden (MIT), sections 5, 6, 9, 10, 11.
//
// Selector strategy. Component classes are CSS-modules hashes; the prefix and
// the trailing number change with every build (._markdown_13jw0_5,
// .mP3x-q_sidebarCol). What is stable is the "_markdown_" infix and, for code
// blocks, an additional unhashed class: the frontend renders
//   <div class="<hash>_block_kjs70_4 md-code-block" data-code-wrap="…">
// (verified in dsh-web-frontend/dist/assets/index-*.js), so `.md-code-block` is
// a public hook. Everything below is keyed on one of those two anchors.
//
// Specificity notes are inline where the stock sheet would otherwise win.
window.__ModuleLoader__.load({
  id: 'dsh-theme-brutal-garden/client',
  chunk: 'client.components.js',
  factory() {
    const LIME = '#c2f970'
    const INK = '#1a1a1a'

    const COMPONENTS_CSS = `
/* ===================== markdown: typography ===================== */
/* Source: "5. ЗАГОЛОВКИ — гигантский слэб, uppercase". iA Writer tops out at
   weight 700, so density is carried by size, uppercase and negative tracking
   instead of a heavier weight. The stock rule sets only
   font: var(--dsw-font-markdown-h1), so these three are additive. */
[class*="_markdown_"] h1 {
  text-transform: uppercase;
  letter-spacing: -0.02em;
  font-weight: 700;
}

/* Source: "H2 — подчёркнут жирной линией, как на сайте". */
[class*="_markdown_"] h2 {
  border-bottom: 3px solid var(--dsw-alias-border-l3);
  padding-bottom: 0.25em;
  letter-spacing: -0.01em;
  font-weight: 700;
}

/* ===================== markdown: quote ===================== */
/* Source: "9. ЦИТАТЫ — страница книги": secondary fill plus a 6px blue rule.
   --dsw-alias-link carries that blue on paper and lime on stone, which is this
   theme's adaptation of --neo-blue for the dark scheme (raw #2e5cff sits at
   ~2.5:1 against #26211e). */
[class*="_markdown_"] blockquote {
  border-left: 6px solid var(--dsw-alias-link);
  background: var(--dsw-alias-bg-layer-2);
  padding: 1rem 1.25rem;
  font-style: normal;
}

/* ===================== markdown: rules and separators ===================== */
/* Stock: height .5px. A hairline is not a separator in this identity. */
[class*="_markdown_"] hr {
  height: 3px;
  background: var(--dsw-alias-border-l3);
}

/* ===================== code ===================== */
/* Stock inline code: border .5px solid var(--dsw-alias-border-l1) at padding
   0 5px — on stone a #2a2623 hairline is invisible. Source wants 2px. */
[class*="_markdown_"] :not(pre) > code {
  border-width: 2px;
  border-style: solid;
  border-color: var(--dsw-alias-border-l3);
  padding-inline: 6px;
}

/* Fenced block: the stock panel is flat (background only). Source:
   pre { border: 3px; box-shadow: var(--shadow-brutal-sm) }.
   The banner is sticky inside this box, so the frame has to live here rather
   than on the inner pre — otherwise the banner scrolls out of the frame. */
.md-code-block {
  border: 3px solid var(--dsw-alias-border-l3);
  box-shadow: 3px 3px 0 var(--dsh-hard-shadow);
}

/* ===================== markdown: tables ===================== */
/* Source: "10. ТАБЛИЦЫ — brutal-контейнер". Stock is borderless by design
   (.5px rules, padding-left: 0 on the first cell), so this one overrides both
   the box and the cell padding.
   Specificity: [class*="_markdown_"] table th (0,1,2) beats the stock
   ._tableScroll th (0,1,1); the first-child padding override needs the extra
   :first-child pseudo-class against ._tableScroll th:first-child (0,2,1), which
   is why those two rules are spelled out instead of using padding shorthand. */
[class*="_markdown_"] table {
  border: 3px solid var(--dsw-alias-border-l3);
  box-shadow: 4px 4px 0 var(--dsh-hard-shadow);
}

[class*="_markdown_"] table th,
[class*="_markdown_"] table td {
  border: 2px solid var(--dsw-alias-border-l2);
  padding: 8px 12px;
}

[class*="_markdown_"] table th:first-child,
[class*="_markdown_"] table td:first-child {
  padding-left: 12px;
}

[class*="_markdown_"] table td:last-child {
  padding-right: 12px;
}

[class*="_markdown_"] table th {
  background: ${LIME};
  color: ${INK};
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-weight: 700;
}

/* Dark scheme adaptation from the source (lime at 18% with a stone border,
   label-primary text on top). */
body[data-ds-dark-theme] [class*="_markdown_"] table th {
  background: rgba(194, 249, 112, 0.18);
  color: var(--dsw-alias-label-primary);
}

/* ===================== markdown: links ===================== */
/* Source signature is an underline-fill under the link (section 6). On text of
   unknown length a gradient fill fights the background, so the fill becomes a
   thick underlined rule in the link colour: same reading, no layout surprise.
   Stock declares text-decoration: none plus invisible 3px side borders used as
   the focus target; those are left alone. */
[class*="_markdown_"] a {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
  text-decoration-color: color-mix(in srgb, var(--dsw-alias-link) 55%, transparent);
}

@media (hover: hover) {
  [class*="_markdown_"] a:hover {
    text-decoration-color: var(--dsw-alias-link);
  }
}

/* ===================== markdown: highlight ===================== */
/* Source: "==ВЫДЕЛЕНИЕ== — [3Э] Третий Элемент: лайм + тонкая рамка". */
[class*="_markdown_"] mark {
  background: ${LIME};
  color: ${INK};
  border: 1px solid #000000;
  padding: 0 0.15em;
}

body[data-ds-dark-theme] [class*="_markdown_"] mark {
  background: rgba(194, 249, 112, 0.25);
  color: var(--dsw-alias-label-primary);
  border-color: rgba(194, 249, 112, 0.5);
}

/* ===================== scrollbar ===================== */
/* The stock sheet draws a 5px pill: border-radius 999px plus
   corner-shape: round. The shape layer's universal reset covers "*::before" and
   "*::after" but not element pseudo-elements, so a scrollbar thumb stays round
   unless it is named. Geometry comes from these three variables, which the
   stock ::-webkit-scrollbar rules consume directly.
   12px with a 2px transparent border paints an 8px solid bar — the source theme
   asks for a chunky square thumb (--scrollbar-radius: 0) and, unlike a 10px bar,
   this one is measurable in a screenshot against the stock 5px. */
body {
  --dsh-scrollbar-width: 12px;
  --dsh-scrollbar-thumb-border: 2px;
}

::-webkit-scrollbar-thumb {
  border-radius: 0 !important;
}

/* ===================== text selection ===================== */
/* No stock sheet declares ::selection (checked: zero rules in the bundle), so
   it is whatever the OS highlight is. Source: paper paints black-on-white,
   stone paints lime at 28%. */
::selection {
  background-color: #000000;
  color: #ffffff;
}

body[data-ds-dark-theme] ::selection {
  background-color: rgba(194, 249, 112, 0.28);
  color: var(--dsw-alias-label-primary);
}

/* ===================== composer send button ===================== */
/* On paper the send button is ink and its hover state is also ink
   (--dsw-alias-button-primary-hover is #000000 in the light scheme), so hovering
   it changes nothing — the button reads as permanently black. On stone it is
   lime with a lighter lime on hover, which is the intended feel.
   The component reads --dsw-alias-button-info-fill for the fill and
   --dsw-alias-label-on-color for the icon (046-root.css), and both are single
   per-scheme tokens: a token cannot express "on hover". So the hover state is
   written as a rule, scoped to the light scheme only — dark already behaves.
   Selector: the send button is the only [class*="_primary"] inside the composer
   card (verified in the live DOM: 1 match under [data-phase]), and
   [data-composer-card] is a stable data attribute, unlike the hashed class
   GRgSLq_primary whose prefix changes per build.
   Colours: brand lime for the fill, the stone canvas for the icon — the same
   pairing the dark scheme uses (measured in the live dark UI: rgb(33,25,18)).
   Contrast 12.8:1, so the arrow stays legible. */
@media (hover: hover) {
  body:not([data-ds-dark-theme]) [data-composer-card] [class*="_primary"]:hover:not(:disabled) {
    background: ${LIME};
    color: #211912;
  }
}

/* ===================== buttons: physical press ===================== */
/* Source, section 15 "КНОПКИ — эффект физического нажатия":
     button:not(.clickable-icon), .mod-cta {
       border: 3px solid var(--background-modifier-border) !important;
       box-shadow: var(--shadow-brutal-sm);       // 3px 3px 0
       font-weight: 700;
       transition: transform .05s, box-shadow .05s;
     }
     button:not(.clickable-icon):active { transform: translate(2px, 2px); box-shadow: none }
   The press is the point: the button sinks by the shadow's offset and the shadow
   disappears, so it reads as physically pushed into the paper.
   Scope. Only text-button variants, listed explicitly: DSH's icon buttons (rail,
   toolbar, copy, zoom, info, panel) live in 28px rows where a 3px frame plus a
   3px shadow wrecks the layout, and the source excludes its icon buttons for the
   same reason (.clickable-icon). The list below is the CSS-modules *names* —
   secondaryButton, primaryButton, linkButton, dangerButton, the _outline_
   primitive, and the legacy button-* hooks from the fortune sheets.
   Colours. The source uses pure black on paper and #57534e on stone; ours follow
   the warmed palette (ink #1a1a1a, border-l3 #605445), and the shadow uses the
   theme's hard-shadow variable, which is lime-tinted on stone.
   The inset ring an outline button paints in the shape layer is replaced rather
   than doubled: box-shadow is one property, so the offset wins. */
body {
  --dsh-button-frame: #1a1a1a;
}

body[data-ds-dark-theme] {
  --dsh-button-frame: #605445;
}

button:is(
  [class*="secondaryButton"],
  [class*="primaryButton"],
  [class*="linkButton"],
  [class*="dangerButton"],
  [class*="_outline_"],
  .button-basic,
  .button-default,
  .button-danger
) {
  border: 3px solid var(--dsh-button-frame) !important;
  box-shadow: 3px 3px 0 var(--dsh-hard-shadow);
  font-weight: 700;
  transition: transform 0.05s ease, box-shadow 0.05s ease;
}

button:is(
  [class*="secondaryButton"],
  [class*="primaryButton"],
  [class*="linkButton"],
  [class*="dangerButton"],
  [class*="_outline_"],
  .button-basic,
  .button-default,
  .button-danger
):active:not(:disabled) {
  transform: translate(2px, 2px);
  box-shadow: none;
}
`

    return { COMPONENTS_CSS }
  },
})
