# austinthomasdev

Personal site for [austinthomasdev.com](https://austinthomasdev.com): a single long page for Austin Thomas (Senior Software Engineer).

## Stack

- Vue 3 + Vite
- Plain CSS (design tokens in `src/assets/tokens.css`)
- No UI framework, no Vuex
- Hosted on Netlify
- Node 18+ locally (Node 20 recommended; matches what this project was built with)

## Scripts

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Local Vite dev server |
| `npm run build-only` | Production Vite build → `dist/` (what Netlify runs) |
| `npm run type-check` | `vue-tsc` type check |
| `npm run lint` | ESLint with `--fix` |
| `npm run build` | type-check + build-only |
| `npm run preview` | Serve the last `dist/` locally |

## Local development

```sh
npm install
npm run dev
```

Before you ship a change, run the same checks Netlify cares about:

```sh
npm run build
npm run lint
```

Optional: `npm run preview` to click through the production build.

## Editing copy

Page copy lives in plain modules under `src/content/`. Section components stay thin and read from those modules.

| File | Contents |
|---|---|
| `site.js` | Name, role label, hero (tagline, statement, metrics, CTAs), contact |
| `about.js` | About paragraphs, facts, stack groups, photo alt, links |
| `experience.js` | Work history by company and role |
| `projects.js` | Project groups and project detail (metrics, body, tech) |
| `ai.js` | AI section switch labels, lead copy, proof tiles, project links |
| `nav.js` | Section anchors and nav labels |

Other assets you may touch:

- `public/resume.pdf` — resume linked from the nav and CTAs
- `src/assets/profile-photo.jpg` — About photo
- `index.html` — document title and font links

## Deploy (Netlify)

Production site: **https://austinthomasdev.com**  
Netlify project: `austinthomasdev` (site id `764d478c-e2eb-4e69-8701-4233126fa8f6`)  
Repo: `austin-c-thomas/austinthomasdev`

Build settings live in `netlify.toml`:

- Build command: `npm run build-only`
- Publish directory: `dist`

### Normal path (preferred): merge to `main`

Netlify is connected to GitHub. Pushing or merging to `main` triggers a production build from that commit.

1. Open a PR from your feature branch into `main`
2. Merge the PR
3. Wait for the Netlify deploy on `main` to go live

That keeps Git and the live site aligned.

### Manual production deploy (CLI)

Use this when you need the current local (or feature-branch) build live before `main` catches up.

```sh
# once per machine / clone, if the folder is not linked yet
netlify login
netlify link --id 764d478c-e2eb-4e69-8701-4233126fa8f6

npm run build-only
netlify deploy --prod --dir=dist
```

If the folder is not linked, pass the site id explicitly:

```sh
netlify deploy --prod --dir=dist --site=764d478c-e2eb-4e69-8701-4233126fa8f6
```

**Caveat:** a manual prod deploy uploads whatever is in `dist` right now. A later Git-based build from `main` can overwrite it. After a manual deploy, merge the same commit to `main` when you can so the next automatic build does not roll the site back.

### Preview deploys

```sh
npm run build-only
netlify deploy --dir=dist
# or, if unlinked:
netlify deploy --dir=dist --site=764d478c-e2eb-4e69-8701-4233126fa8f6
```

Netlify prints a unique draft URL. That does not change production.

## Repo layout (high level)

```
src/
  content/          # all page copy
  components/       # section UI
  composables/      # shared UI state / observers
  assets/           # tokens, global CSS, photo
public/             # resume.pdf and other static files
netlify.toml        # Netlify build + publish
```
