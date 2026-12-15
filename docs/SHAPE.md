> Paths such as `tools/…` and `refs/…` below refer to the development repository this bundle was built in (they hold the measuring harness and copies of the installed DSH stylesheets). This repository ships the theme itself.

# Shape layer (stage 3)

Color lives in `client.tokens.js`. Everything that is not color (corners, frames,
shadows, focus) lives in `client.shape.js` and is injected as a single `<style>`
inside `ctx.effect`.

## Why CSS, not tokens

`ctx.theme.overrideTokens` accepts only color pairs. Geometry in DSH is smeared out: five
radius tokens and **196 literal radii** in the component sheets
(`tools/shape-inventory.cjs`, report `refs/analysis/shape-inventory.txt`). A token override
leaves every `999px` pill and `50%` circle as is, so the corner rule has to reach the
elements.

## Values

| What | Light (paper) | Dark (stone) |
|---|---|---|
| `--dsw-radius-xs…panel` | `0` | `0` |
| `border-radius` (all elements) | `0 !important` | `0 !important` |
| `--dsw-corner-shape` | `round` (no superellipse) | `round` |
| hard shadow (`--dsh-hard-shadow`) | `#000000` | `rgba(194,249,112,0.22)` |
| `--dsw-shadow-lv1` | `2px 2px 0` | `2px 2px 0` |
| `--dsw-shadow-lv1-blur` | `3px 3px 0` | `3px 3px 0` |
| `--dsw-shadow-lv2` | `3px 3px 0` | `3px 3px 0` |
| `--dsw-shadow-lv3` | `6px 6px 0` | `6px 6px 0` |
| `--dsw-elevation-stroke` | `0 0 0 2px` (was `0.5px`) | same |
| `--dsw-elevation-panel` | stroke + `4px 4px 0` | same |
| `--dsw-elevation-prominent` | stroke + `6px 6px 0` | same |
| `--dsw-elevation-soft` | stroke + `3px 3px 0` | same |
| `--dsw-focus-ring-width` | `3px` (was `2px`) | same |
| `:focus-visible` | `outline-style: solid; outline-offset: 2px` | same |
| sidebar/center divider | `inset -2px 0 0` (was a `0.5px` border) | same |

Not a single blur: every shadow is checked as "third length = 0" in the harness.

## Chunk registration — the point where the whole bundle fails

`require.async('./client.shape.js')` looks the file up under the identifier
`id + '/' + chunk`, with the registration `id` used verbatim. (0.2.x additionally ran
`stripClientSuffix`, which removed a trailing `/client`; 0.3.0 dropped that step, which is
why this section used to show `id: 'dsh-theme-brutal-garden/client'`.) Both chunks of one
package register under the package id, exactly like the built-in packages:

```js
window.__ModuleLoader__.load({
  id: 'dsh-theme-brutal-garden',
  chunk: 'client.shape.js',
  factory() { … },
})
```

Any other `id` (for example `…/client` or `…/client.shape`) yields the wrong chunk id —
`…/client/client.shape.js` or `…/client.shape/client.shape.js`: the file is fetched, the
factory is not registered,
`importChunk` throws "loaded without registering", `apply` fails — and **the palette**
fails with it, because both layers wait on one `Promise.all`. The symptom in the window is
the stock theme with no trace of the plugin, with no error on screen. Caught offline:
`node tools/module-harness.cjs`.

## Markdown selectors and the cascade

Component class names moved in 0.3.0 from `_markdown_13jw0_5` to `GRA1Wq_markdown`
(`<hash>_<name>`), so the component sheet keys on `[class*="_markdown"]` — the part both
schemes share. Component sheets are also injected at mount time, after the theme's own
`<style>`, so equal specificity started losing to stock: quotes, HR, inline code and link
underlines fell back to hairlines. Every markdown selector (and `.md-code-block`) carries a
`body` prefix, which wins on specificity instead of relying on injection order. Checked in
the live DOM for both class spellings and asserted in `tools/module-harness.cjs`.

## Dotted canvas and the 0.3.0 cascade

The paper grid (24px `radial-gradient`, 1px dot, `background-attachment: fixed`) is
painted on the elements that actually cover the frame: the conversation root and the
sidebar root. DSH 0.3.0 broke both hooks in different ways.

- `data-shortcut-modal="sidebar"` is now set only while the sidebar is a drawer. The
  expanded root is the direct `<hash>_root` child of the stable slot outlet:
  `body [data-slot="sidebar"] > [class*="_root"]`. The attribute selector stays for
  the drawer case.
- Component sheets are injected on mount, after the shape sheet. The stock
  `.root { background: … }` shorthand then reset `background-image` to `none` at
  equal specificity. Every dot selector now has a `body` prefix; the dark-colour
  overrides carry `body[data-ds-dark-theme]`. The frame rule remains only a
  fallback for the gaps between the opaque roots.

