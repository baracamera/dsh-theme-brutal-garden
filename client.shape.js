// Brutal Garden — the shape layer (stage 3).
//
// The palette map (./client.tokens.js) only carries colour pairs. Everything
// that makes the silhouette brutalist — corners, frames, shadows, focus — lives
// here as one stylesheet, injected by client.js inside ctx.effect so removing the
// plugin removes the layer with it.
//
// Why this is CSS and not tokens:
//   `ctx.theme.overrideTokens` accepts colours only, and DeepSeek Harness spends
//   its geometry on five radius tokens while writing 196 literal radii into
//   component sheets (measured by tools/shape-inventory.cjs). Overriding the
//   tokens alone leaves every literal pill and squircle standing, so the corner
//   rule has to reach the elements, not the variables.
//
// Values ported from obsidian-brutalgarden (MIT): radius strictly 0, borders
// 2–3px solid, hard offset shadows with no blur, ink-on-paper / lime-on-stone.
//
// This file is a package-local client chunk: client.js pulls it with
// require.async('./client.shape.js'), so it stays reviewable on its own and is
// invalidated together with the bundle on reload.
window.__ModuleLoader__.load({
  // The loader derives the chunk id as `${id}/${chunk}` with the id used
  // verbatim (DSH >= 0.3.0; older loaders stripped a trailing `/client` first).
  // Registering this file under any other id (e.g. `.../client.shape`)
  // produces the wrong chunk id, and require.async then fails with "loaded
  // without registering" — which takes the whole bundle down, palette
  // included. Both chunks of one package therefore register under the package
  // id, exactly like the built-in packages do.
  id: 'dsh-theme-brutal-garden',
  chunk: 'client.shape.js',
  factory() {
    // Brutal Garden's hard-shadow colour: ink on paper, a lime glow on warm
    // stone. Dark surfaces swallow pure black, so the dark scheme shadows with
    // the accent at low alpha the way the source theme does.
    const HARD_SHADOW = {
      light: '#000000',
      dark: 'rgba(194, 249, 112, 0.22)',
    }

    // One stylesheet, both schemes: the app toggles `data-ds-dark-theme` on
    // <body>, so scheme-dependent values are written twice rather than computed.
    const SHAPE_CSS = `
/* ---------- silhouette: nothing curves ---------- */
/* The source theme zeroes every radius it can name (pill, toggle, checkbox,
   scrollbar, callout) and forces the rest with !important. Same here: the
   literal 999px pills and 50% circles in the component sheets are exactly the
   softness this look removes, and a token override cannot reach them. */
:root:root {
  --dsw-radius-xs: 0px;
  --dsw-radius-sm: 0px;
  --dsw-radius-md: 0px;
  --dsw-radius-lg: 0px;
  --dsw-radius-xl: 0px;
  --dsw-radius-panel: 0px;
  /* corner-shape.css deforms every corner along superellipse(1.5); with square
     corners there is nothing to deform, and plain arcs elsewhere stay plain. */
  --dsw-corner-shape: round;
}

*,
*::before,
*::after {
  border-radius: 0 !important;
}

/* ---------- material: hard offsets, no blur ---------- */
/* Custom properties are substituted where they are *used*, so defining the
   shadow colour once on body is enough: both the ladder below and every
   component reading --dsw-shadow-lv* resolve it in the element's own context,
   which is what keeps the dark scheme lime-tinted without a second rule. */
body {
  --dsh-hard-shadow: ${HARD_SHADOW.light};

  --dsw-shadow-lv1: 2px 2px 0 var(--dsh-hard-shadow);
  --dsw-shadow-lv1-blur: 3px 3px 0 var(--dsh-hard-shadow);
  --dsw-shadow-lv2: 3px 3px 0 var(--dsh-hard-shadow);
  --dsw-shadow-lv3: 6px 6px 0 var(--dsh-hard-shadow);
}

body[data-ds-dark-theme] {
  --dsh-hard-shadow: ${HARD_SHADOW.dark};
}

/* Elevation is a stroke plus a shadow. The stock sheets declare the trio on
   "body, body *" so components can rebind --dsw-elevation-stroke-color per
   surface; redeclaring on the same selector pair, later in the cascade, keeps
   that rebinding working while swapping the 0.5px hairline for a 2px frame and
   the blurred glow for a hard offset. */
body,
body * {
  --dsw-elevation-stroke: 0 0 0 2px var(--dsw-elevation-stroke-color);
  --dsw-elevation-panel:
    0 0 0 2px var(--dsw-elevation-stroke-color), 4px 4px 0 var(--dsh-hard-shadow);
  --dsw-elevation-prominent:
    0 0 0 2px var(--dsw-elevation-stroke-color), 6px 6px 0 var(--dsh-hard-shadow);
  --dsw-elevation-soft:
    0 0 0 2px var(--dsw-elevation-stroke-color), 3px 3px 0 var(--dsh-hard-shadow);
}

/* ---------- focus: a detached ring you cannot miss ---------- */
/* The stock ring is 2px and, under pointer input, transparent. Keyboard focus
   is the one case left, so give it a square offset ring instead of Chromium's
   rounded auto outline. */
:root:root {
  --dsw-focus-ring-width: 3px;
}

:focus-visible {
  outline-style: solid;
  outline-offset: 2px;
}

/* ---------- form controls: 1px literals become frames ---------- */
/* The elevation tokens cover surfaces, but a control's own outline is a literal
   in the component sheets: a .5px solid border on secondary buttons, 1px solid
   on inputs, and the delete button carries its colour through
   --dsh-button-outline-color with the width set elsewhere.
   None of that is reachable from a token, so the width is raised here.
   Only the width changes: an element whose border-style is none paints nothing,
   and border-box keeps every outer box the same size, so this cannot shift a
   layout. Checked in the stand on a real 36x20 switch and on a border:none
   button.
   The class fragments are the CSS-modules *names* (jrmgQW_secondaryButton,
   _6qcDqa_linkButton) — the hash prefix changes per build, the suffix does not. */
button,
[role="button"],
input,
select,
textarea,
[class*="Button"],
[class*="button"] {
  border-width: 2px;
}

/* Outline buttons do not use a border at all: the ring is an inset shadow whose
   width is the DPR-aware hairline variable, so it is ~1 device px at any scale.
   The stock rule in dist/index.css is
     ._outline_1ulci_56 { border: .5px solid transparent; box-shadow: inset 0 0 0
       var(--dsh-hairline-width, .5px) var(--dsh-button-outline-color, ...) }
   border-width cannot reach that, which is why the delete button kept its 1 px
   ring. Repaint the ring at 2px in the same colour variable, so per-button
   colours (danger red) still apply.
   The selector matches the CSS-modules name _outline_; the hash tail varies per
   build. Checked across the bundle: only this one component uses the name. */
[class*="_outline_"] {
  box-shadow: inset 0 0 0 2px var(--dsh-button-outline-color, var(--dsw-alias-border-l3));
}

/* ---------- dotted canvas ---------- */
/* The canvas is paper, and paper in this look has a dot grid on it.
   Where the dots have to go was measured, not guessed. Painting the app frame
   (mP3x-q_frame, the element that carries background: var(--dsw-alias-bg-base))
   produces nothing: opaque children sit on top of it and cover every pixel
   of it — the sidebar root and the conversation root. A probe that walked the
   DOM for elements whose computed background equals the canvas colour returned
   exactly those two as the large painters. The conversation root still carries
   data-phase. The sidebar root no longer keeps data-shortcut-modal="sidebar":
   in DSH 0.3.0 that attribute is only set while the sidebar is a drawer. The
   expanded root is the <hash>_root direct child of the stable sidebar slot
   outlet ([data-slot="sidebar"]), targeted below; the data-shortcut-modal
   selector remains for the drawer. The frame keeps the pattern as a fallback
   for the gaps between them.
   background-attachment: fixed is the part that matters: with per-element
   origins the grid would restart at every box, and the seam between the sidebar
   and the conversation would show a phase break as soon as the sidebar is
   resized. Fixed puts the whole window on one grid, and the texture stays put
   while the conversation scrolls — like a desk under the paper.
   Dots are copied from the source theme, not eyeballed: radial-gradient with a
   1px core and a 1px stop (a hard dot, no soft halo) at a 24px pitch, in a flat
   colour that sits ~1.1:1 against the canvas. The first attempt here used a 14px
   pitch and a 20% overlay — twice as dense and twice as loud as the original,
   which is why it read as texture instead of paper.
   Body-prefixed selectors are deliberate: DSH 0.3.0 injects component sheets
   on mount, after this stylesheet. The conversation root's stock
   .root { background: var(--dsw-alias-bg-base) } shorthand then wins on
   equal specificity and resets background-image to none; the sidebar root's
   stock .…_root { background: var(--dsw-specific-sidebar-fill) } does the
   same. The body prefix keeps every dot declaration above those shorthands
   regardless of insertion order. */
body [class*="frame"]:has([class*="sidebarCol"]),
body [data-shortcut-modal="sidebar"],
body [data-slot="sidebar"] > [class*="_root"],
body [data-phase] {
  /* Source theme: --grid-dot #e0e0d6 on paper, #292524 on stone, both ~1.1:1.
     Values below keep that relationship against this theme's warmer canvas. */
  --dsh-dot: #f1eade;
  background-image: radial-gradient(var(--dsh-dot) 1px, transparent 1px);
  background-size: 24px 24px;
  background-attachment: fixed;
}

body[data-ds-dark-theme] [class*="frame"]:has([class*="sidebarCol"]),
body[data-ds-dark-theme] [data-shortcut-modal="sidebar"],
body[data-ds-dark-theme] [data-slot="sidebar"] > [class*="_root"],
body[data-ds-dark-theme] [data-phase] {
  --dsh-dot: #2c241c;
}

/* ---------- structural frame ---------- */
/* The sidebar/centre separator is the app's one structural line; at the stock
   0.5px it reads as a seam rather than a frame.
   It must be a border, not an inset shadow. The sidebar column paints its fill
   on the column and then SidebarRoot — a full-size child with an opaque
   background: var(--dsw-specific-sidebar-fill) — covers the whole padding box,
   so an inset shadow on the column is painted *under* that child and never
   reaches the screen. Measured in the live window: no seam anywhere in 1938 px
   of width. A border lives in the border box, outside the child, so nothing can
   cover it, and an !important declaration beats the Windows-titlebar sheet, which
   removes the stock border outright:
   [data-windows-titlebar] .sidebarCol { border-right: none } — specificity 0,2,0
   against 0,1,0 here.
   Class names are CSS-modules hashes (mP3x-q_sidebarCol) whose prefix changes
   per build, so the match is the stable sidebarCol substring, not the whole name. */
[class*="sidebarCol"] {
  border-right: 2px solid var(--dsw-alias-border-l3) !important;
}
`

    return { SHAPE_CSS, HARD_SHADOW }
  },
})
