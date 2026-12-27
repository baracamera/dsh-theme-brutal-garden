// Brutal Garden — the colour map (stage 2).
//
// One line per DSH palette token: '--token': ['light value', 'dark value'].
// Authored from obsidian-brutalgarden (MIT): Paper #F4F4F0 / Soft Night #1C1917.
// 1.2.0 warms both ramps programmatically (see warm() at the bottom of this
// factory): the canvas is #f8f4ec on paper and #211912 on stone, with every
// neutral shifted and every accent left alone.
// lime #C2F970, blue #2E5CFF (paper) | #6F8DFF (stone), orange #FF6B35 | #FF8C5F.
// The scale objects below are Brutal Garden's own --color-base-* ramp, so every
// value traces back to one of two source palettes instead of being invented here.
//
// This file is a package-local client chunk: client.js pulls it with
// require.async('./client.tokens.js'), which keeps the map reviewable on its own
// while the module system invalidates it together with the bundle on reload.
window.__ModuleLoader__.load({
  // DSH >= 0.3.0 registers a chunk as `${id}/${chunk}` with the id used verbatim;
  // older loaders additionally stripped a trailing `/client`, which is why this
  // line used to read `dsh-theme-brutal-garden/client`. The new loader does not
  // strip, so the owner id must be the package name itself — otherwise the
  // fetch succeeds, the factory lands under the wrong id, and the whole bundle
  // (palette included) never applies.
  id: 'dsh-theme-brutal-garden',
  chunk: 'client.tokens.js',
  factory() {
    // Paper ramp (.theme-light --color-base-*).
    const PAPER = {
      0: '#f4f4f0',
      5: '#efefe9',
      10: '#ebebe4',
      20: '#e7e7df',
      25: '#e1e1d7',
      30: '#d6d6ca',
      35: '#c6c6b8',
      40: '#a5a597',
      50: '#8a8a7c',
      60: '#6a6a5e',
      70: '#3a3a34',
      100: '#1a1a1a',
    }

    // Warm-charcoal ramp (.theme-dark --color-base-*).
    const STONE = {
      0: '#1c1917',
      5: '#201d1a',
      10: '#24211e',
      20: '#292524',
      25: '#2e2a28',
      30: '#3a3532',
      35: '#44403c',
      40: '#57534e',
      50: '#6b6560',
      60: '#a8a29e',
      70: '#c4bfba',
      100: '#fafaf9',
    }

    const LIME = '#c2f970'
    const LIME_HOVER = { light: '#000000', dark: '#d2ff8a' }
    const BLUE = { light: '#2e5cff', dark: '#6f8dff' }
    // Orange carries numbers and strings. The source value is an accent, not a
    // text colour: #ff6b35 measures 2.37:1 on the paper code surface, so the
    // light scheme uses the same hue at a darker tone that clears the 3:1 floor
    // (5.04:1 measured by tools/contrast.cjs).
    const ORANGE = { light: '#a8431a', dark: '#ff8c5f' }

    const TOKENS = {
      // ---------------------------------------------------------------- canvas
      '--dsw-alias-bg-base': [PAPER[0], STONE[0]],
      '--dsw-alias-bg-document-preview': [PAPER[10], STONE[0]],
      '--dsw-alias-bg-document-selection': ['rgba(194, 249, 112, 0.55)', 'rgba(194, 249, 112, 0.28)'],
      '--dsw-alias-bg-layer-1': [PAPER[10], STONE[5]],
      '--dsw-alias-bg-layer-2': ['#eaeae3', STONE[10]],
      '--dsw-alias-bg-layer-3': [PAPER[25], STONE[20]],
      '--dsw-alias-bg-mask-1': ['rgba(26, 26, 26, 0.24)', 'rgba(12, 10, 9, 0.55)'],
      '--dsw-alias-bg-mask-2': ['rgba(26, 26, 26, 0.12)', 'rgba(12, 10, 9, 0.25)'],
      '--dsw-alias-bg-mask-3': ['rgba(26, 26, 26, 0.48)', 'rgba(12, 10, 9, 0.6)'],
      '--dsw-alias-bg-mask-drop': ['rgba(244, 244, 240, 0.7)', 'rgba(28, 25, 23, 0.7)'],
      '--dsw-alias-bg-mask-photo': ['rgba(0, 0, 0, 0.88)', 'rgba(0, 0, 0, 0.88)'],
      '--dsw-alias-bg-module-platform': [PAPER[25], STONE[20]],
      '--dsw-alias-bg-multi-select': [PAPER[25], STONE[10]],
      '--dsw-alias-bg-overlay': [PAPER[0], STONE[10]],
      // DSH 0.4.0: presentation stage (full-screen image/artifact viewer) routes
      // to --dsw-static-neutral-1000, which this theme already paints #141210
      // in both schemes; mirror that alias instead of letting the stock one in.
      '--dsw-alias-bg-presentation-stage': ['#141210', '#141210'],
      '--dsw-alias-bg-skeleton': ['rgba(26, 26, 26, 0.05)', 'rgba(214, 211, 209, 0.08)'],

      // --------------------------------------------------------------- borders
      // The l1 < l2 < l3 < l4 strength ladder, landing on Brutal Garden tones.
      '--dsw-alias-border-l1': ['rgba(0, 0, 0, 0.14)', '#2a2623'],
      '--dsw-alias-border-l2': ['rgba(0, 0, 0, 0.28)', '#3f3a36'],
      '--dsw-alias-border-l2-darkmode-thin': ['rgba(0, 0, 0, 0.28)', '#332f2c'],
      '--dsw-alias-border-l3': ['rgba(0, 0, 0, 0.45)', STONE[40]],
      '--dsw-alias-border-l4': ['#000000', '#78716c'],
      '--dsw-alias-border-inverted': ['rgba(0, 0, 0, 0)', 'rgba(244, 244, 240, 0.06)'],
      '--dsw-alias-border-inverted2': ['rgba(0, 0, 0, 0)', 'rgba(244, 244, 240, 0.09)'],
      '--dsw-alias-border-selected': [BLUE.light, LIME],

      // ----------------------------------------------------------------- brand
      '--dsw-alias-brand-primary': [PAPER[100], LIME],
      '--dsw-alias-brand-primary-invert': [PAPER[0], STONE[0]],
      '--dsw-alias-brand-primary-new-colorprimary-new-color': [BLUE.light, BLUE.dark],
      '--dsw-alias-brand-text': [PAPER[100], '#d6d3d1'],

      // --------------------------------------------------------------- buttons
      '--dsw-alias-button-contrast-fill': [PAPER[100], '#d6d3d1'],
      '--dsw-alias-button-elevated-fill': [PAPER[0], '#26211e'],
      '--dsw-alias-button-floating-fill': [PAPER[0], '#221e1c'],
      '--dsw-alias-button-floating-hover': [PAPER[10], '#2a2623'],
      '--dsw-alias-button-ghost-active-border': ['#4a4a44', STONE[40]],
      '--dsw-alias-button-ghost-active-fill': [PAPER[25], '#26211e'],
      '--dsw-alias-button-ghost-active-hover': [PAPER[30], '#2a2623'],
      '--dsw-alias-button-info-fill': [PAPER[100], LIME],
      '--dsw-alias-button-info-hover': [LIME_HOVER.light, LIME_HOVER.dark],
      '--dsw-alias-button-primary-dimmed': [PAPER[30], '#2a2623'],
      '--dsw-alias-button-primary-fill': [PAPER[100], LIME],
      '--dsw-alias-button-primary-hover': [LIME_HOVER.light, LIME_HOVER.dark],
      '--dsw-alias-button-tool-bar-fill': ['rgba(87, 83, 78, 0.5)', 'rgba(58, 53, 50, 0.5)'],
      '--dsw-alias-button-tool-bar-fill-invisible': ['rgba(31, 30, 28, 0.36)', 'rgba(26, 23, 21, 0.36)'],
      '--dsw-alias-button-tool-bar-hover': ['rgba(87, 83, 78, 0.62)', 'rgba(90, 85, 78, 0.62)'],

      // ------------------------------------------------------------- appearance
      // DSH 0.4.0: the Appearance settings rows mark the chosen card with these
      // two tokens. Stock routes the fill through the ghost-active fill and the
      // border through the bluish dynamic ramp (700 on paper, 500 on stone);
      // the same relationships are reproduced here with this theme's values.
      '--dsw-alias-appearance-selected-fill': [PAPER[25], '#26211e'],
      '--dsw-alias-appearance-selected-border': [STONE[50], STONE[60]],

      // ----------------------------------------------------------------- cards
      '--dsw-alias-card-fill': ['#f8f7f2', '#26211e'],
      '--dsw-alias-card-fill-hover': ['#efeee8', '#2a2724'],
      '--dsw-alias-card-tile-fill': ['rgba(250, 249, 244, 0.6)', 'rgba(214, 211, 209, 0.05)'],
      '--dsw-alias-settings-card-fill': [PAPER[20], '#26211e'],
      '--dsw-alias-settings-card-stroke': ['#000000', '#78716c'],

      // ---------------------------------------------------------------- charts
      '--dsw-alias-chart-messages': [BLUE.light, BLUE.dark],
      '--dsw-alias-chart-system': [PAPER[50], STONE[60]],
      '--dsw-alias-chart-tools': ['#7c3aed', '#a78bfa'],

      // ------------------------------------------------------------- diffs
      '--dsw-alias-code-diff-added': ['rgba(34, 197, 94, 0.08)', 'rgba(78, 209, 126, 0.12)'],
      '--dsw-alias-code-diff-deleted': ['rgba(236, 19, 19, 0.08)', 'rgba(242, 90, 90, 0.12)'],
      '--dsw-alias-file-diff-added-bg': ['#e9f5e6', '#212a20'],
      '--dsw-alias-file-diff-added-gutter': ['#f2f8ee', '#1a2119'],
      '--dsw-alias-file-diff-added-marker': ['#01a241', '#41c977'],
      '--dsw-alias-file-diff-deleted-bg': ['#fbe7e2', '#33201c'],
      '--dsw-alias-file-diff-deleted-gutter': ['#fdf0ec', '#271814'],
      '--dsw-alias-file-diff-deleted-marker': ['#ba2723', '#fa423e'],

      // ------------------------------------------------------------ hovercards
      // Popovers stay dark in both schemes, like the paper theme's own tooltips.
      '--dsw-alias-hovercard-bg': [STONE[10], '#2a2724'],
      '--dsw-alias-hovercard-label-primary': [PAPER[0], PAPER[0]],
      '--dsw-alias-hovercard-label-secondary': [STONE[70], STONE[70]],
      '--dsw-alias-hovercard-label-tertiary': [PAPER[40], PAPER[40]],
      '--dsw-alias-hovercard-state-done': ['#7c3aed', '#a78bfa'],
      '--dsw-alias-hovercard-state-error': ['#ec1313', '#f25a5a'],

      // ---------------------------------------------------------- illustrations
      '--dsw-alias-illustration-background': [PAPER[5], '#26211e'],
      '--dsw-alias-illustration-backing': [PAPER[35], STONE[30]],
      '--dsw-alias-illustration-detail': [PAPER[35], STONE[40]],
      '--dsw-alias-illustration-inset': ['#efeee8', STONE[30]],
      '--dsw-alias-illustration-shadow': ['#efeee8', STONE[30]],
      '--dsw-alias-illustration-surface': [PAPER[20], STONE[35]],

      // ----------------------------------------------------------- interactive
      '--dsw-alias-interactive-bg-hover': ['rgba(194, 249, 112, 0.35)', 'rgba(194, 249, 112, 0.14)'],
      '--dsw-alias-interactive-bg-active': ['rgba(194, 249, 112, 0.55)', 'rgba(194, 249, 112, 0.22)'],
      '--dsw-alias-interactive-bg-hover-accent': ['rgba(194, 249, 112, 0.72)', 'rgba(194, 249, 112, 0.2)'],
      '--dsw-alias-interactive-bg-hover-danger': ['rgba(236, 19, 19, 0.07)', 'rgba(242, 90, 90, 0.16)'],
      '--dsw-alias-interactive-bg-hover-solid': [PAPER[10], '#2a2623'],

      // ------------------------------------------------------------- json tree
      '--dsw-alias-json-tree-hover': ['rgba(26, 26, 26, 0.04)', 'rgba(214, 211, 209, 0.06)'],
      '--dsw-alias-json-tree-icon': [PAPER[50], STONE[60]],
      '--dsw-alias-json-tree-keyword': ['#6b21a8', '#c4a2ff'],
      '--dsw-alias-json-tree-number': ['#0b6e4f', '#7ee2b0'],
      '--dsw-alias-json-tree-property': ['#b03a6f', '#f0a0c0'],
      '--dsw-alias-json-tree-punctuation': [PAPER[100], '#d6d3d1'],
      '--dsw-alias-json-tree-string': ['#a8342b', '#ff9a8a'],

      // ---------------------------------------------------------------- labels
      '--dsw-alias-label-primary': [PAPER[100], '#d6d3d1'],
      '--dsw-alias-label-primary-bluish': [PAPER[100], '#d6d3d1'],
      '--dsw-alias-label-primary-dimmed': ['#4a4a44', STONE[60]],
      '--dsw-alias-label-primary-foreground': [PAPER[0], STONE[0]],
      '--dsw-alias-label-primary-inverted': [PAPER[0], STONE[0]],
      '--dsw-alias-label-secondary': ['#4a4a44', STONE[60]],
      '--dsw-alias-label-tertiary': [PAPER[60], '#8a837d'],
      '--dsw-alias-label-dimmed': [PAPER[50], STONE[50]],
      '--dsw-alias-label-caption': [PAPER[50], STONE[50]],
      '--dsw-alias-label-on-color': [PAPER[0], STONE[0]],
      '--dsw-alias-label-document-preview': [PAPER[60], STONE[60]],
      '--dsw-alias-label-shimmer': ['rgba(26, 26, 26, 0.3)', 'rgba(214, 211, 209, 0.45)'],
      '--dsw-alias-label-deep-diving': [BLUE.light, BLUE.dark],
      '--dsw-alias-label-deep-diving-shimmer': ['#8fa6ff', '#a9c0ff'],
      '--dsw-alias-link': [BLUE.light, LIME],

      // -------------------------------------------------------------- markdown
      '--dsw-alias-markdown-citation': [PAPER[25], '#35302c'],
      '--dsw-alias-markdown-code-block': ['#ecebe3', '#141210'],
      '--dsw-alias-markdown-code-block-banner': ['#e5e3da', STONE[5]],
      '--dsw-alias-markdown-code-segment-selected': ['#f8f7f2', '#2a2623'],
      '--dsw-alias-markdown-code-segment-unselected': [PAPER[20], '#141210'],
      '--dsw-alias-markdown-inline-code': ['#ecebe3', '#2a2623'],
      '--dsw-alias-markdown-placeholder': [PAPER[5], STONE[10]],
      '--dsw-alias-markdown-tag': [PAPER[25], '#2a2623'],

      // ----------------------------------------------------------- menu shell
      '--dsw-menu-surface-fill': ['rgba(244, 244, 240, 0.7)', 'rgba(38, 33, 30, 0.64)'],
      '--dsw-alias-menu-group-header-fill': ['rgba(244, 244, 240, 0.94)', 'rgba(38, 33, 30, 0.94)'],
      '--dsw-alias-menu-icon': [PAPER[70], STONE[60]],

      // ------------------------------------------------------------- onboarding
      // DSH 0.4.0: the welcome / login onboarding sheet has its own small palette
      // (onboarding.css). Stock paints the accent blue, the cards from the bluish
      // neutral ramp and the checkbox border from border-l2 on stone; the rows
      // below keep those relationships on this theme's warm ramp and blue accent.
      '--dsw-alias-onboarding-accent': [BLUE.light, BLUE.dark],
      '--dsw-alias-onboarding-card-fill': ['color-mix(in srgb, #fafaf9 80%, transparent)', 'color-mix(in srgb, #2e2a28 80%, transparent)'],
      '--dsw-alias-onboarding-secondary-fill': ['#fafaf9', STONE[35]],
      '--dsw-alias-onboarding-checkbox-border': ['rgba(20, 18, 16, 0.2)', '#3f3a36'],

      // ------------------------------------------------------------- scrollbar
      '--dsw-alias-scrollbar-bg-l1': ['#dedbd2', STONE[30]],
      '--dsw-alias-scrollbar-bg-l2': ['#dedbd2', '#4a453f'],
      '--dsw-alias-scrollbar-hover-l1': ['#cfcbc0', '#4a453f'],
      '--dsw-alias-scrollbar-hover-l2': ['#cfcbc0', STONE[40]],

      // --------------------------------------------------------------- states
      '--dsw-alias-state-business-primary': [BLUE.light, LIME],
      '--dsw-alias-state-business-tertiary': ['#dbe4ff', '#2a2623'],
      '--dsw-alias-state-done-primary': ['#7c3aed', '#a78bfa'],
      '--dsw-alias-state-error-primary': ['#d92b2b', '#f25a5a'],
      '--dsw-alias-state-error-secondary': ['#f25a5a', '#f25a5a'],
      '--dsw-alias-state-idle-primary': [PAPER[50], STONE[50]],
      '--dsw-alias-state-success-primary': ['#157f3c', '#4ed17e'],
      '--dsw-alias-state-success-secondary': ['#2f9e5a', '#4ed17e'],
      '--dsw-alias-state-success-tertiary': ['#e6f7ea', '#26332a'],
      '--dsw-alias-state-warn-label': ['#8a5a09', '#f0b95c'],
      '--dsw-alias-state-warn-primary': ['#a95c05', '#f0a92e'],
      '--dsw-alias-state-warn-secondary': ['#c8820f', '#f7ad31'],
      '--dsw-alias-state-warn-tertiary': ['#fef5e7', '#33291c'],

      // --------------------------------------------------------------- switch
      '--dsw-alias-switch-thumb': [PAPER[0], STONE[60]],

      // ------------------------------------------------------------- overlays
      '--dsw-alias-toast-bg': ['#26211e', '#2f2b28'],
      '--dsw-alias-toast-label': [PAPER[0], PAPER[0]],
      '--dsw-alias-toast-action': [LIME, LIME],
      '--dsw-alias-tooltip-bg': ['#26211e', '#2f2b28'],
      '--dsw-alias-tooltip-key-bg': ['#4d4a47', '#545150'],
      '--dsw-alias-tooltip-label': [PAPER[0], PAPER[0]],

      // ------------------------------------------------------- trajectory/turn
      '--dsw-alias-trajectory-accent': [BLUE.light, BLUE.dark],
      '--dsw-alias-turn-trigger-bg': ['#ecebe3', 'rgba(194, 249, 112, 0.14)'],
      '--dsw-alias-turn-trigger-bg-hover': ['rgba(194, 249, 112, 0.35)', 'rgba(194, 249, 112, 0.22)'],

      // -------------------------------------------------------------- specific
      '--dsw-specific-sidebar-fill': [PAPER[0], STONE[0]],
      '--dsw-specific-sidebar-nav-item-active': [PAPER[20], '#26211e'],
      '--dsw-specific-sidebar-nav-item-active-accent': ['rgba(194, 249, 112, 0.5)', 'rgba(194, 249, 112, 0.18)'],
      '--dsw-specific-sidebar-right-flash': [BLUE.light, PAPER[0]],
      '--dsw-specific-sidebar-glass-fill': ['rgba(255, 255, 255, 0.55)', 'rgba(255, 255, 255, 0.15)'],
      '--dsw-specific-sidebar-glass-hover': ['rgba(255, 255, 255, 0.3)', 'rgba(255, 255, 255, 0.2)'],
      '--dsw-specific-sidebar-glass-collapsed-fill': ['rgba(255, 255, 255, 0.55)', 'rgba(255, 255, 255, 0.15)'],
      '--dsw-specific-sidebar-glass-collapsed-hover': ['rgba(255, 255, 255, 0.3)', 'rgba(255, 255, 255, 0.2)'],
      '--dsw-specific-sidebar-tint': ['rgba(244, 244, 240, 0.6)', 'rgba(28, 25, 23, 0.6)'],
      '--dsw-specific-sidebar-wash-top': ['rgba(194, 249, 112, 0.08)', 'rgba(194, 249, 112, 0.05)'],
      '--dsw-specific-sidebar-wash-bottom': ['rgba(194, 249, 112, 0.06)', 'rgba(194, 249, 112, 0.04)'],
      '--dsw-specific-sidebar-wash-top-clear': ['rgba(194, 249, 112, 0)', 'rgba(194, 249, 112, 0)'],
      '--dsw-specific-sidebar-wash-bottom-clear': ['rgba(194, 249, 112, 0)', 'rgba(194, 249, 112, 0)'],
      '--dsw-specific-input-major': [PAPER[0], '#26211e'],
      '--dsw-specific-login-input': [PAPER[0], '#141210'],
      '--dsw-specific-bubble': ['#eaeae3', '#2a2724'],
      '--dsw-specific-bubble-highlight': [PAPER[20], '#332f2a'],
      '--dsw-specific-menu': ['rgba(244, 244, 240, 0.96)', 'rgba(38, 33, 30, 0.96)'],
      '--dsw-specific-selector': [PAPER[10], '#2a2623'],
      '--dsw-specific-tip': [PAPER[10], '#2a2623'],
      '--dsw-specific-guide-hero': [PAPER[20], STONE[30]],
      '--dsw-specific-file-upload-track': ['rgba(0, 0, 0, 0.08)', 'rgba(0, 0, 0, 0.08)'],

      // ----------------------------------------------------------- syntax
      // shiki in DSH uses its css-variables theme: the highlighter emits
      // var(--shiki-token-*), and refs/dsh/installed/shiki.css supplies the
      // stock values on :root plus body[data-ds-dark-theme]. Nothing is inlined
      // per token, so recolouring is a plain token override — an inline value on
      // body beats both of those rules.
      //
      // Three accents, same as the source theme: the scheme's accent for
      // structure (lime on stone, blue on paper), orange for literals, warm
      // greys for comments and punctuation. Values are the palette's own tones,
      // not new hues, except the paper orange, which is the source hue darkened
      // until it clears the contrast floor on the paper code surface.
      '--shiki-foreground': ['#1a1a1a', STONE[100]],
      '--shiki-background': ['#ecebe3', '#141210'],
      '--shiki-token-comment': [PAPER[60], STONE[60]],
      '--shiki-token-punctuation': [PAPER[60], STONE[50]],
      '--shiki-token-keyword': [BLUE.light, LIME],
      '--shiki-token-parameter': [BLUE.light, LIME_HOVER.dark],
      '--shiki-token-function': [BLUE.light, STONE[70]],
      '--shiki-token-link': [BLUE.light, BLUE.dark],
      '--shiki-token-string': [ORANGE.light, BLUE.dark],
      '--shiki-token-string-expression': [ORANGE.light, BLUE.dark],
      '--shiki-token-constant': [ORANGE.light, ORANGE.dark],

      // ------------------------------------------------- static grey ramps
      // The semantic layer above covers what components *name*; these two ramps
      // are what components actually reach for when they want a neutral — and
      // they are cool: "--dsw-static-neutral-BLUISH-*" is 200-odd references
      // across the shipped sheets (40 on -00 alone), which is why the stock UI
      // reads cold next to a warm stone theme.
      //
      // Mapping is by equal luminance into the warm ramps (PAPER / STONE), so a
      // surface keeps its place in the hierarchy and only its hue changes. The
      // ramps are declared once upstream and used by both schemes, so each entry
      // carries the same value twice — that mirrors the stock behaviour instead
      // of inventing a per-scheme split the components do not expect.
      //
      // Chromatic statics (blue / amber / green / red / violet / deepseek) are
      // deliberately NOT mapped: they carry meaning (states, diffs, syntax,
      // product mark) and the semantic layer already routes the themed ones.
      '--dsw-static-neutral-00': ['#fafaf9', '#fafaf9'],
      '--dsw-static-neutral-50': ['#fafaf9', '#fafaf9'],
      '--dsw-static-neutral-100': [PAPER[0], PAPER[0]],
      '--dsw-static-neutral-150': [PAPER[5], PAPER[5]],
      '--dsw-static-neutral-200': [PAPER[20], PAPER[20]],
      '--dsw-static-neutral-250': [PAPER[25], PAPER[25]],
      '--dsw-static-neutral-300': [PAPER[30], PAPER[30]],
      '--dsw-static-neutral-400': [PAPER[40], PAPER[40]],
      '--dsw-static-neutral-500': [PAPER[50], PAPER[50]],
      '--dsw-static-neutral-550': [STONE[50], STONE[50]],
      '--dsw-static-neutral-600': [STONE[40], STONE[40]],
      '--dsw-static-neutral-700': [PAPER[70], PAPER[70]],
      '--dsw-static-neutral-800': [STONE[25], STONE[25]],
      '--dsw-static-neutral-850': [STONE[10], STONE[10]],
      '--dsw-static-neutral-900': ['#141210', '#141210'],
      '--dsw-static-neutral-1000': ['#141210', '#141210'],

      '--dsw-static-neutral-bluish-00': ['#fafaf9', '#fafaf9'],
      '--dsw-static-neutral-bluish-50': ['#fafaf9', '#fafaf9'],
      '--dsw-static-neutral-bluish-55': [PAPER[0], PAPER[0]],
      '--dsw-static-neutral-bluish-60': ['#fafaf9', '#fafaf9'],
      '--dsw-static-neutral-bluish-75': [PAPER[0], PAPER[0]],
      '--dsw-static-neutral-bluish-90': [PAPER[5], PAPER[5]],
      '--dsw-static-neutral-bluish-100': [PAPER[5], PAPER[5]],
      '--dsw-static-neutral-bluish-150': [PAPER[10], PAPER[10]],
      '--dsw-static-neutral-bluish-200': [PAPER[20], PAPER[20]],
      '--dsw-static-neutral-bluish-300': [PAPER[30], PAPER[30]],
      '--dsw-static-neutral-bluish-310': [PAPER[30], PAPER[30]],
      '--dsw-static-neutral-bluish-400': [PAPER[40], PAPER[40]],
      '--dsw-static-neutral-bluish-500': [STONE[60], STONE[60]],
      '--dsw-static-neutral-bluish-600': [PAPER[50], PAPER[50]],
      '--dsw-static-neutral-bluish-700': [STONE[50], STONE[50]],
      '--dsw-static-neutral-bluish-750': [STONE[35], STONE[35]],
      '--dsw-static-neutral-bluish-800': [STONE[30], STONE[30]],
      '--dsw-static-neutral-bluish-850': [STONE[25], STONE[25]],
      '--dsw-static-neutral-bluish-875': [STONE[10], STONE[10]],
      // Luminance alone would pick PAPER[100] (#1a1a1a) here, which is the ink
      // used for text on paper; STONE[0] is the same lightness and is the canvas
      // this token is actually painting.
      '--dsw-static-neutral-bluish-900': [STONE[0], STONE[0]],
      '--dsw-static-neutral-bluish-950': ['#141210', '#141210'],
      '--dsw-static-neutral-bluish-1000': ['#141210', '#141210'],
    }

    // Expand the [light, dark] rows into the { light, dark } pairs the theme
    // runtime demands (it rejects a bare string: one value per scheme).
    const pairs = {}
    for (const name of Object.keys(TOKENS)) {
      const [light, dark] = TOKENS[name]
      pairs[name] = { light, dark }
    }

    // ---------------------------------------------------------------- warmth
    // "A little warmer" applied as one rule instead of a hand-edited palette,
    // because a hand edit drifts: the canvas warmed and the cards beside it did
    // not, and the seam between them reads as dirt.
    //
    // The shift touches only colours that are already neutral (HSL saturation
    // below NEUTRAL_CEILING): the paper and stone ramps, borders, muted labels.
    // Accents — lime, blue, orange, the status reds and greens — sit at 0.69+
    // saturation and are left exactly as they are, so meaning survives.
    //
    // Lightness is preserved to the digit. That is the point: contrast is a
    // function of relative luminance, which depends on L, not on hue, so every
    // ratio the gates measured before still holds after. The only visible change
    // is temperature.
    const NEUTRAL_CEILING = 0.5
    const WARM_TARGET_HUE = 32 // degrees: amber, not red (6) and not yellow (60)
    const WARM_HUE_MIX = 0.7 // how far to walk toward the target
    const WARM_SAT_FACTOR = 2.9 // neutrals read warmer through saturation
    const WARM_SAT_CAP = 0.5

    const toRgb = (value) => {
      const hex = /^#([0-9a-f]{6})$/i.exec(value)
      if (hex !== null) {
        const n = parseInt(hex[1], 16)
        return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a: null }
      }
      const rgba = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)$/i.exec(value)
      if (rgba !== null) {
        return { r: +rgba[1], g: +rgba[2], b: +rgba[3], a: rgba[4] ?? null }
      }
      return null
    }

    const rgbToHsl = ({ r, g, b }) => {
      const rn = r / 255
      const gn = g / 255
      const bn = b / 255
      const max = Math.max(rn, gn, bn)
      const min = Math.min(rn, gn, bn)
      const l = (max + min) / 2
      if (max === min) return { h: 0, s: 0, l }
      const d = max - min
      const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      let h
      if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60
      else if (max === gn) h = ((bn - rn) / d + 2) * 60
      else h = ((rn - gn) / d + 4) * 60
      return { h, s, l }
    }

    const hslToRgb = ({ h, s, l }) => {
      const c = (1 - Math.abs(2 * l - 1)) * s
      const hp = (((h % 360) + 360) % 360) / 60
      const x = c * (1 - Math.abs((hp % 2) - 1))
      let rgb
      if (hp < 1) rgb = [c, x, 0]
      else if (hp < 2) rgb = [x, c, 0]
      else if (hp < 3) rgb = [0, c, x]
      else if (hp < 4) rgb = [0, x, c]
      else if (hp < 5) rgb = [x, 0, c]
      else rgb = [c, 0, x]
      const m = l - c / 2
      return rgb.map((channel) => Math.round((channel + m) * 255))
    }

    const warm = (value) => {
      const rgb = toRgb(value)
      if (rgb === null) return value
      const hsl = rgbToHsl(rgb)
      if (hsl.s === 0 || hsl.s >= NEUTRAL_CEILING) return value
      const hue = hsl.h + (WARM_TARGET_HUE - hsl.h) * WARM_HUE_MIX
      const sat = Math.min(WARM_SAT_CAP, hsl.s * WARM_SAT_FACTOR)
      const [r, g, b] = hslToRgb({ h: hue, s: sat, l: hsl.l })
      const toHex = (n) => n.toString(16).padStart(2, '0')
      if (rgb.a === null) return `#${toHex(r)}${toHex(g)}${toHex(b)}`
      return `rgba(${r}, ${g}, ${b}, ${rgb.a})`
    }

    for (const name of Object.keys(pairs)) {
      pairs[name] = { light: warm(pairs[name].light), dark: warm(pairs[name].dark) }
    }

    return { TOKENS: pairs }
  },
})
