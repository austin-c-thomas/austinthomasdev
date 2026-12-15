# austinthomasdev

Personal site for [austinthomasdev.com](https://austinthomasdev.com): a single long page for Austin Thomas (Senior Software Engineer, Applied AI).

## Stack

Vue 3 + Vite. Plain CSS. No UI framework.

## Local development

Requires Node 18+.

```sh
npm install
npm run dev
```

Production build (what Netlify runs):

```sh
npm run build-only
```

Also available: `npm run type-check`, `npm run lint`, `npm run build` (type-check + build-only), `npm run preview`.

## Editing copy

Page copy lives in plain modules under `src/content/`:

- `site.js` — name, role, hero, contact copy
- `about.js` — about paragraphs, current stack, photo alt, links
- `experience.js` — work history timeline
- `projects.js` — project highlights and their groups
- `ai.js` — AI section switch labels and both panels
- `nav.js` — section anchors and nav labels

Section components stay thin and read from those modules.

## Legacy

`legacy/v1/` is the previous Vuetify/Vuex site, kept for history. It is not part of the Netlify publish output (`dist` from the root app only).
