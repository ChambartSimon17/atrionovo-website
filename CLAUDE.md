# AtrioNovo website – notes for Claude

The public site atrionovo.com: static Astro, hosted on Render (`render.yaml`). Owner and only developer: Simon.

## Structure

```
src/pages/       routes; Dutch at /, French in fr/ (thin: they call a view)
src/views/       the page content; LiveDemo.astro = "Probeer live"
src/components/  src/layouts/  src/styles/global.css
src/site.js      settings, company details, plans and prices
src/i18n.js      languages, routes, shared texts
public/          images and icons
mockups/ brand/  design files
```

## Commands

```bash
pnpm dev         # http://localhost:4321
pnpm build       # static files in dist/; there are no tests, so use this as the check
```

## Rules

- `main` is the live site. Work on a separate branch; don't merge, push or deploy without Simon saying so.
- Every page exists in Dutch and French. Change both, and add new routes to `src/i18n.js`.
- Prices and plans are in `src/site.js` AND in the backend (`src/modules/billing/plans.js`). Change both together.
- The demo form and live demo use the backend (`/public/demo-request`, `/public/live-demo`), production by default. `PUBLIC_API_URL` points elsewhere. The live demo makes real phone calls.
- Only real testimonials, with the customer's permission. Only promise features that are built.
- No secrets in the code: everything here is public.
