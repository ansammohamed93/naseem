# نسيم · Naseem: Tech Stack and Editing Guide

## Run it
```bash
npm install
npm run dev        # local development
npm run build      # type-check + production build into dist/
npm run art        # re-render the artwork (needs Python, numpy, Pillow)
```
Needs Node 20.19+ or 22.12+.

## Packages
| Package | Version range | Used for |
|---|---|---|
| react, react-dom | ^19.2 | UI |
| react-icons | ^5.5 | Lucide icon set (`react-icons/lu`) |
| typescript | ~6.0 | Type checking |
| vite, @vitejs/plugin-react | ^7, ^5 | Dev server and build |
| @types/react, @types/react-dom | ^19.2 | Types |

No lockfile is included; `npm install` creates one.

## Fallbacks (requested, not installed)
The build environment had no package installs, so:

| Requested | Used instead |
|---|---|
| React Bits | Own equivalents in `src/components/reactbits/` (no React Bits code) |
| Framer Motion / GSAP | CSS transitions and keyframes, IntersectionObserver, requestAnimationFrame |
| Tailwind CSS | Plain CSS with design tokens |
| lucide-react | Lucide icons through `react-icons` |
| Radix / Headless UI dialog | Native `<dialog>` (`components/modals/Dialog.tsx`) |

## Verification status
- Bundled with esbuild and exercised in headless Chromium at 1280px and 390px: modal, cart, menu and ESC, quiz, newsletter, Arabic, light theme. No page errors, no horizontal overflow.
- Type check ran against minimal stand-in React types, not the official `@types`. **Run `npm run build` once** to confirm with the real ones. Vite itself was not run.
- Google Fonts was blocked during testing, so screenshots used fallback fonts.
- The live API and newsletter endpoints were not tested (none configured).

## Components (React Bits style)
All in `src/components/reactbits/index.tsx`:
`BlurText` (word-by-word blur reveal, keeps Arabic joined), `Reveal`, `SpotlightCard` (spotlight + tilt), `PillButton` (magnetic), `Smoke` (canvas), `Plume` (masked volumetric smoke), `Sparkles`, `ScrollProgress`.

## Hooks (`src/hooks/index.ts`)
`usePerfumes`, `useInView`, `useScrollProgress`, `useCountUp`.

## Contexts (`src/context/`)
| File | Hook | State | Saved in browser |
|---|---|---|---|
| ThemeContext | useTheme | dark / light | yes |
| GenderPaletteContext | usePalette | neutral / men / women | no |
| LanguageContext | useLang | en / ar, `t()`, `money()` | no |
| CartContext | useCart | lines, totals, drawer | yes (lines) |
| ModalContext | useModal | scent in the modal | no |

## API adapter (`src/services/perfumeApi.ts`)
Set `VITE_PERFUME_API_URL` and `VITE_PERFUME_API_KEY` in `.env.local`. Request: `GET URL` with `Authorization: Bearer KEY`, 6 s timeout, 10 min cache (`localStorage`). If either value is missing or the request fails, `src/data/perfumes.ts` is used. In dev the menu shows "local seed data".

Expected response: an array, or `{ "items": [...] }`, of
```json
{ "id": "x", "brand": "Brand", "name": "Name", "gender": "men", "aura": "noir",
  "notes": { "top": [], "heart": [], "base": [] },
  "sizes": [{ "ml": 50, "price": 100 }], "image": "https://..." }
```
If your provider uses other field names, change `normalize()`. House (Naseem) scents are always kept.

**Security:** `VITE_` variables are visible to every visitor. For a secret key, put a small proxy server between the site and the provider.

## Bottle photos from Fragella
1. Create a key at https://api.fragella.com and put `FRAGELLA_API_KEY=...` in `.env.local`.
2. Run `npm run images` (one request per non-Naseem perfume; already fetched ones are skipped).
3. Image URLs land in `src/data/apiImages.json` and show in the menu, cards and modal. A broken URL falls back to the local bottle.

Never put this key in a `VITE_` variable. Tested only against a local mock built from Fragella's docs. The free quota is about 20 requests a month. Check their terms for commercial use of the images.

## Hero spray
`src/components/reactbits/SprayBottle.tsx`: interval (4200 ms), burst length (650 ms), direction (`aim`) and drop count are there. Tap the bottle to spray.

## CSS tokens (`src/styles/tokens.css`)
`--bg --surface --surface-2 --ink --muted --gold --gold-hi --line --on-gold --aura --radius --ease --font-display --font-body`

Blocks: dark (`:root`), light, men dark/light, women dark/light, and per-scent `--aura` (noir, rose, amber, musk).
`globals.css` holds layout and motion; `rtl.css` holds Arabic overrides.

## Where to edit
| To change | File |
|---|---|
| Perfume prices, notes, brands | `src/data/perfumes.ts` |
| Gift set prices | `src/data/giftSets.ts` |
| Headings, buttons, footer copy (EN + AR) | `src/config/site.config.ts` → `copy` |
| Currency, WhatsApp checkout, socials, nav, marquee words, metrics | `src/config/site.config.ts` |
| Hide a section | `site.config.ts` → `sections` |
| Colors | `src/styles/tokens.css` |
| API keys, newsletter endpoint | `.env.local` (copy `.env.example`) |
| Images | copy into `public/images/naseem/`, update `src/data/mediaManifest.ts` |
| Quiz | `src/data/quiz.ts` |
| Reviews | `src/data/testimonials.ts` |
| FAQ | `src/data/faq.ts` |
| Portfolio (images, video reels, links) | `src/data/portfolioWorks.ts` |
| Craft steps | `components/sections/CraftTimelineSection.tsx` |
| Signature three | `SIGNATURE_IDS` in `SignatureCollectionSection.tsx` |

## Before you launch
- Replace sample prices, metrics, reviews, FAQ brackets and portfolio entries.
- Verify third-party fragrance notes and confirm you may sell those brands.
- Replace the rendered art with real photography (`npm run art` overwrites same-named files, so give yours new names).
- Connect checkout and newsletter. Without them they are demo only.
- Perfume names and notes are stored in English only.

## File map
```
index.html  package.json  tsconfig.json  vite.config.ts  .env.example
scripts/render-assets.py
public/images/naseem/*.webp
src/main.tsx  App.tsx  types.ts  vite-env.d.ts
src/config/site.config.ts
src/styles/{tokens,globals,rtl}.css
src/context/{Theme,GenderPalette,Language,Cart,Modal}Context.tsx
src/services/perfumeApi.ts
src/hooks/index.ts
src/data/{perfumes,mediaManifest,quiz,giftSets,testimonials,faq,portfolioWorks}.ts
src/components/layout/{Navbar,CreativeMenu,CartDrawer,SearchModal,Footer,ThemeToggle}.tsx
src/components/reactbits/index.tsx
src/components/modals/{ScentNotesModal,Dialog}.tsx
src/components/sections/{Hero,NotesMarquee,SignatureCollection,MensCollection,WomensCollection,
  ScentQuiz,CraftTimeline,LegacyMetrics,GiftSets,CampaignShowcase,Testimonials,FaqNewsletter}Section.tsx
src/components/sections/{GenderCollection,SectionHeading}.tsx
```
