#!/usr/bin/env node
// Smoke test for the Brutal Garden theme bundle.
//
// Run after a DSH update:
//   npm run smoke
// On Windows Desktop, the installed DSH lives inside app.asar and is readable
// only by the app's Electron runtime. For the live-DSH part run the script with
// that runtime:
//   $env:ELECTRON_RUN_AS_NODE = '1'
//   & "$env:DSH_NODE_EXECUTABLE" scripts/smoke.mjs
//
// The script has no dependencies. It loads the real client bundle with a stub
// DOM and checks the normal path, graceful degradation (missing theme service,
// throwing overrideTokens, missing chunk), disposal, and - when the installed
// DSH files are readable - version-range and CSS-token compatibility.

import { readFile, readdir, stat } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const manifest = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'))

let passed = 0
let failed = 0

function ok(name) {
  passed += 1
  console.log('ok   ' + name)
}

function fail(name, detail) {
  failed += 1
  console.log('FAIL ' + name + (detail ? ' — ' + detail : ''))
}

function check(name, condition, detail) {
  if (condition) ok(name)
  else fail(name, detail)
}

function info(name, detail) {
  console.log('info ' + name + (detail ? ' — ' + detail : ''))
}

// --- stub client runtime -------------------------------------------------
// client.js and its chunks register through window.__ModuleLoader__.load().
const registrations = new Map()
globalThis.window = {
  __ModuleLoader__: {
    load(definition) {
      registrations.set(definition.chunk ?? '__main__', definition)
    },
  },
}

const warnings = []
const originalWarn = console.warn
console.warn = (...args) => {
  warnings.push(args.map((value) => (value instanceof Error ? value.message : String(value))).join(' '))
}

