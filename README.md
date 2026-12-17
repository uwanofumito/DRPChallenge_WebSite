# DRP Challenge website

Static [Astro](https://astro.build) site for the DRP (Delivery Robot Routing Problems) Challenge.
Extracted from the Uwano Lab website (`/drp-challenge/`), with the git history of the DRP files kept.

- Pages: `src/pages/drp-challenge/` (`index` is the one-page site; `guidelines`, `organization`, `qa` are the older split pages)
- Layout: `src/layouts/DrpLayout.astro`
- Images: `public/drp-challenge/`

Node >= 22.

```bash
npm install
npm run dev      # http://localhost:4321/drp-challenge/
npm run build    # output in dist/
```

The URL paths are kept identical to the lab site (`/drp-challenge/...`) so the files can be copied back and forth.
`site` in `astro.config.mjs` is still a placeholder.