Checked in the live window: dots run on one fixed grid on both the expanded sidebar
and the conversation (22px pitch in the normalized screenshot). The drawer case
keeps the existing attribute selector. `tools/module-harness.cjs` guards the
selector shape.

## Three decisions worth remembering

**`!important` on `*`.** This is the only way to reach literals declared with high
specificity in the component sheets. It was verified that none of the 233 installed sheets
uses `!important` on `border-radius`, so the rule wins everywhere. The flip side: a global
zeroing also squares off "real" circles — avatars, dots, the spinner. This matches the
source (`--pill-radius: 0`, `--toggle-thumb-radius: 0`, `--scrollbar-radius: 0`), but it
has to be checked by eye.

**The shadow is colored through a variable.** `--dsh-hard-shadow` is declared on `body`
and overridden on `body[data-ds-dark-theme]`; the shadow scale references it. CSS
substitutes `var()` where the value is **used**, not where it is declared, so one
declaration works in both schemes.

**Elevation is a triple on `body, body *`.** The stock sheets declare it on `body, body *`
so components can rebind `--dsw-elevation-stroke-color` to their own surface. The override
repeats the same selector (later in the cascade, equal specificity) and keeps that
rebinding — otherwise menus and inputs would lose their own border colors.

**The divider is a shadow, not a border.** The stock line is `border-right: .5px`, but the
build with the window title bar kills it entirely:
`[data-windows-titlebar] .sidebarCol { border-right: none }`, specificity 0,2,0. An
override of `border-right-width` (0,1,0) would lose and would additionally depend on sheet
injection order. `box-shadow: inset -2px 0 0` paints always and competes with nothing. The
class here is `mP3x-q_sidebarCol`: the prefix hash changes between builds, the
`_sidebarCol` tail does not, hence the selector `[class*="_sidebarCol"]`. The early version
with `[class*="_sidebarCol_"]` never matched (the hash has no underscore after the name).

## Control frames: two different mechanisms

The elevation tokens describe surfaces, but a control's own outline is a literal in the
component sheets, and it occurs in two forms:

1. **A real border** — `border: .5px solid` on secondary buttons, `1px` on fields. Fixed with
   width: `border-width: 2px` for `button`, `[role=button]`, `input`, `select`,
   `textarea` and classes whose name contains `Button`/`button`
   (`jrmgQW_secondaryButton` — the hash prefix changes, the suffix does not). Elements with
   `border-style: none` paint nothing, and `border-box` keeps the outer size — verified on
   the 36×20 switch.
2. **A ring drawn with an inset shadow** — outline buttons have no border at all:
   `._outline_1ulci_56 { border: .5px solid transparent; box-shadow: inset 0 0 0
   var(--dsh-hairline-width, .5px) var(--dsh-button-outline-color, …) }`.
   The width comes from the DPR-aware hairline (≈1 device px at any scale), so
   `border-width` does not touch them — that is exactly how "Delete" stayed at
   1 px. Here the ring itself is redrawn:
   `[class*="_outline_"] { box-shadow: inset 0 0 0 2px var(--dsh-button-outline-color, …) }`,
   keeping the color variable so red buttons stay red. The `_outline_` name was checked
   across the whole bundle: there are no other consumers.

Live-window measurement: on "Open settings file" the ring was
1 device px, now it is 2.

## Verification

```powershell
node tools/module-harness.cjs      # loader semantics: chunk ids, apply, CSS
node tools/shape-preview.cjs       # 30 checks × 2 schemes + screenshots
node tools/shape-inventory.cjs     # geometry inventory over the installed sheets
```

`module-harness.cjs` runs `client.js` through a copy of two rules of the installed loader
(`stripClientSuffix` + `chunk` → id, and `require.async` for relative chunks), calls
`apply` with a fake `ctx`, checks the shape of every token pair `{ light, dark }`, the
presence of key declarations in the CSS, the absence of blur and `<style>` cleanup on
dispose. This is the only way to learn about broken registration before an app restart.

The harness renders a page on the **installed** DSH sheets + the app bundle, measures
`getComputedStyle` and prints PASS/FAIL. The "real components" section uses actual hashed
classes from the bundle (`_switch_`, `_pill_`, `_tag_`, `_spinner_`, `mP3x-q_sidebarCol`),
plus a check that the switch did not lose its 36×20 box when the radius was zeroed.

## Development loop limitation

Client bundle code is picked up **only when the app restarts**. The bundle revision
(`artifactRevision` by mtime/ctime/size) is recomputed in `reconcilePackage` on a
client-module `flush`, not on the fact of a file edit; while the revision is the same, the
renderer keeps the previous module. `plugin_manager set_bundle` (disable/enable) restarts
effects but does not re-read code. The "Reload page" menu
(`role: reload`) is absent from the release build — it is built only in development. Hence
the order: edits → harness → app restart → live-window screenshot.
