# Fikri Alwan Ramadhan — Portfolio

Personal site at [fikrialwan.com](https://fikrialwan.com): a single static page built with Astro and Tailwind CSS, served from Cloudflare.

## Tech stack

- **Framework**: Astro (static output, no client framework)
- **Styling**: Tailwind CSS v4
- **Fonts**: Dela Gothic One and Zen Maru Gothic, self-hosted subsets in `public/fonts/`
- **Effects**: [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx) (MIT), vendored in `public/sakuga/`
- **Deployment**: Cloudflare Workers static assets

## Where things live

- `src/data/site.ts` — all the content: contact details, experience, projects, skills, education
- `src/components/` — one `.astro` file per section; interactive ones carry their own `<script>`
- `src/scripts/fx.ts` — helpers that fire the click effects
- `src/styles/app.css` — palette, fonts and component styles
- `public/` — images, resume, favicons, `sw.js`, `robots.txt`, `sitemap.xml`, `llms.txt`

## Commands

```bash
pnpm dev        # local dev server
pnpm build      # build to ./dist
pnpm preview    # serve the build locally
pnpm typecheck  # astro check
pnpm deploy     # build, then wrangler deploy
```

After changing a file in `public/` that keeps its name (photo, resume, favicon), bump `VERSION` in `public/sw.js` so returning visitors get the new copy.
