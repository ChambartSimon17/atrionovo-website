# AtrioNovo website

The public website on atrionovo.com: a static Astro site.

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static files in dist/
```

Settings (demo phone number, contact e-mail, prices) live in `src/site.js`.
The demo form posts to the backend (`/public/demo-request`), which mails it.
