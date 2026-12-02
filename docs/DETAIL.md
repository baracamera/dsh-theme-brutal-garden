# Brutal Garden for DeepSeek Harness

Neo-brutalist theme: warm stone instead of cold gray, a lime accent, not a single
rounded corner, hard offset shadows instead of blurred ones, 2–3 px frames. A port
of the visual logic of [obsidian-brutalgarden](https://github.com/rustam-aka-rust/obsidian-brutalgarden)
(MIT) onto the DSH client layer.

![Brutal Garden: dark scheme](screenshots/app-dark.png)

## What it does

- **Palette.** Warm stone `#1c1917` instead of a cold neutral background, lime accent
  `#c2f970`, paper `#f4f4f0` in the light scheme. All 157 color tokens that define the
  installed DSH styles are covered, plus 195 pairs of `{light, dark}` in total.
- **Warm neutrals.** Components take gray surfaces not from the semantic layer but from
  static ramps, and those are cold ("bluish" right in the name). 38 neutral steps are
  remapped onto equal-lightness steps of the warm ramp: the hierarchy is preserved,
  the hue changes.
- **Shape.** Radii are driven to zero (including the `999px`/`50%` literals in the
  component sheets), elevation is a 2 px frame plus a hard offset with no blur, a 3 px
  focus ring with an offset, a 2 px sidebar seam.
- **Components.** A quote with a 6 px rule, a table in a 3 px frame with a lime header,
  underlined links, a code-block frame with a shadow, a square 12 px scrollbar, text
  selection per scheme.
- **Light and dark schemes** are both supported; the DSH theme switcher works as usual,
  the switch applies on the fly and nothing "sticks".

## How to enable / disable

Installed as a normal plugin bundle: **Plugins → Add plugin** (local
directory `theme`) or `plugin_manager install_bundle` with an absolute path to `theme`,
then `set_bundle enabled: true` and an app restart.

Disabling and removing restore the original DSH look: the theme removes its `<style>` and
tokens on `dispose`, and no files are left in the profile.

## Limitations

- Obsidian callout blocks are not ported: DSH markup has none.
- Fonts are not bundled: iA Writer is installed locally in the DSH settings, the theme does
  not override the user's font choice.
- File-type icons keep their chromatic colors (blue/amber/green) — otherwise file types
  become indistinguishable; their neutral steps are warm.
- The ~10 px window edge around the perimeter is the DWM frame around a window with a custom
  title bar; it is not reachable from CSS, but it always matches the OS scheme.
- Syntax highlighting is recolored through the shiki css-variables theme (`--shiki-*`).

## Checks

The theme is not "by eye": six gates in the development repository check token coverage, contrast, chunk
loader semantics, geometry, components and live-window pixels. Details and commands are in
the bundle's `README.md`.

## Attribution

The palette, proportions and visual logic come from the **BrutalGarden** theme
([obsidian-brutalgarden](https://github.com/rustam-aka-rust/obsidian-brutalgarden),
author [rustam-aka-rust](https://github.com/rustam-aka-rust)), MIT licensed.
The code of this port is MIT (`LICENSE`), the upstream license with its copyright notice is
`LICENSE-BrutalGarden`, the scope of derivation is described in `NOTICE`.
