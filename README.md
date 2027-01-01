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

GitHub Actions checks every pull request and deploys on push:

- **Staging** (https://staging.projectceleste.com): every push to `develop`.
- **Production** (https://www.projectceleste.com): every push to `master`.

GitHub runs the workflow files from the branch that is pushed, so changes to them must reach both branches.

It needs these under _Settings > Secrets and variables > Actions_:

| Name                                          | Kind     | Value                                                                          |
| --------------------------------------------- | -------- | ------------------------------------------------------------------------------ |
| `DEPLOY_SSH_KEY`                              | Secret   | Private SSH key, without a passphrase, that can log in as `DEPLOY_USERNAME`    |
| `DEPLOY_HOST`, `DEPLOY_USERNAME`              | Secret   | Web server address and user. Secret so that they are masked in the public logs |
| `DEPLOY_KNOWN_HOSTS`                          | Secret   | The server's host key, as printed by `ssh-keyscan -p <port> <host>`            |
| `DEPLOY_PORT`                                 | Variable | SSH port                                                                       |
| `DEPLOY_TARGET_PROD`, `DEPLOY_TARGET_STAGING` | Variable | Absolute path of the folder each site is served from                           |

The host in `DEPLOY_KNOWN_HOSTS` must be written the same way as in `DEPLOY_HOST`. Compare the key's fingerprint with the server's own before saving it.

The user must be able to write to those folders, and the server needs `rsync`.

A deploy removes everything in the folder that is not part of the site, except dotfiles at the top level, such as `.htaccess` and `.well-known`.
