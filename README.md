# just-dev-it.com

Portfolio site built with Next.js and Payload CMS. Content lives in MongoDB, media is stored in Cloudinary, and the public pages are rendered with the App Router.

## Stack

- Next.js 16 with Cache Components
- React 19
- Payload CMS 3
- MongoDB
- Cloudinary
- Tailwind CSS 4
- pnpm

## Requirements

- Node.js `^22.23.5`, `^24.22.3`, or `>=26.13.1`
- pnpm `^9`, `^10`, or `^11`
- MongoDB
- Cloudinary account

## Local setup

1. Clone the repository and install dependencies:

```bash
pnpm install
```

2. Copy the environment file and fill in the values:

```bash
cp .env.example .env
```

| Variable | Purpose |
| --- | --- |
| `PAYLOAD_SECRET` | Payload encryption secret |
| `DATABASE_URI` | MongoDB connection string |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `NEXT_PUBLIC_CLOUDINARY_NAME` | Cloudinary cloud name |
| `NEXT_PUBLIC_APP_URL` | Public site URL, for example `http://localhost:3000` |

3. Start the dev server:

```bash
pnpm dev
```

- Site: [http://localhost:3000](http://localhost:3000)
- Admin: [http://localhost:3000/admin](http://localhost:3000/admin)

On the first visit to `/admin`, create the initial user.

### Docker

`docker-compose.yml` starts the app and MongoDB. Point `DATABASE_URI` at the `mongo` service, for example `mongodb://mongo:27017/jdi`.

```bash
docker-compose up
```

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Next.js dev server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint |
| `pnpm format` | Format the repo with Prettier |
| `pnpm test:int` | Run Vitest integration tests |
| `pnpm test:e2e` | Run Playwright end-to-end tests |
| `pnpm test` | Run integration and e2e tests |
| `pnpm generate:types` | Regenerate `src/payload-types.ts` |
| `pnpm generate:importmap` | Regenerate the Payload admin import map |

Playwright needs a browser install before the first e2e run:

```bash
pnpm exec playwright install
```

## Project structure

```text
src/
  app/                 Next.js routes, sitemap, robots, Payload admin
  collections/         Users, Media, Pages, Projects, Skills, Socials, Themes
  globals/             Navigation, Footer, ProjectList, Experience, Education, Brief, Config
  lib/api/             Cached Payload local API helpers
  themes/              `legacy` and `default` themes
  payload.config.ts    Payload config
```

The active theme comes from the Config global. Pages are identified by slug:

- empty slug: homepage
- `experience`: dedicated experience route
- nested slugs such as `wasm/gpu-backend`: `/[...slug]`

Navigation subpages are derived from those nested slugs.

## Caching

Public data helpers use `'use cache'` with an infinite `cacheLife`. Payload `afterChange` hooks invalidate the matching cache tag with `revalidateTag(tag, { expire: 0 })`. Page changes also revalidate the page path and the `sitemap` tag.

## Git flow

Work happens on prefixed branches:

- `feat/*`
- `fix/*`
- `tech/*`
- `chore/*`

Merge path:

1. feature branch → `develop`
2. `develop` → `staging`
3. `staging` → `main`

Pull requests use these templates:

- `.github/pull_request_template.md` — feature, fix, tech, and chore PRs into `develop`
- `.github/PULL_REQUEST_TEMPLATE/staging.md` — `develop` → `staging`
- `.github/PULL_REQUEST_TEMPLATE/main.md` — `staging` → `main`

GitHub applies the default template automatically. For a promotion PR, add the template name to the compare URL:

```text
https://github.com/wiktorkujawa/jdi-2.0/compare/staging...develop?quick_pull=1&template=staging.md
https://github.com/wiktorkujawa/jdi-2.0/compare/main...staging?quick_pull=1&template=main.md
```