let loadSeq = 0
function makeRequire({ failChunks = [] } = {}) {
  return {
    async async(spec) {
      if (failChunks.includes(spec)) throw new Error('simulated failure for ' + spec)
      const file = spec.replace(/^\.\//, '')
      await import(pathToFileURL(path.join(root, file)).href + '?smoke=' + (++loadSeq))
      const definition = registrations.get(file)
      if (!definition) throw new Error('chunk did not register: ' + spec)
      return definition.factory()
    },
  }
}

function makeDocument() {
  const styles = []
  return {
    styles,
    createElement(tag) {
      const element = {
        tagName: tag,
        dataset: {},
        textContent: '',
        remove() {
          const index = styles.indexOf(element)
          if (index !== -1) styles.splice(index, 1)
        },
      }
      return element
    },
    head: {
      append(element) {
        styles.push(element)
      },
    },
  }
}

function makeCtx(theme) {
  const disposers = []
  return {
    get(name) {
      return name === 'theme' ? theme : undefined
    },
    effect(fn, label) {
      const dispose = fn()
      disposers.push({ label, dispose })
      return () => {
        if (typeof dispose === 'function') dispose()
      }
    },
    disposeAll() {
      for (const record of disposers.reverse()) {
        if (typeof record.dispose === 'function') record.dispose()
      }
    },
  }
}

const layerNames = (doc) => doc.styles.map((style) => style.dataset.dshLayer).sort().join(',')

// --- manifest ------------------------------------------------------------
check('manifest is a DSH theme bundle', manifest.name === 'dsh-theme-brutal-garden' && manifest.dsh?.bundle?.patch)
check('manifest declares a non-empty engines.dsh', typeof manifest.engines?.dsh === 'string' && manifest.engines.dsh.trim() !== '')
check('manifest version is semver-like', /^\d+\.\d+\.\d+/.test(manifest.version), manifest.version)

// --- load the real client bundle ----------------------------------------
await import(pathToFileURL(path.join(root, 'client.js')).href + '?smoke=' + Date.now())
const main = registrations.get('__main__')
check('client.js registers the package id', main?.id === manifest.name, String(main?.id))

const plugin = main?.factory?.(makeRequire())
check('client plugin was created', Boolean(plugin?.apply))
check(
  'client plugin does not require theme through inject',
  !plugin?.inject || !Array.isArray(plugin.inject) || !plugin.inject.includes('theme'),
)

// --- 1. normal path ------------------------------------------------------
let tokenKeys = []
{
  warnings.length = 0
  globalThis.document = makeDocument()
  let paletteDisposals = 0
  const calls = []
  const theme = {
    overrideTokens(source, tokens) {
      calls.push({ source, tokens })
      return () => {
        paletteDisposals += 1
      }
    },
  }
  const ctx = makeCtx(theme)
  let error
  try {
    await plugin.apply(ctx)
  } catch (caught) {
    error = caught
  }
  check('normal path: apply resolves', !error, error?.message)
  check('normal path: overrideTokens called once', calls.length === 1, String(calls.length))
  check('normal path: palette uses the package id', calls[0]?.source === manifest.name, calls[0]?.source)
  tokenKeys = Object.keys(calls[0]?.tokens ?? {})
  check(
    'normal path: every token is a light/dark pair',
    tokenKeys.length > 150 &&
      tokenKeys.every((key) => {
        const value = calls[0].tokens[key]
        return value && typeof value.light === 'string' && typeof value.dark === 'string'
      }),
    tokenKeys.length + ' tokens',
  )
  check('normal path: both stylesheets mounted', layerNames(document) === 'components,shape', layerNames(document))
  check(
    'normal path: mounted styles carry the plugin marker',
    document.styles.length === 2 && document.styles.every((style) => style.dataset.dshPlugin === manifest.name),
  )
  check(
    'normal path: stylesheet layers contain CSS',
    document.styles.length === 2 && document.styles.every((style) => typeof style.textContent === 'string' && style.textContent.length > 100),
  )
  ctx.disposeAll()
  check('normal path: dispose removes both stylesheets', document.styles.length === 0, String(document.styles.length))
  check('normal path: dispose releases the palette override', paletteDisposals === 1, String(paletteDisposals))
}

// --- 2. theme service absent --------------------------------------------
if (plugin?.apply) {
  warnings.length = 0
  globalThis.document = makeDocument()
  const ctx = makeCtx(undefined)
  let error
  try {
    await plugin.apply(ctx)
  } catch (caught) {
    error = caught
  }
  check('missing theme service: apply resolves', !error, error?.message)
  check('missing theme service: CSS layers still mount', layerNames(document) === 'components,shape', layerNames(document))
  check(
    'missing theme service: warning explains the fallback',
    warnings.some((text) => text.includes('theme service or overrideTokens is unavailable')),
    warnings.join(' | '),
  )
  ctx.disposeAll()
  check('missing theme service: dispose cleans up', document.styles.length === 0)
}

// --- 3. overrideTokens exists but throws --------------------------------
if (plugin?.apply) {
  warnings.length = 0
  globalThis.document = makeDocument()
  const ctx = makeCtx({
    overrideTokens() {
      throw new Error('simulated API break')
    },
  })
  let error
  try {
    await plugin.apply(ctx)
  } catch (caught) {
    error = caught
  }
  check('throwing overrideTokens: apply resolves', !error, error?.message)
  check('throwing overrideTokens: CSS layers still mount', layerNames(document) === 'components,shape', layerNames(document))
  check(
    'throwing overrideTokens: warning explains the fallback',
    warnings.some((text) => text.includes('overrideTokens failed')),
    warnings.join(' | '),
  )
  ctx.disposeAll()
  check('throwing overrideTokens: dispose cleans up', document.styles.length === 0)
}

// --- 4. one chunk missing -----------------------------------------------
if (main?.factory) {
  warnings.length = 0
  globalThis.document = makeDocument()
  const partialPlugin = main.factory(makeRequire({ failChunks: ['./client.shape.js'] }))
  const ctx = makeCtx({
    overrideTokens() {
      return () => {}
    },
  })
  let error
  try {
    await partialPlugin.apply(ctx)
  } catch (caught) {
    error = caught
  }
  check('missing shape chunk: apply resolves', !error, error?.message)
  check('missing shape chunk: components layer still mounts', layerNames(document) === 'components', layerNames(document))
  check(
    'missing shape chunk: warning names the missing chunk',
    warnings.some((text) => text.includes('client.shape.js did not load')),
    warnings.join(' | '),
  )
  ctx.disposeAll()
  check('missing shape chunk: dispose cleans up', document.styles.length === 0)
}

console.warn = originalWarn
console.log('')
console.log(`client bundle: ${passed} passed, ${failed} failed`)

// --- 5. live DSH (optional) ---------------------------------------------
const installDir = process.env.DSH_INSTALL_DIR
let dshVersion
if (!installDir) {
  info('live DSH check skipped', 'DSH_INSTALL_DIR is not set')
} else {
  const manifestPath = path.join(installDir, 'package.json')
  let dshManifest
  try {
    dshManifest = JSON.parse(await readFile(manifestPath, 'utf8'))
  } catch (error) {
    info(
      'live DSH check skipped',
      `cannot read ${manifestPath} (${error?.code ?? error?.message ?? error}); run via the DSH Electron runtime for app.asar`,
    )
  }
  if (dshManifest) {
    dshVersion = dshManifest.version
    check('live DSH package is @deepseek-ai/dsh', dshManifest.name === '@deepseek-ai/dsh', String(dshManifest.name))
    info('running DSH version', String(dshVersion))

    const range = manifest.engines?.dsh
    try {
      const scopeDir = path.dirname(installDir)
      const requireFromDsh = createRequire(path.join(scopeDir, 'dsh-app-boot', 'package.json'))
      const semver = requireFromDsh('semver')
      check(
        `engines.dsh accepts ${dshVersion}`,
        semver.satisfies(dshVersion, range, { includePrerelease: true }),
        String(range),
      )
      const match = /^(\d+)\.(\d+)\.(\d+)/.exec(dshVersion)
      if (match) {
        const nextMinor = `${match[1]}.${Number(match[2]) + 1}.0-rc.1`
        check(
          `engines.dsh accepts a future ${nextMinor}`,
          semver.satisfies(nextMinor, range, { includePrerelease: true }),
          String(range),
        )
      }
    } catch (error) {
      info('semver check skipped', error?.message ?? String(error))
    }

    try {
      const scopeDir = path.dirname(installDir)
      const defined = new Set()
      const walk = async (dir, depth) => {
        if (depth > 5) return
        let entries
        try {
          entries = await readdir(dir, { withFileTypes: true })
        } catch {
          return
        }
        for (const entry of entries) {
          if (entry.name === 'node_modules') continue
          const entryPath = path.join(dir, entry.name)
          if (entry.isDirectory()) {
            await walk(entryPath, depth + 1)
          } else if (entry.name.endsWith('.css')) {
            try {
              const stats = await stat(entryPath)
              if (stats.size > 4 * 1024 * 1024) continue
              const text = await readFile(entryPath, 'utf8')
              for (const match of text.matchAll(/(--[a-zA-Z0-9-]+)\s*:/g)) defined.add(match[1])
            } catch {
              // unreadable CSS file is not fatal
            }
          }
        }
      }
      for (const entry of await readdir(scopeDir, { withFileTypes: true })) {
        if (entry.isDirectory()) await walk(path.join(scopeDir, entry.name), 0)
      }
      const stale = tokenKeys.filter((key) => !defined.has(key))
      check(
        `all ${tokenKeys.length} theme tokens still exist in installed DSH CSS`,
        stale.length === 0,
        stale.length ? 'missing: ' + stale.join(', ') : '',
      )
      info('DSH CSS custom properties scanned', String(defined.size))
    } catch (error) {
      info('token coverage check skipped', error?.message ?? String(error))
    }
  }
}

console.log('')
console.log(failed === 0 ? 'SMOKE: PASS' : `SMOKE: FAIL (${failed})`)
process.exitCode = failed === 0 ? 0 : 1
