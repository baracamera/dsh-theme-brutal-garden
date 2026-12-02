# Installing on a clean profile

A DSH profile is the directory `%USERPROFILE%\.dsh\profiles\<name>`: its own
`node_modules`, its own `cordis.patch.yml`, its own set of bundles and its own window/GUI.
Installing into a new profile is the only way to check the bundle the way a person who
installed the theme for the first time will see it.

## 1. Create a profile from the template

```powershell
dsh theme-test --from-default-profile web --dump-config
```

`--from-default-profile web` copies a fresh `web` template (without your settings),
`--dump-config` prints the tree and exits — the server does not start. In
`~\.dsh\profiles\theme-test` you get `package.json`, `cordis.patch.yml`, `cordis.yml`,
`pnpm-workspace.yaml`; `node_modules` is installed on the first run.

## 2. Install the theme with one command

```powershell
dsh plugin --profile theme-test add "C:\Users\RB\Work\brutal-garden-DSH\theme"
```

The command does **two** things, and the second is not obvious: it adds the dependency
`"@local/dsh-theme-brutal-garden": "link:C:/…/theme"` **and** writes the package into
`dsh.profile.bundles`. Without the record in `bundles` the package sits in `node_modules`,
but its `cordis.patch.yml` is not applied — the theme simply does not load.

## 3. Bring it up and look

```powershell
dsh theme-test            # starts the GUI and prints the URL with a token
dsh theme-test --no-open  # same, but without opening the system browser
```

A URL like `http://127.0.0.1:3080/?token=…` — it must be opened with the token, otherwise
the host replies `dsh web authentication required`.

## 4. Check that it applied

In the page console (or through `dsh_browser_execute`):

```js
const b = getComputedStyle(document.body);
({
  layers: [...document.querySelectorAll('style[data-dsh-plugin]')].map(s => s.dataset.dshLayer),
  bgBase: b.getPropertyValue('--dsw-alias-bg-base').trim(),
  radius: b.getPropertyValue('--dsw-radius-md').trim(),
  shiki:  b.getPropertyValue('--shiki-token-keyword').trim(),
  neutral:b.getPropertyValue('--dsw-static-neutral-bluish-800').trim(),
})
```

Expected on this bundle:

| Key | Value | What it proves |
|---|---|---|
| `layers` | `["shape","components"]` | both client chunks arrived |
| `bgBase` | `#1c1917` | the palette is applied (the stock one is different) |
| `radius` | `0px` | the shape layer is live |
| `shiki` | `#c2f970` | syntax highlighting is recolored |
| `neutral` | `#3a3532` | the cold ramp is remapped onto the warm one (stock — `#353638`) |

By eye: dark stone, sharp corners, lime accent buttons, a thick rule on the quote. If
everything listed is visible, the install is clean.

## 5. Clean up after yourself

```powershell
Remove-Item -Recurse -Force "$env:USERPROFILE\.dsh\profiles\theme-test"
```

The profile is self-contained: deleting the directory touches neither `desktop` nor the
bundle itself in `C:\Users\RB\Work\brutal-garden-DSH\theme`.

## If something did not apply

- **No `layers`** — the package did not get into `dsh.profile.bundles` (did step 2 edit
  `package.json` by hand?) or the profile was not restarted after installation.
- **Only `shape` is there** — `client.components.js` failed: the console will show
  `brutal-garden: a package chunk … did not load`, and then the palette is missing too
  (the layers load through one `Promise.all`).
- **Empty tokens** — the page is not our bundle: check the `?token=` in the URL.
