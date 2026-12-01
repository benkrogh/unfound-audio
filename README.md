# Unfound Audio

Marketing site for [Unfound Audio](https://unfound.audio) — built with [Astro](https://astro.build) and Tailwind CSS 4.

## Pages

| Path | Description |
| --- | --- |
| `/` | Company home and featured plugins |
| `/weathering` | Weathering product launch page |

## Development

Requirements: Node 20+, [pnpm](https://pnpm.io).

```bash
cp .env.example .env
pnpm install
pnpm dev
```

Open `http://localhost:4321`.

```bash
pnpm build    # output in dist/
pnpm preview  # serve production build
```

## Assets from Figma

### Fonts

Copy licensed **YWFT Grotesk** files into [`public/fonts/ywft-grotesk/`](public/fonts/ywft-grotesk/README.md). The CSS expects Light (and optional Regular/Bold) as `.otf` or `.woff2`. If files are missing, the site uses system UI fonts.

Confirm your YouWorkForThem license covers web embedding before deploying.

### Images

- **Marketing rasters:** `public/images/` (e.g. `weathering-hero.png`, `weathering-og.png` at 1200×630 for social)
- **Bundled imports:** `src/assets/images/` for imports in Astro components

Replace hero/OG placeholders on `/weathering` when exports are ready.

### Design tokens

[`src/styles/tokens.css`](src/styles/tokens.css) seeds colors from the Weathering plugin UI. Adjust to match your Figma spec.

## Environment

| Variable | Purpose |
| --- | --- |
| `PUBLIC_SITE_URL` | Canonical site URL (default `https://unfound.audio`) |

## Deployment

Static output in `dist/`. Works on Vercel, Cloudflare Pages, Netlify, etc.

- Build command: `pnpm build`
- Output directory: `dist`
- Set `PUBLIC_SITE_URL` to your production domain

## Repo layout

```
src/
  components/     Header, Footer, Weathering sections
  content/        Product copy (weathering.ts)
  layouts/        BaseLayout + SEO
  pages/          Routes
  styles/         globals.css, tokens.css
public/
  fonts/          YWFT Grotesk (you add files)
  images/         Figma exports
```

## Note on `dimensional-debris/`

An earlier `pnpm create astro` run created a scratch folder because the repo root was not empty. You can delete `dimensional-debris/` if it is still present; the real project lives at the repository root.

## Related

Plugin source and technical docs: [Weathering](https://github.com/benkrogh/weathering) (local checkout on this machine).