# Brutal Garden for DeepSeek Harness

**A neo-brutalist theme for [DeepSeek Harness](https://github.com/deepseek-ai): warm stone instead of cold gray, a lime accent, no rounded corners, hard offset shadows instead of blurred ones, 2–3 px frames.**

A port of the visual language of [obsidian-brutalgarden](https://github.com/rustam-aka-rust/obsidian-brutalgarden)
onto the DSH client layer: the palette, the geometry rules and the component
treatments are taken from that theme (MIT), everything Harness-specific is new.

> **Credits.** The visual language — palette, geometry rules, component treatments — comes
> from **[BrutalGarden](https://github.com/rustam-aka-rust/obsidian-brutalgarden)** by
> [rustam-aka-rust](https://github.com/rustam-aka-rust), an Obsidian theme under the MIT
> license. This repository carries none of that codebase: it is a re-implementation of the
> same ideas for a different application. The upstream license ships verbatim as
> [`LICENSE-BrutalGarden`](LICENSE-BrutalGarden); what exactly was taken is listed in
> [`NOTICE`](NOTICE).

`MIT` ・ DSH `0.4.0-rc.2` tested (0.3.0+ supported) ・ Windows 11 verified ・ light + dark

![Brutal Garden on DeepSeek Harness, dark scheme](screenshots/app-dark.png)

## What it changes

| Layer | What it does |
|---|---|
| **Palette** (`client.tokens.js`) | 213 `{ light, dark }` pairs: all 164 DSH semantic colour tokens (including the 0.4.0 appearance-selection, presentation-stage and onboarding tokens), 11 syntax-highlighting tokens, 38 neutral steps of the static ramps. Warm stone `#1c1917`, paper `#f4f4f0`, lime `#c2f970` |
| **Shape** (`client.shape.js`) | Radii → `0` (including the literal `999px` / `50%` in component sheets), elevation = 2 px frame + hard offset with no blur, 3 px focus ring with a 2 px offset, 2 px sidebar seam |
| **Components** (`client.components.js`) | What colour tokens cannot express: 6 px quote rule, boxed tables with a lime header, underlined links, framed code blocks with a hard shadow, square 12 px scrollbar, `::selection` |

Both colour schemes are supported and switch live. Fonts are not bundled — the theme
leaves your font choice in the DSH settings alone.

## Installation

The theme is a normal DSH plugin bundle, published to npm as
[`dsh-theme-brutal-garden`](https://www.npmjs.com/package/dsh-theme-brutal-garden). Pick whichever
route suits you.

**1. CLI, from npm** (fastest, and what the market uses):

```powershell
dsh plugin --profile <profile> add dsh-theme-brutal-garden
dsh <profile>
```

**2. Plugin manager UI.** Plugins → Add plugin, point it at this folder, then restart the app.

**3. Agent tooling.** From a DSH session:

```
plugin_manager install_bundle   target: dsh-theme-brutal-garden
plugin_manager set_bundle       target: dsh-theme-brutal-garden, enabled: true
```

Installing from a path instead of npm works too (`dsh plugin --profile <profile> add "<path>"`).
Any of these also registers the bundle in the profile's `dsh.profile.bundles` — without that record
the package sits in `node_modules` and never loads.

Either way, **restart the app**: the client bundle is picked up only on a new load.
To check the install, the chat palette becomes warm espresso `#211912`, the send button turns
lime, corners are square, and the composer gets a 2 px frame.

To remove it: disable (`set_bundle enabled: false`) or uninstall (`remove_bundle`). Both
restore the stock look — the theme leaves nothing behind, neither in the tokens nor in
`<head>`.

## Screenshots

| Dark | Light |
|---|---|
| ![Dark scheme](screenshots/app-dark.png) | ![Light scheme](screenshots/app-light.png) |

The component layer, rendered on the real DSH stylesheets:

![Components, dark](screenshots/components-dark.png)

> Screenshots were taken by the author with a Russian UI. The theme ships no strings and
> does not touch text content — only the palette, geometry and component frames.

## What was verified

The theme was built against a measuring harness rather than by eye. The tooling lives in
the development repository, not in this bundle; what it established:

- **Colour coverage** — 175/175 tokens that the installed DSH stylesheets define (164
  semantic + 11 syntax), every one a `{light, dark}` pair; contrast ≥ 3:1 for text on every
  surface, ≥ 2:1 for the two deliberately faint label steps, and ≥ 3.3:1 for every syntax
  token against the code background.
- **Loader semantics** — the three chunks resolve under the id the loader expects, `apply`
  mounts both stylesheets, and `dispose` removes them.
- **Geometry** — 30 checks × 2 schemes against the bundle's own CSS: literal `999px`/`50%`
  radii flatten, elevation is a 2 px stroke plus a hard offset with zero blur, a 36×20
  switch keeps its box, outline buttons get a 2 px ring instead of the stock hairline.
- **Components** — 48 checks × 2 schemes via `getComputedStyle` and the parsed CSSOM,
  including that the scrollbar rule wins the cascade and that `::selection` comes from the
  scheme that actually applies.
- **Live window** — pixels of the running desktop app: canvas share, the 2 px sidebar seam,
  2 px frames, and the 8 px painted scrollbar thumb.
- **Resilience** — `npm run smoke` loads the real client bundle in a stub DOM and checks
  normal application, disposal, a missing `theme` service, a throwing `overrideTokens`
  and a missing chunk; with the installed DSH files readable it also checks the running
  DSH version, future-version acceptance and CSS-token coverage.

## Staying compatible across DSH updates

`engines.dsh` is an open-ended lower bound (`>=0.3.0-rc.1`), so a new DSH release is not
refused at the version gate before the theme is loaded. The client half degrades instead
of failing as a whole: the `theme` service is resolved at apply time through
`ctx.get('theme')`, never through a required `inject`. A missing or changed
`overrideTokens` skips only the palette layer; the shape and component stylesheets still
mount. Each chunk loads independently for the same reason.

After a DSH update, run the smoke test from the repository checkout:

```powershell
npm run smoke
```

For the live-DSH checks on Windows Desktop (the installed `app.asar` is readable only by
the app's Electron runtime):

```powershell
$env:ELECTRON_RUN_AS_NODE = '1'
& "$env:DSH_NODE_EXECUTABLE" scripts/smoke.mjs
```

## Known limitations

- **The ~10 px window edge** around the perimeter (`#202020` dark, `#f3f3f3` light) is the
  DWM frame around a window with a custom title bar. It is outside CSS and outside
  `titleBarOverlay`; the only lever is `BrowserWindow.backgroundColor` in the app shell.
  It always follows the OS scheme, so it never reads as a foreign colour.
- **Obsidian callout blocks** are not ported: DSH markup has none.
- **Fonts** are not bundled: overriding `--dsw-font-family` would break the font choice in
  the DSH settings. The original theme does the same.
- **Chromatic static ramps** (blue / amber / green / red / violet / deepseek) are left
  alone — they carry meaning: states, diffs, syntax, file types. The neutral ramps
  are remapped, because their whole purpose is to be neutral.
- **Editing client files needs an app restart**, and editing a single chunk additionally
  needs a revision bump: the module URL is derived from `client.js`. See
  [`docs/SHAPE.md`](docs/SHAPE.md).

## Documentation

| Document | Contents |
|---|---|
| [`docs/DETAIL.md`](docs/DETAIL.md) | what the theme does, how to enable it, limitations |
| [`docs/TOKENS.md`](docs/TOKENS.md) | the full token map, generated from the source |
| [`docs/SHAPE.md`](docs/SHAPE.md) | radii, shadows, frames, focus ring — and why each decision was made |
| [`docs/COMPONENTS.md`](docs/COMPONENTS.md) | markdown and component treatments, selector strategy, syntax palette |
| [`docs/CHROME.md`](docs/CHROME.md) | window chrome, the OS frame, the scrollbar, the light scheme |
| [`docs/INSTALL-TEST.md`](docs/INSTALL-TEST.md) | how to verify an install on a clean profile |

## Attribution and license

The code of this bundle is MIT — see [`LICENSE`](LICENSE).

The palette, proportions and visual logic are ported from the **BrutalGarden** theme
(`obsidian-brutalgarden`) by [rustam-aka-rust](https://github.com/rustam-aka-rust),
distributed under MIT. Its license, including the copyright notice
(“Copyright (c) 2026 Rustam Agamaliev”), is reproduced verbatim in
[`LICENSE-BrutalGarden`](LICENSE-BrutalGarden); what exactly was taken and what is original
to this port is described in [`NOTICE`](NOTICE).

Not affiliated with or endorsed by DeepSeek.

## Built with

The port, its measuring harness and this repository were produced in a DeepSeek Harness
session: the agent wrote the layers, ran the gates and the live-window measurements, the
maintainer made the design decisions and reviewed every result. Roles are listed in
[`CONTRIBUTORS.md`](CONTRIBUTORS.md).

[![](https://img.shields.io/badge/powered_by-dsh-4D6BFE?style=flat-square&logo=deepseek&logoColor=white)](https://github.com/deepseek-ai/deepseek-harness)
