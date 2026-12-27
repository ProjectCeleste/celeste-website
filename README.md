# project-celeste

> The main website for the Celeste Age of Empires Online Fan Project

Built with [Nuxt 4](https://nuxt.com), Vue 3, TypeScript and [Bulma 0.9](https://bulma.io), and deployed as a static site.

## Setup

Requires the Node.js version in `.nvmrc` or newer.

```bash
# install dependencies
npm install

# serve with hot reload at localhost:3000
npm run dev

# generate the static site into .output/public
# BASE_URL is used for the social media tags
BASE_URL=https://www.projectceleste.com npm run generate

# serve the generated site locally
npm run preview

# check code
npm run lint
npm run typecheck
```

## Deployment

- Pushing to `develop` deploys to staging.
- Pushing to `master` deploys to production.
