# Environment and release strategy

## Current state

The app uses Expo dynamic configuration and EAS profiles for development, QA,
stage, and production builds. GitHub Actions builds the static web app and
deploys each protected environment to a separate path on GitHub Pages. The app
uses local catalog/business data and hands checkout off to UPI and WhatsApp;
it does not process payments.

The CI and deployment workflows are checked in. GitHub repository settings
remain external: create the deployment environments, add required reviewers,
protect branches, and enable GitHub Pages as described below. GitHub Pages is
free for public repositories; this repository is currently private, so Pages
requires a paid GitHub plan unless the generated site is published from a
separate public repository. Do not make this source repository public without
reviewing and approving that visibility change. The owner has authorized making
this repository public, but the visibility change still needs to be applied in
GitHub; until Pages is enabled, `PAGES_DEPLOY_ENABLED` must remain unset and the
deployment job will be skipped.

## Recommended promotion flow

Keep changes moving in one direction through pull requests so every release is
reviewed and traceable:

```text
feature/* or fix/* -> dev -> qa -> stage -> master (production)
```

- `dev` is the integration branch and deploys to the development target.
- `qa` receives a reviewed promotion from `dev` for functional/regression
  testing.
- `stage` receives a reviewed promotion from `qa` for production-like
  acceptance and release sign-off.
- `master` is the existing production branch. Only approved releases should be
  promoted into it.

Do not promote by copying files or making environment-only source edits. Use
pull requests, require the relevant checks and approvals, and keep a record of
the release commit and deployed build. Configure branch protection and
deployment restrictions in the Git hosting provider; these settings are not
stored in this repository.

## Environment responsibilities

| Environment | Intended use | Suggested access and release |
| --- | --- | --- |
| Dev | Feature integration and developer smoke tests | Internal builds and `/<repo>/dev/` deployment |
| QA | Test scenarios, cart/checkout handoff, and regression testing | Internal builds and `/<repo>/qa/` deployment |
| Stage | Production-like acceptance and release rehearsal | Internal builds and `/<repo>/stage/` deployment |
| Production | Public customer release | Store build and GitHub Pages root deployment |

For mobile, use separate non-production app identifiers if testers need to
install dev, QA, and stage builds alongside production. Keep production signing
credentials and store submission permissions restricted. The GitHub Pages
workflow keeps development, QA, and stage deployments under separate paths and
serves production from the repository Pages root.

## Expo/EAS setup

1. Link the app to an Expo EAS project, then set the `EAS_PROJECT_ID`
   repository variable and `EXPO_TOKEN` secret in each GitHub Environment.
   Set repository variable `EAS_BUILD_ENABLED` to `true` to enable mobile
   builds after successful CI checks.
2. Use `eas.json` profiles for development, QA, stage, and production.
   Non-production profiles have distinct iOS bundle IDs and Android package
   names so they can be installed alongside production.
3. Configure the public website URL and environment paths in
   `deployment.config.json`. The workflow derives each Expo web base path and
   Pages destination from this file. Update `siteUrl` there when changing to a
   custom domain or a differently named repository; no workflow URL edits are
   needed. Configure GitHub Pages to publish the `gh-pages` branch from its
   root.
4. In **Settings → Secrets and variables → Actions → Variables**, set
   `PAGES_DEPLOY_ENABLED` to `true` as the global deployment switch. Then add
   the environment switches below, setting each to `true` only when that
   environment should deploy:

   | Variable | Branch | Pages destination |
   | --- | --- | --- |
   | `PAGES_DEPLOY_DEV_ENABLED` | `dev` | `/<repo>/dev/` |
   | `PAGES_DEPLOY_QA_ENABLED` | `qa` | `/<repo>/qa/` |
   | `PAGES_DEPLOY_STAGE_ENABLED` | `stage` | `/<repo>/stage/` |
   | `PAGES_DEPLOY_PROD_ENABLED` | `master` | `/<repo>/` |

   All switches are opt-in: unset or set a variable to `false` to skip that
   environment's Pages deployment. Turning `PAGES_DEPLOY_ENABLED` off pauses
   deployments for every environment without changing the individual switches.
   The workflow still runs its quality checks on pushes and pull requests.
   `EAS_BUILD_ENABLED` is a separate global switch for creating EAS mobile
   builds; it does not control Pages deployments.
5. Configure the GitHub Environments `development`, `qa`, `staging`, and
   `production`. Add required reviewers to `staging` and `production`, and
   restrict each environment to its corresponding branch.
6. Protect `dev`, `qa`, `stage`, and `master`: require pull requests, at least
   one approval, and the `Build and deploy / quality` check; dismiss stale
   approvals and require conversation resolution. Disable direct pushes and
   force pushes.
7. Store signing credentials and any future server secrets in their provider.
   Never commit signing keys, store credentials, tokens, or private API keys.
8. Record the version, commit SHA, and build identifier for each release.
   Production builds are created by EAS but are not automatically submitted to
   app stores; store submission credentials and a separate release approval
   process are required before enabling that step.

Do not add `EXPO_PUBLIC_*` values for secrets: these variables are embedded in
the client bundle and are visible to users. Use them only for non-sensitive
client configuration. Keep `.env` files local and untracked; document required
variable names in a sanitized example file if runtime configuration is later
added.

## Promotion checklist

- [ ] Pull request targets the next branch in the promotion flow.
- [ ] Typecheck and required platform/export checks pass.
- [ ] QA/regression results and known limitations are recorded.
- [ ] Stage approval is recorded before production promotion.
- [ ] Production build uses the approved release commit, production profile,
      application identifiers, and provider credentials.
- [ ] Release version, commit SHA, and rollback/recovery owner are recorded.

## Initial scope

Create the `dev`, `qa`, and `stage` branches from `master` if they do not
already exist. Configure the GitHub environments and branch protection rules
before merging deployment workflow changes; repository settings cannot be
enforced by files in the repository. EAS project linking, Apple/Google store
accounts, signing credentials, and store records also require owner action.
