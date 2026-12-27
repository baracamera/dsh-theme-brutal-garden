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
// 1.2.5 bump widens engines.dsh and adds the colour tokens 0.4.0 defines.
//
// Values ported from obsidian-brutalgarden (MIT).
window.__ModuleLoader__.load({
  id: 'dsh-theme-brutal-garden',
  factory(require) {
    const PACKAGE = 'dsh-theme-brutal-garden'

    return {
      inject: ['theme'],
      async apply(ctx) {
        let TOKENS, SHAPE_CSS, COMPONENTS_CSS
        try {
          ;[{ TOKENS }, { SHAPE_CSS }, { COMPONENTS_CSS }] = await Promise.all([
            require.async('./client.tokens.js'),
            require.async('./client.shape.js'),
            require.async('./client.components.js'),
          ])
        } catch (error) {
          // All chunks are served from the bundle URL; if any cannot be fetched
          // there is nothing to apply, and a silent default theme would look
          // like a rendering bug rather than a load failure.
          throw new Error(
            'brutal-garden: a package chunk (client.tokens.js / client.shape.js / client.components.js) did not load',
            { cause: error },
          )
        }

        ctx.effect(
          () => ctx.theme.overrideTokens(PACKAGE, TOKENS),
          'brutal-garden: palette',
        )
        // One style element per layer: a failure in one sheet is then visible as
        // that layer missing, not as the whole theme.
        const sheet = (layer, css) => ctx.effect(() => {
          if (typeof document === 'undefined') return () => {}
          const style = document.createElement('style')
          style.dataset.dshPlugin = PACKAGE
          style.dataset.dshLayer = layer
          style.textContent = css
          document.head.append(style)
          return () => style.remove()
        }, 'brutal-garden: ' + layer)
        sheet('shape', SHAPE_CSS)
        sheet('components', COMPONENTS_CSS)
      },
    }
  },
})
