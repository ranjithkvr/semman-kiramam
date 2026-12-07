# Engineering guide

## Project at a glance

This is an Expo / React Native application using Expo Router and TypeScript.
The Git repository root is this directory. Expo app identities and EAS build
profiles are selected by `APP_ENV`; GitHub Actions validates pull requests and
deploys the web app to environment-specific GitHub Pages paths.

## Repository map

| Path | Responsibility |
| --- | --- |
| `src/app/` | Expo Router screens and root layout |
| `src/components/` | Reusable UI components |
| `src/context/` | Shared state, including the persisted cart |
| `src/data/` | Product catalog, FAQs, and business details |
| `src/theme/` | Shared visual tokens |
| `src/utils/` | Formatting and external-link helpers |
| `app.config.js`, `eas.json` | Environment-specific app identities and build profiles |
| `.github/workflows/ci-deploy.yml` | Pull request checks and gated web deployment |
| `assets/` | App icons, fonts, and local images |
| `public/website/` | Bundled static homepage used by the web route |
| `scripts/sync-web-home.mjs` | Optional sync from a companion website checkout |

The sync script looks for website source files in the parent directory of this
repository. Those files are not tracked in this repository. When they are
available, keep `public/website/` in sync by using the existing npm scripts;
when absent, the script intentionally retains the bundled homepage.

## Local development

Use Node.js 22.13 or newer. From this directory:

```bash
npm ci
npm start
```

Useful commands:

```bash
npm run typecheck
npm run check:config
npm run web
npm run export:web
npm run prepare:pages
npm run build:dev
npm run build:qa
npm run build:stage
npm run build:production
```

`npm start`, `npm run web`, and `npm run export:web` run the website sync first.
The web export writes to Expo's generated `dist/` directory, which is ignored
by Git.

Set `APP_ENV` to `development`, `qa`, `staging`, or `production` to select the
Expo app identity. `.env.example` documents the local default; copy it to
`.env` for local work. EAS profiles set this value for cloud builds.

## Implementation conventions

- Add screens under `src/app/` and use Expo Router for navigation.
- Keep shared UI, data, and utilities outside `src/app/`.
- Keep catalog and public business details in their existing `src/data/`
  modules; do not duplicate them in screens.
- Configure Expo/native behavior in `app.json` or an Expo config plugin. Native
  project directories are generated and should not be edited by hand.
- Prefer existing Expo-compatible dependencies and verify SDK compatibility
  before adding native modules.
- Keep payment and contact flows aligned with the current app: checkout hands
  off to UPI or WhatsApp and does not process payments in the app.

## Pull requests and checks

Before requesting review, run `npm run check:config`, `npm run typecheck`, and
`npm run export:web`. GitHub Actions runs these checks for pull requests and
deploys pushes to protected environment branches. Configure branch protection
and deployment reviewers in GitHub; see
[environment and release strategy](docs/environments.md).

## Configuration and sensitive values

`src/data/business.ts` contains client-visible business/contact and payment
details. Anything bundled into a client app can be extracted; do not put API
secrets, signing credentials, or private keys in source code or `EXPO_PUBLIC_*`
variables. If a backend or environment-specific endpoint is introduced, add
the configuration intentionally, store secrets in the deployment provider,
and keep local `.env` files out of version control.
