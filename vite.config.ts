import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

/**
 * Preloads the entrance hall photograph (the largest thing on the first screen) so the browser starts
 * fetching it before React mounts. Two hints, split by the same breakpoint the page uses, so each
 * device only downloads its own file. The filenames below must match the hall images imported in
 * src/data/entrance.ts (hall.webp and hall-mobile.webp); Vite adds a content hash to each.
 */
function preloadHeroImage(): Plugin {
  return {
    name: 'preload-hero-image',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const bundle = ctx.bundle
        if (!bundle) return html

        const assets = Object.values(bundle).filter(
          (item): item is Extract<typeof item, { type: 'asset' }> => item.type === 'asset',
        )
        const desktop = assets.find((a) => /^assets\/hall-(?!mobile-)[^/]+\.webp$/.test(a.fileName))
        const mobile = assets.find((a) => /^assets\/hall-mobile-[^/]+\.webp$/.test(a.fileName))

        const links = [
          desktop && `<link rel="preload" as="image" type="image/webp" href="/${desktop.fileName}" media="(min-width: 821px)" fetchpriority="high" />`,
          mobile && `<link rel="preload" as="image" type="image/webp" href="/${mobile.fileName}" media="(max-width: 820px)" fetchpriority="high" />`,
        ].filter(Boolean)

        if (links.length === 0) return html
        return html.replace('</head>', `    ${links.join('\n    ')}\n  </head>`)
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), preloadHeroImage()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
