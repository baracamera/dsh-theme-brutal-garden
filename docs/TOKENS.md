> Paths such as `tools/…` and `refs/…` below refer to the development repository this bundle was built in (they hold the measuring harness and copies of the installed DSH stylesheets). This repository ships the theme itself.

# Brutal Garden token map

Generated from `client.tokens.js` by `node tools/token-coverage.cjs --md`.
Do not edit by hand: change the source and regenerate.

## Semantic layer

Coverage: **164 / 164** semantic color tokens that define the installed DSH styles
(`design-platform.css` + `base.css` + `onboarding.css`). `--dsw-menu-backdrop-filter` is
not mapped: it is a `backdrop-filter`, not a color.

DSH 0.4.0 added `--dsw-alias-bg-presentation-stage`, `--dsw-alias-appearance-selected-fill`,
`--dsw-alias-appearance-selected-border` and four `--dsw-alias-onboarding-*` tokens — all of
them are in the map below.

## Syntax highlighting

shiki in DSH runs on a **css-variables theme**: the highlighter emits `var(--shiki-token-*)`,
and the values come from the installed `shiki.css`. There are no inline colors on the
tokens, so the highlighting palette is overridden by a normal token override — inline on
`body` beats both `:root` and `body[data-ds-dark-theme]`.

Roles are colored with three accents and two neutrals: structure — the scheme accent (lime
on stone, blue on paper), literals — orange, comments and punctuation — warm grays. Covered:
**11 / 11** `--shiki-*` tokens. The paper orange is the same hue as the source, darkened to
5.0:1 on the code background (the original `#ff6b35` gives 2.37:1).

## Static ramps (stage 5)

Components take neutral surfaces not from the semantic layer but from
`--dsw-static-neutral-*` / `--dsw-static-neutral-bluish-*` — and those ramps are **cold**
("bluish" right in the name, ~200 references in the installed sheets). Covered: **38 / 38**
neutral steps: each is remapped onto an equal-lightness step of the warm PAPER/STONE ramp,
so the surface hierarchy is preserved and only the hue changes. The chromatic ramps (blue /
amber / green / red / violet / deepseek) are deliberately **not** overridden: they carry
meaning (states, diffs, the product mark).

