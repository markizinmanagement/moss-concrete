# Moss Concrete Site

Be extremely concise. Sacrifice grammar for brevity.

## Quick start

```bash
npm install
npm run dev
npm run build
```

## File map

- `src/data/portfolio.json` : all editable content. Main file.
- `src/App.tsx` : browser router + route map.
- `src/pages/*` : page layouts.
- `src/components/site-chrome.tsx` : navbar, drawer, footer, shared wrappers, scroll-to-top.
- `src/lib/theme.tsx` : dark/light theme + localStorage + 0.5s theme transition.
- `src/lib/motion.tsx` : Framer Motion helpers.
- `src/styles/app.css` : tokens, fonts, global styles.
- `vercel.json` : SPA rewrites.

## Customize

- Change brand, copy, contact, artists, services, portfolio, reviews, FAQ in `src/data/portfolio.json`.
- Replace image URLs there. Components pull from JSON only.
- Change colors or fonts in `src/styles/app.css`.
- Routes live in `src/App.tsx`. Add pages there.
- Vercel: root `app`, output `dist`.

## Delete / replace

- Keep `src`, `public`, `index.html`, `package.json`, `vite.config.ts`, `vercel.json`.
- Old React Router framework files already removed. Do not recreate `app/` or `.react-router`.
