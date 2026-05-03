# Jadoo - travel landing (Vite + React)

Marketing-style home page for **Jadoo**: hero with brand typography, decorative assets, responsive navigation (drawer on small screens), and CTAs.

## Tech stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`, `@theme` in CSS)
- **React Router** - routing ready for more pages
- **tw-animate-css** - hero enter animations (`animate-in`, `fade-in`, `slide-in-from-*`)
- **vaul** - mobile nav drawer (shadcn-style `Drawer`)

Path aliases: `@/` and `~/` both resolve to `./src` (see [`vite.config.ts`](vite.config.ts)).

## Prerequisites

- **Node.js** 20+ (LTS recommended)

## Getting started

```bash
git clone https://github.com/andreifindrihan/otb-dev-test.git
cd otb-dev-test
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Scripts

| Command        | Description                          |
| -------------- | ------------------------------------ |
| `npm run dev`  | Start dev server with HMR            |
| `npm run build`| Typecheck + production build → `dist/` |
| `npm run preview` | Serve `dist/` locally             |
| `npm run lint` | Run ESLint                           |

## Project layout

```
src/
  assets/          # Images, SVGs (hero, logo, underline, favicon, etc.)
  components/      # Hero, Navigation, layout, ui (drawer)
  lib/             # Shared helpers (e.g. `cn` for classnames)
  pages/           # Route-level pages (e.g. HomePage)
  index.css        # Tailwind import, brand theme, animations
  main.tsx         # App bootstrap + favicon link injection
```

- **Branding / theme:** [`src/index.css`](src/index.css) - brand colors, fonts (Volkhov, Poppins, Plus Jakarta Sans via Google Fonts in [`index.html`](index.html)).
- **Favicon:** [`src/assets/jadoo_favico.png`](src/assets/jadoo_favico.png) imported in [`src/main.tsx`](src/main.tsx) so Vite emits a versioned URL in production.
