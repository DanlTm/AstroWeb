# FleetPulse Landing Page

Static landing page for **FleetPulse**, a live GPS fleet tracking product.

Public URL: <https://fleetpulse-landing.vercel.app>

## Requirements

- Node.js 22 (as used in `.github/workflows/ci.yml`)
- npm

## Getting started

Clone the repository and install dependencies:

```bash
git clone https://github.com/DanlTm/AstroWeb.git
cd AstroWeb
npm ci
```

Run the development server at <http://localhost:4321>:

```bash
npm run dev
```

Check types and Astro files:

```bash
npm run check
```

Build the static site into `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment

The site is deployed on Vercel. Today deployments are run by hand:

```bash
npx vercel --prod
```

In `astro.config.mjs`, the site URL comes from `VERCEL_PROJECT_PRODUCTION_URL` during Vercel builds, and `SITE_URL` overrides it when set (defaulting to `http://localhost:4321` locally).

## Technologies

Versions installed in `package-lock.json`:

- Astro `5.18.2`
- React `19.3.1` (`react-dom` `19.3.1`)
- `@astrojs/react` `4.4.2`
- TypeScript `5.9.3`
- `@astrojs/check` `0.9.12`

## Project structure

```text
public/               Static assets copied as-is
src/
  assets/             Images optimized by Astro
  components/         Astro sections and React PriceCalculator
  content/legal/      Markdown pages (privacy policy, terms of use)
  layouts/            Shared page layout
  lib/                Site content, types, icons and helpers
  pages/              Home page and legal routes
  styles/             Design tokens and global styles
astro.config.mjs      Astro and site URL configuration
package.json          Scripts and dependencies
```

## Team

- Luis Daniel Tumbaco Pullopaxi
- Esteban Narváez
- Bruno Sampedro