Checks: `node tools/token-coverage.cjs` (coverage of all three layers),
`node tools/contrast.cjs` (text ≥ 3:1 on all surfaces, including the highlighting tokens on
the code background; dimmed/caption ≥ 2:1), `node tools/components-preview.cjs` (syntax
roles resolve through `var(--shiki-*)` in both schemes).
| token | light | dark |
|---|---|---|
| `--dsw-alias-appearance-selected-border` | `STONE[50]` | `STONE[60]` |
| `--dsw-alias-appearance-selected-fill` | `PAPER[25]` | `#26211e` |
| `--dsw-alias-bg-base` | `PAPER[0]` | `STONE[0]` |
| `--dsw-alias-bg-document-preview` | `PAPER[10]` | `STONE[0]` |
| `--dsw-alias-bg-document-selection` | `rgba(194, 249, 112, 0.55)` | `rgba(194, 249, 112, 0.28)` |
| `--dsw-alias-bg-layer-1` | `PAPER[10]` | `STONE[5]` |
| `--dsw-alias-bg-layer-2` | `#eaeae3` | `STONE[10]` |
| `--dsw-alias-bg-layer-3` | `PAPER[25]` | `STONE[20]` |
| `--dsw-alias-bg-mask-1` | `rgba(26, 26, 26, 0.24)` | `rgba(12, 10, 9, 0.55)` |
| `--dsw-alias-bg-mask-2` | `rgba(26, 26, 26, 0.12)` | `rgba(12, 10, 9, 0.25)` |
| `--dsw-alias-bg-mask-3` | `rgba(26, 26, 26, 0.48)` | `rgba(12, 10, 9, 0.6)` |
| `--dsw-alias-bg-mask-drop` | `rgba(244, 244, 240, 0.7)` | `rgba(28, 25, 23, 0.7)` |
| `--dsw-alias-bg-mask-photo` | `rgba(0, 0, 0, 0.88)` | `rgba(0, 0, 0, 0.88)` |
| `--dsw-alias-bg-module-platform` | `PAPER[25]` | `STONE[20]` |
| `--dsw-alias-bg-multi-select` | `PAPER[25]` | `STONE[10]` |
| `--dsw-alias-bg-overlay` | `PAPER[0]` | `STONE[10]` |
| `--dsw-alias-bg-presentation-stage` | `#141210` | `#141210` |
| `--dsw-alias-bg-skeleton` | `rgba(26, 26, 26, 0.05)` | `rgba(214, 211, 209, 0.08)` |
| `--dsw-alias-border-inverted` | `rgba(0, 0, 0, 0)` | `rgba(244, 244, 240, 0.06)` |
| `--dsw-alias-border-inverted2` | `rgba(0, 0, 0, 0)` | `rgba(244, 244, 240, 0.09)` |
| `--dsw-alias-border-l1` | `rgba(0, 0, 0, 0.14)` | `#2a2623` |
| `--dsw-alias-border-l2` | `rgba(0, 0, 0, 0.28)` | `#3f3a36` |
| `--dsw-alias-border-l2-darkmode-thin` | `rgba(0, 0, 0, 0.28)` | `#332f2c` |
| `--dsw-alias-border-l3` | `rgba(0, 0, 0, 0.45)` | `STONE[40]` |
| `--dsw-alias-border-l4` | `#000000` | `#78716c` |
| `--dsw-alias-border-selected` | `BLUE.light` | `LIME` |
| `--dsw-alias-brand-primary` | `PAPER[100]` | `LIME` |
| `--dsw-alias-brand-primary-invert` | `PAPER[0]` | `STONE[0]` |
| `--dsw-alias-brand-primary-new-colorprimary-new-color` | `BLUE.light` | `BLUE.dark` |
| `--dsw-alias-brand-text` | `PAPER[100]` | `#d6d3d1` |
| `--dsw-alias-button-contrast-fill` | `PAPER[100]` | `#d6d3d1` |
| `--dsw-alias-button-elevated-fill` | `PAPER[0]` | `#26211e` |
| `--dsw-alias-button-floating-fill` | `PAPER[0]` | `#221e1c` |
| `--dsw-alias-button-floating-hover` | `PAPER[10]` | `#2a2623` |
| `--dsw-alias-button-ghost-active-border` | `#4a4a44` | `STONE[40]` |
| `--dsw-alias-button-ghost-active-fill` | `PAPER[25]` | `#26211e` |
| `--dsw-alias-button-ghost-active-hover` | `PAPER[30]` | `#2a2623` |
| `--dsw-alias-button-info-fill` | `PAPER[100]` | `LIME` |
| `--dsw-alias-button-info-hover` | `LIME_HOVER.light` | `LIME_HOVER.dark` |
| `--dsw-alias-button-primary-dimmed` | `PAPER[30]` | `#2a2623` |
| `--dsw-alias-button-primary-fill` | `PAPER[100]` | `LIME` |
| `--dsw-alias-button-primary-hover` | `LIME_HOVER.light` | `LIME_HOVER.dark` |
| `--dsw-alias-button-tool-bar-fill` | `rgba(87, 83, 78, 0.5)` | `rgba(58, 53, 50, 0.5)` |
| `--dsw-alias-button-tool-bar-fill-invisible` | `rgba(31, 30, 28, 0.36)` | `rgba(26, 23, 21, 0.36)` |
| `--dsw-alias-button-tool-bar-hover` | `rgba(87, 83, 78, 0.62)` | `rgba(90, 85, 78, 0.62)` |
| `--dsw-alias-card-fill` | `#f8f7f2` | `#26211e` |
| `--dsw-alias-card-fill-hover` | `#efeee8` | `#2a2724` |
| `--dsw-alias-card-tile-fill` | `rgba(250, 249, 244, 0.6)` | `rgba(214, 211, 209, 0.05)` |
| `--dsw-alias-chart-messages` | `BLUE.light` | `BLUE.dark` |
| `--dsw-alias-chart-system` | `PAPER[50]` | `STONE[60]` |
| `--dsw-alias-chart-tools` | `#7c3aed` | `#a78bfa` |
| `--dsw-alias-code-diff-added` | `rgba(34, 197, 94, 0.08)` | `rgba(78, 209, 126, 0.12)` |
| `--dsw-alias-code-diff-deleted` | `rgba(236, 19, 19, 0.08)` | `rgba(242, 90, 90, 0.12)` |
| `--dsw-alias-file-diff-added-bg` | `#e9f5e6` | `#212a20` |
| `--dsw-alias-file-diff-added-gutter` | `#f2f8ee` | `#1a2119` |
| `--dsw-alias-file-diff-added-marker` | `#01a241` | `#41c977` |
| `--dsw-alias-file-diff-deleted-bg` | `#fbe7e2` | `#33201c` |
| `--dsw-alias-file-diff-deleted-gutter` | `#fdf0ec` | `#271814` |
| `--dsw-alias-file-diff-deleted-marker` | `#ba2723` | `#fa423e` |
| `--dsw-alias-hovercard-bg` | `STONE[10]` | `#2a2724` |
| `--dsw-alias-hovercard-label-primary` | `PAPER[0]` | `PAPER[0]` |
| `--dsw-alias-hovercard-label-secondary` | `STONE[70]` | `STONE[70]` |
| `--dsw-alias-hovercard-label-tertiary` | `PAPER[40]` | `PAPER[40]` |
| `--dsw-alias-hovercard-state-done` | `#7c3aed` | `#a78bfa` |
| `--dsw-alias-hovercard-state-error` | `#ec1313` | `#f25a5a` |
| `--dsw-alias-illustration-background` | `PAPER[5]` | `#26211e` |
| `--dsw-alias-illustration-backing` | `PAPER[35]` | `STONE[30]` |
| `--dsw-alias-illustration-detail` | `PAPER[35]` | `STONE[40]` |
| `--dsw-alias-illustration-inset` | `#efeee8` | `STONE[30]` |
| `--dsw-alias-illustration-shadow` | `#efeee8` | `STONE[30]` |
| `--dsw-alias-illustration-surface` | `PAPER[20]` | `STONE[35]` |
| `--dsw-alias-interactive-bg-active` | `rgba(194, 249, 112, 0.55)` | `rgba(194, 249, 112, 0.22)` |
| `--dsw-alias-interactive-bg-hover` | `rgba(194, 249, 112, 0.35)` | `rgba(194, 249, 112, 0.14)` |
| `--dsw-alias-interactive-bg-hover-accent` | `rgba(194, 249, 112, 0.72)` | `rgba(194, 249, 112, 0.2)` |
| `--dsw-alias-interactive-bg-hover-danger` | `rgba(236, 19, 19, 0.07)` | `rgba(242, 90, 90, 0.16)` |
| `--dsw-alias-interactive-bg-hover-solid` | `PAPER[10]` | `#2a2623` |
| `--dsw-alias-json-tree-hover` | `rgba(26, 26, 26, 0.04)` | `rgba(214, 211, 209, 0.06)` |
| `--dsw-alias-json-tree-icon` | `PAPER[50]` | `STONE[60]` |
| `--dsw-alias-json-tree-keyword` | `#6b21a8` | `#c4a2ff` |
| `--dsw-alias-json-tree-number` | `#0b6e4f` | `#7ee2b0` |
| `--dsw-alias-json-tree-property` | `#b03a6f` | `#f0a0c0` |
| `--dsw-alias-json-tree-punctuation` | `PAPER[100]` | `#d6d3d1` |
| `--dsw-alias-json-tree-string` | `#a8342b` | `#ff9a8a` |
| `--dsw-alias-label-caption` | `PAPER[50]` | `STONE[50]` |
| `--dsw-alias-label-deep-diving` | `BLUE.light` | `BLUE.dark` |
| `--dsw-alias-label-deep-diving-shimmer` | `#8fa6ff` | `#a9c0ff` |
| `--dsw-alias-label-dimmed` | `PAPER[50]` | `STONE[50]` |
| `--dsw-alias-label-document-preview` | `PAPER[60]` | `STONE[60]` |
| `--dsw-alias-label-on-color` | `PAPER[0]` | `STONE[0]` |
| `--dsw-alias-label-primary` | `PAPER[100]` | `#d6d3d1` |
| `--dsw-alias-label-primary-bluish` | `PAPER[100]` | `#d6d3d1` |
| `--dsw-alias-label-primary-dimmed` | `#4a4a44` | `STONE[60]` |
| `--dsw-alias-label-primary-foreground` | `PAPER[0]` | `STONE[0]` |
| `--dsw-alias-label-primary-inverted` | `PAPER[0]` | `STONE[0]` |
| `--dsw-alias-label-secondary` | `#4a4a44` | `STONE[60]` |
| `--dsw-alias-label-shimmer` | `rgba(26, 26, 26, 0.3)` | `rgba(214, 211, 209, 0.45)` |
| `--dsw-alias-label-tertiary` | `PAPER[60]` | `#8a837d` |
| `--dsw-alias-link` | `BLUE.light` | `LIME` |
| `--dsw-alias-markdown-citation` | `PAPER[25]` | `#35302c` |
| `--dsw-alias-markdown-code-block` | `#ecebe3` | `#141210` |
| `--dsw-alias-markdown-code-block-banner` | `#e5e3da` | `STONE[5]` |
| `--dsw-alias-markdown-code-segment-selected` | `#f8f7f2` | `#2a2623` |
| `--dsw-alias-markdown-code-segment-unselected` | `PAPER[20]` | `#141210` |
| `--dsw-alias-markdown-inline-code` | `#ecebe3` | `#2a2623` |
| `--dsw-alias-markdown-placeholder` | `PAPER[5]` | `STONE[10]` |
| `--dsw-alias-markdown-tag` | `PAPER[25]` | `#2a2623` |
| `--dsw-alias-menu-group-header-fill` | `rgba(244, 244, 240, 0.94)` | `rgba(38, 33, 30, 0.94)` |
| `--dsw-alias-menu-icon` | `PAPER[70]` | `STONE[60]` |
| `--dsw-alias-onboarding-accent` | `BLUE.light` | `BLUE.dark` |
| `--dsw-alias-onboarding-card-fill` | `color-mix(in srgb, #fafaf9 80%, transparent)` | `color-mix(in srgb, #2e2a28 80%, transparent)` |
| `--dsw-alias-onboarding-checkbox-border` | `rgba(20, 18, 16, 0.2)` | `#3f3a36` |
| `--dsw-alias-onboarding-secondary-fill` | `#fafaf9` | `STONE[35]` |
| `--dsw-alias-scrollbar-bg-l1` | `#dedbd2` | `STONE[30]` |
| `--dsw-alias-scrollbar-bg-l2` | `#dedbd2` | `#4a453f` |
| `--dsw-alias-scrollbar-hover-l1` | `#cfcbc0` | `#4a453f` |
| `--dsw-alias-scrollbar-hover-l2` | `#cfcbc0` | `STONE[40]` |
| `--dsw-alias-settings-card-fill` | `PAPER[20]` | `#26211e` |
| `--dsw-alias-settings-card-stroke` | `#000000` | `#78716c` |
| `--dsw-alias-state-business-primary` | `BLUE.light` | `LIME` |
| `--dsw-alias-state-business-tertiary` | `#dbe4ff` | `#2a2623` |
| `--dsw-alias-state-done-primary` | `#7c3aed` | `#a78bfa` |
| `--dsw-alias-state-error-primary` | `#d92b2b` | `#f25a5a` |
| `--dsw-alias-state-error-secondary` | `#f25a5a` | `#f25a5a` |
| `--dsw-alias-state-idle-primary` | `PAPER[50]` | `STONE[50]` |
| `--dsw-alias-state-success-primary` | `#157f3c` | `#4ed17e` |
| `--dsw-alias-state-success-secondary` | `#2f9e5a` | `#4ed17e` |
| `--dsw-alias-state-success-tertiary` | `#e6f7ea` | `#26332a` |
| `--dsw-alias-state-warn-label` | `#8a5a09` | `#f0b95c` |
| `--dsw-alias-state-warn-primary` | `#a95c05` | `#f0a92e` |
| `--dsw-alias-state-warn-secondary` | `#c8820f` | `#f7ad31` |
| `--dsw-alias-state-warn-tertiary` | `#fef5e7` | `#33291c` |
| `--dsw-alias-switch-thumb` | `PAPER[0]` | `STONE[60]` |
| `--dsw-alias-toast-action` | `LIME` | `LIME` |
| `--dsw-alias-toast-bg` | `#26211e` | `#2f2b28` |
| `--dsw-alias-toast-label` | `PAPER[0]` | `PAPER[0]` |
| `--dsw-alias-tooltip-bg` | `#26211e` | `#2f2b28` |
| `--dsw-alias-tooltip-key-bg` | `#4d4a47` | `#545150` |
| `--dsw-alias-tooltip-label` | `PAPER[0]` | `PAPER[0]` |
| `--dsw-alias-trajectory-accent` | `BLUE.light` | `BLUE.dark` |
| `--dsw-alias-turn-trigger-bg` | `#ecebe3` | `rgba(194, 249, 112, 0.14)` |
| `--dsw-alias-turn-trigger-bg-hover` | `rgba(194, 249, 112, 0.35)` | `rgba(194, 249, 112, 0.22)` |
| `--dsw-menu-surface-fill` | `rgba(244, 244, 240, 0.7)` | `rgba(38, 33, 30, 0.64)` |
| `--dsw-specific-bubble` | `#eaeae3` | `#2a2724` |
| `--dsw-specific-bubble-highlight` | `PAPER[20]` | `#332f2a` |
| `--dsw-specific-file-upload-track` | `rgba(0, 0, 0, 0.08)` | `rgba(0, 0, 0, 0.08)` |
| `--dsw-specific-guide-hero` | `PAPER[20]` | `STONE[30]` |
| `--dsw-specific-input-major` | `PAPER[0]` | `#26211e` |
| `--dsw-specific-login-input` | `PAPER[0]` | `#141210` |
| `--dsw-specific-menu` | `rgba(244, 244, 240, 0.96)` | `rgba(38, 33, 30, 0.96)` |
| `--dsw-specific-selector` | `PAPER[10]` | `#2a2623` |
| `--dsw-specific-sidebar-fill` | `PAPER[0]` | `STONE[0]` |
| `--dsw-specific-sidebar-glass-collapsed-fill` | `rgba(255, 255, 255, 0.55)` | `rgba(255, 255, 255, 0.15)` |
| `--dsw-specific-sidebar-glass-collapsed-hover` | `rgba(255, 255, 255, 0.3)` | `rgba(255, 255, 255, 0.2)` |
| `--dsw-specific-sidebar-glass-fill` | `rgba(255, 255, 255, 0.55)` | `rgba(255, 255, 255, 0.15)` |
| `--dsw-specific-sidebar-glass-hover` | `rgba(255, 255, 255, 0.3)` | `rgba(255, 255, 255, 0.2)` |
| `--dsw-specific-sidebar-nav-item-active` | `PAPER[20]` | `#26211e` |
| `--dsw-specific-sidebar-nav-item-active-accent` | `rgba(194, 249, 112, 0.5)` | `rgba(194, 249, 112, 0.18)` |
| `--dsw-specific-sidebar-right-flash` | `BLUE.light` | `PAPER[0]` |
| `--dsw-specific-sidebar-tint` | `rgba(244, 244, 240, 0.6)` | `rgba(28, 25, 23, 0.6)` |
| `--dsw-specific-sidebar-wash-bottom` | `rgba(194, 249, 112, 0.06)` | `rgba(194, 249, 112, 0.04)` |
| `--dsw-specific-sidebar-wash-bottom-clear` | `rgba(194, 249, 112, 0)` | `rgba(194, 249, 112, 0)` |
| `--dsw-specific-sidebar-wash-top` | `rgba(194, 249, 112, 0.08)` | `rgba(194, 249, 112, 0.05)` |
| `--dsw-specific-sidebar-wash-top-clear` | `rgba(194, 249, 112, 0)` | `rgba(194, 249, 112, 0)` |
| `--dsw-specific-tip` | `PAPER[10]` | `#2a2623` |
| `--dsw-static-neutral-00` | `#fafaf9` | `#fafaf9` |
| `--dsw-static-neutral-100` | `PAPER[0]` | `PAPER[0]` |
| `--dsw-static-neutral-1000` | `#141210` | `#141210` |
| `--dsw-static-neutral-150` | `PAPER[5]` | `PAPER[5]` |
| `--dsw-static-neutral-200` | `PAPER[20]` | `PAPER[20]` |
| `--dsw-static-neutral-250` | `PAPER[25]` | `PAPER[25]` |
| `--dsw-static-neutral-300` | `PAPER[30]` | `PAPER[30]` |
| `--dsw-static-neutral-400` | `PAPER[40]` | `PAPER[40]` |
| `--dsw-static-neutral-50` | `#fafaf9` | `#fafaf9` |
| `--dsw-static-neutral-500` | `PAPER[50]` | `PAPER[50]` |
| `--dsw-static-neutral-550` | `STONE[50]` | `STONE[50]` |
| `--dsw-static-neutral-600` | `STONE[40]` | `STONE[40]` |
| `--dsw-static-neutral-700` | `PAPER[70]` | `PAPER[70]` |
| `--dsw-static-neutral-800` | `STONE[25]` | `STONE[25]` |
| `--dsw-static-neutral-850` | `STONE[10]` | `STONE[10]` |
| `--dsw-static-neutral-900` | `#141210` | `#141210` |
| `--dsw-static-neutral-bluish-00` | `#fafaf9` | `#fafaf9` |
| `--dsw-static-neutral-bluish-100` | `PAPER[5]` | `PAPER[5]` |
| `--dsw-static-neutral-bluish-1000` | `#141210` | `#141210` |
| `--dsw-static-neutral-bluish-150` | `PAPER[10]` | `PAPER[10]` |
| `--dsw-static-neutral-bluish-200` | `PAPER[20]` | `PAPER[20]` |
| `--dsw-static-neutral-bluish-300` | `PAPER[30]` | `PAPER[30]` |
| `--dsw-static-neutral-bluish-310` | `PAPER[30]` | `PAPER[30]` |
| `--dsw-static-neutral-bluish-400` | `PAPER[40]` | `PAPER[40]` |
| `--dsw-static-neutral-bluish-50` | `#fafaf9` | `#fafaf9` |
| `--dsw-static-neutral-bluish-500` | `STONE[60]` | `STONE[60]` |
| `--dsw-static-neutral-bluish-55` | `PAPER[0]` | `PAPER[0]` |
| `--dsw-static-neutral-bluish-60` | `#fafaf9` | `#fafaf9` |
| `--dsw-static-neutral-bluish-600` | `PAPER[50]` | `PAPER[50]` |
| `--dsw-static-neutral-bluish-700` | `STONE[50]` | `STONE[50]` |
| `--dsw-static-neutral-bluish-75` | `PAPER[0]` | `PAPER[0]` |
| `--dsw-static-neutral-bluish-750` | `STONE[35]` | `STONE[35]` |
| `--dsw-static-neutral-bluish-800` | `STONE[30]` | `STONE[30]` |
| `--dsw-static-neutral-bluish-850` | `STONE[25]` | `STONE[25]` |
| `--dsw-static-neutral-bluish-875` | `STONE[10]` | `STONE[10]` |
| `--dsw-static-neutral-bluish-90` | `PAPER[5]` | `PAPER[5]` |
| `--dsw-static-neutral-bluish-900` | `STONE[0]` | `STONE[0]` |
| `--dsw-static-neutral-bluish-950` | `#141210` | `#141210` |
| `--shiki-background` | `#ecebe3` | `#141210` |
| `--shiki-foreground` | `#1a1a1a` | `STONE[100]` |
| `--shiki-token-comment` | `PAPER[60]` | `STONE[60]` |
| `--shiki-token-constant` | `ORANGE.light` | `ORANGE.dark` |
| `--shiki-token-function` | `BLUE.light` | `STONE[70]` |
| `--shiki-token-keyword` | `BLUE.light` | `LIME` |
| `--shiki-token-link` | `BLUE.light` | `BLUE.dark` |
| `--shiki-token-parameter` | `BLUE.light` | `LIME_HOVER.dark` |
| `--shiki-token-punctuation` | `PAPER[60]` | `STONE[50]` |
| `--shiki-token-string` | `ORANGE.light` | `BLUE.dark` |
| `--shiki-token-string-expression` | `ORANGE.light` | `BLUE.dark` |
