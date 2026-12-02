# Desktop chrome, icons and the light scheme (stage 5)

## Who paints the window frame

In `app.asar/lib/main.js`, `createWindow()`:

```js
backgroundColor: chromeFallbackFill(),
titleBarStyle: "hidden",
titleBarOverlay: { height: 40, color: chromeFallbackFill(),
                   symbolColor: nativeTheme.shouldUseDarkColors ? "#f9fafb" : "#0f1115" }
```

`chromeFallbackFill()` is `#1b1b1c` in the dark scheme and `#f9fafb` in the light one.
After that the page sends the colors itself over IPC (`dsh-desktop:windows-appearance`), and
the handler calls `mainWindow.setTitleBarOverlay({ color, symbolColor })`.

**Measured in the live window.** The window button area (x 1800–1935, y 14–60):

| Scheme | background | symbols | conclusion |
|---|---|---|---|
| dark | `#1c1917` (our canvas) | `#d6d3d1` (`label-primary`) | the page already reports our tokens |
| light | `#f4f4f0` (our paper) | `#1a1a1a` (`label-primary`) | same |

So the fill and the glyphs of the window buttons **need no separate work**: they come from
`--dsw-specific-sidebar-fill` and `--dsw-alias-label-primary`, which our map sets.

## Window edge: ~10 px, not ours

A stripe of exactly 10 device px runs around the window perimeter:

- dark scheme — `#202020`,
- light — `#f3f3f3`.

These are not our tokens (`#202020` never appears in the installed sheets), and this is not
`chromeFallbackFill()` (`#1b1b1c` / `#f9fafb`). It is the DWM frame around a window with a
custom title bar: `PrintWindow` captures it together with the client area. It is painted by
the OS, changes with the system scheme, and is not reachable from CSS or through
`titleBarOverlay`; the only lever is `BrowserWindow.backgroundColor` in `main.js`, that is,
outside the plugin.

**Decision:** we leave it alone and record it as a known limitation. The stripe is always in
the OS scheme, so it does not read as a foreign color; at the same time it eats ~2.6% of the
frame area.

## Scrollbar: overlay, visible only while scrolling

Chromium draws the transcript scrollbar as an overlay: in a "quiet" frame it is not there at
all. Because of that the first version of the gate "found" the window edge (`#202020`, ~9 px)
and reported it as the thumb — the check passed for the wrong reason. Now the search
excludes the column with the frame color and prints `SKIP` if there is no bar.

Measured on a frame captured right after scrolling:

| Scheme | width | edge | color |
|---|---|---|---|
| light | 8 device px (`x=1917`) | first row 8 px = middle 8 px — square | `#dedbd2` (`scrollbar-bg-l1`, paper) |
| dark | 8 device px | same | `#3a3532` (`STONE[30]`, stone) |

8 px = 12 px bar width minus the transparent 2 px border on each side.

## Light scheme: a run in the live window

Switching is done by editing `preference` on the `ui-theme` record in
`~/.dsh/profiles/desktop/cordis.patch.yml`. **The setting applies on the fly, without a
restart** (the record config is reloaded), so the scheme can be checked right in the running
window and reverted the same way.

The run:

1. `preference: light` → canvas `#f4f4f0` — **83.6%** of the frame, rail seam 2 px
   `#868684` (this is `border-l3` = black 45% on paper), composer frame 2 px, the seam is
   continuous across 135/135 rows.
2. `preference: dark` → `#1c1917` — **79.5%**, the same seams and frames.
3. `preference: system` → `#1c1917` — 79.5%, matches the previous frame pixel for pixel, so
   there is no token "sticking".

In the light scheme the text is `#1a1a1a` (ink), inline code has a `#ebebe4` background and
a `border-l3` frame, the send button in the composer is black with a paper glyph (in the
source lime is the dark-scheme accent; in the light scheme the accent is ink/blue).

Audit of "foreign" colors against the theme palette: **1.06%** of the frame in 1347 shades,
the largest clusters 0.07–0.08%, all with a bbox across the whole frame: these are subpixel
text antialiasing (characteristic fringe colors `#1a408f`, `#671a3c`, `#3d1a66`) plus the
brand `#4176e6` of the file icon in the diff card. No stock blue surfaces.

## Icons

File types take their color from `--dsh-file-type-*`, and those take it from static ramps
(`--dsw-static-neutral-bluish-300` for "other", `--dsw-static-deepseek-500` and its neighbors
for code). Neutral steps are remapped onto the warm ramp (38/38), so gray icons stop being
cold. Chromatic ones are left as they are: they distinguish file types, and recoloring them
lime would cost that distinguishability.
