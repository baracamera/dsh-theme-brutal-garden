// Brutal Garden for DeepSeek Harness — client half.
//
// Two layers, both reversible on dispose:
//   1. Palette — `ctx.theme.overrideTokens(...)`: every token carries a
//      { light, dark } pair; the theme runtime applies the value for the active
//      color scheme as an inline CSS variable on <body> through the layout
//      presenter. The user's light/dark/system preference is untouched, and
//      disabling the plugin removes the layer.
//   2. Shape — one injected stylesheet for everything colour cannot express:
//      zeroed corners, 2px frames, hard offset shadows, the focus ring and the
//      structural frame separators.
//   3. Components — a second sheet for structure the stock component CSS never
//      declared (6px quote rule, boxed tables, underlined links, square
//      scrollbar). Separate file because it is edited against component rules,
//      not against the palette.
//
// All data sets live in package-local chunks this bundle pulls with
// require.async: the module system invalidates them with the bundle on reload,
// so each stays a separate reviewable file. DSH 0.4.0-rc.1 keeps the same
// loader, `ctx.theme.overrideTokens` contract and CSS-module name scheme; the
// 0.4 line is supported by the same data and code.
//
// Resilience: the palette is the only layer that needs the `theme` service.
// The service is resolved at apply time through `ctx.get('theme')` rather than
// declared as a required `inject`, so a DSH update that renames or drops the
// service does not keep the whole plugin inactive: the shape and component
// sheets still mount. Missing chunks and a failing `overrideTokens` are
// reported with console.warn instead of rejecting `apply`, layer by layer.
//
// Values ported from obsidian-brutalgarden (MIT).
window.__ModuleLoader__.load({
  id: 'dsh-theme-brutal-garden',
  factory(require) {
    const PACKAGE = 'dsh-theme-brutal-garden'
    const warn = (message, error) => {
      if (typeof console === 'undefined' || typeof console.warn !== 'function') return
      if (error === undefined) console.warn(`[${PACKAGE}] ${message}`)
      else console.warn(`[${PACKAGE}] ${message}`, error)
    }

    return {
      // No required `inject: ['theme']`: the CSS layers do not need the theme
      // service, and a required inject would keep them inactive if a future DSH
      // renames or drops the service.
      async apply(ctx) {
        const loadChunk = async (name) => {
          try {
            if (typeof require.async !== 'function') throw new TypeError('require.async is unavailable')
            return await require.async(name)
          } catch (error) {
            // Chunks are served from the bundle URL. One missing chunk must not
            // take the remaining layers down with it.
            warn(`${name} did not load; continuing without that layer`, error)
            return null
          }
        }

        const [tokensModule, shapeModule, componentsModule] = await Promise.all([
          loadChunk('./client.tokens.js'),
          loadChunk('./client.shape.js'),
          loadChunk('./client.components.js'),
        ])
        const TOKENS = tokensModule && tokensModule.TOKENS
        const SHAPE_CSS = shapeModule && shapeModule.SHAPE_CSS
        const COMPONENTS_CSS = componentsModule && componentsModule.COMPONENTS_CSS

        if (TOKENS) {
          let theme
          try {
            theme = typeof ctx.get === 'function' ? ctx.get('theme') : undefined
          } catch (error) {
            warn('could not resolve the theme service; continuing without palette override', error)
          }
          const overrideTokens = theme && theme.overrideTokens
          if (typeof overrideTokens === 'function') {
            try {
              ctx.effect(() => {
                const dispose = overrideTokens.call(theme, PACKAGE, TOKENS)
                return typeof dispose === 'function' ? dispose : () => {}
              }, 'brutal-garden: palette')
            } catch (error) {
              warn('theme.overrideTokens failed; continuing without palette override', error)
            }
          } else {
            warn('theme service or overrideTokens is unavailable; applied CSS layers only')
          }
        }

        // One style element per layer: a failure in one sheet is then visible as
        // that layer missing, not as the whole theme.
        const sheet = (layer, css) => {
          if (typeof css !== 'string' || css.length === 0) return
          try {
            ctx.effect(() => {
              if (typeof document === 'undefined') return () => {}
              const style = document.createElement('style')
              style.dataset.dshPlugin = PACKAGE
              style.dataset.dshLayer = layer
              style.textContent = css
              document.head.append(style)
              return () => style.remove()
            }, 'brutal-garden: ' + layer)
          } catch (error) {
            warn(layer + ' stylesheet did not mount', error)
          }
        }
        sheet('shape', SHAPE_CSS)
        sheet('components', COMPONENTS_CSS)
      },
    }
  },
})
