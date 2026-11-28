# Building with Bloomify

Bloomify is a dark "museum" portfolio for a painter: warm charcoal rooms, ivory type, muted bronze accents, paintings shown as framed prints. The look is Tailwind utility classes over a few colour and font tokens, plus 8 React components on `window.Bloomify`.

## Setup
No provider is needed. Load `components/bundle.css` (it defines every class below and loads the Google fonts) and `tokens.css`, then React 18 and `components/bundle.js`; use `const { Eyebrow, Tilt } = window.Bloomify`. Give the page a dark ground: `<body class="bg-atelier text-parchment">`. Without it the light text is invisible.

## Styling idiom: Tailwind classes, these tokens only
Read `components/bundle.css` before inventing a class; only classes already in it exist.
- Colour: `bg-atelier` (#191713 page), `bg-atelier-2` (#242019 alternate band), `text-parchment` (ivory text), `text-bronze` / `bg-bronze` (accent), `text-taupe` (quiet captions), `text-atelier` (dark text on bronze). Hairlines: `border-bronze/20`.
- Warm "studio wall" sections use `text-studio-ink` (#2a1b10) and `text-studio-accent` (#7a4f1f) on a peach background instead.
- Fonts: `font-display` (Playfair Display, headlines, italic for the bronze phrase), `font-body` (Cormorant Garamond, paragraphs), `font-label` (Jost, small uppercase labels), `font-script` (Parisienne, signature only).
- Headline pattern: `font-display font-medium text-parchment` with one `text-bronze italic` phrase.
- Labels: `font-label text-[11px] uppercase text-bronze` with wide tracking (`tracking-[0.32em]`).
- Primary button: `bg-bronze text-atelier font-label uppercase px-7 py-4 hover:bg-parchment`. Secondary: an underlined `font-label uppercase text-parchment` link.
- Paintings sit in a thin bronze frame: a wrapper with `background: linear-gradient(135deg,#d2b57c,#8a6d3b 45%,#c4a46a)` and 4-6px padding. No rounded corners.

## Components
`components/<Name>/README.md` and `components/index.d.ts` hold each API.
- `Eyebrow` small label with a rule (`center` adds a second rule); `Arrow` a hover-nudging arrow, place inside an element with class `group`.
- `Tilt` wraps a framed painting: a few degrees of pointer tilt, lift and sheen on hover (mouse only).
- `ArtImage` (a painting: `picture` object) and `SceneImage` (a decorative room photo: `scene` object) render responsive WebP with fade-in.
- `Nav`, `WhenWhere`, `Footer` are fixed site pieces with built-in content; `Nav` is `position: fixed`, so put it in a tall enough host.

## Example
```jsx
const { Eyebrow, Tilt, ArtImage } = window.Bloomify;
<section className="bg-atelier px-8 py-24 text-parchment">
  <Eyebrow>The Collection</Eyebrow>
  <h2 className="font-display mt-6 text-5xl font-medium">
    A selection <span className="text-bronze italic">from the studio</span>
  </h2>
  <div className="mt-12 w-64">
    <Tilt>
      <div style={{ background: "linear-gradient(135deg,#d2b57c,#8a6d3b 45%,#c4a46a)", padding: 6 }}>
        <ArtImage picture={painting} />
      </div>
    </Tilt>
  </div>
</section>
```
