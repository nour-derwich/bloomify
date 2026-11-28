# Bloomify design-sync notes

- Bloomify is an app, not a library: no package dist, no Storybook. `src/design-system.ts` is a hand-written entry exporting 8 building blocks; config uses `entry` + `componentSrcMap` + `dtsPropsFor` (no real .d.ts exists).
- Page sections with local photos (Hero, Gallery, About, Commissions, Contact, InstagramStrip) are excluded: the converter's esbuild has no image loader. Including them needs a bundle fork.
- Styles: `buildCmd` runs `npm run build` and concatenates `.design-sync/fonts.css` (Google Fonts import) with the compiled `dist/assets/index-*.css` into `.design-sync/.cache/bloomify.css` (= `cssEntry`). Tailwind only emits classes used in src, so the bundle css lacks unused tokens.
- `.design-sync/tsconfig.json` exists because the converter's tsconfig parser mangles the repo's `tsconfig.app.json` (`"@/*"` looks like a comment start).
- Render check: set `DS_CHROMIUM_PATH` to `~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome` (playwright 1.55 in `.ds-sync` wants another build).
- Previews use abstract SVG sample pictures (data URIs), not the artist's paintings. Footer/WhenWhere previews inject a `<style>` forcing framer-motion's hidden `opacity:0` to 1, since the sections reveal on scroll.

## Known render warns
- `[RENDER_THIN] Tilt: variants render identically`: benign, Tilt only differs on hover.
- `[TOKENS_MISSING] --mt --ml --r --mw --dt --dl --dw`: set inline by components outside this entry (InstagramStrip/Viewer); expected.

## Re-sync risks
- Adding a section/component that imports an image or .svg breaks the bundle (no loader).
- Changing `src/index.css` @theme tokens or classes: re-run the buildCmd (config does) and re-verify previews.
- `conventions.md` names classes/tokens: re-validate against `components/bundle.css` after style changes.
