# Reasi Waitlist Frontend

React/Vite frontend for the Reasi AI waitlist and product landing experience.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The build also runs `scripts/prerender.mjs`, which saves every page in `src/lib/routes.js` as real HTML and writes `sitemap.xml` and `404.html`. To add a page, add it to `routes.js` and to `App.jsx`.

## Environment

Copy `.env.example` to `.env.local` and fill in the Supabase values:

```bash
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

Without these values, the site still renders, but waitlist submissions are not persisted.
