# Netlify deployment — approval required

## December 12 review hold

This feature branch proposes eight approved records and nineteen holds under
DECEMBER-12-APPROVAL.md. Do not merge it or redeploy production until Olivia
reviews the new PR. The existing live twenty-seven-record release is unchanged.
Use `npm run check:release` and `npm run preview` for local production testing;
neither requires the private research files. Earlier release notes below are
historical and do not override the December 12 scope.

## Current release gate (December 10, 2026)

The application has now been merged into main. The historical audit below
describes the earlier branch state, not the current release recommendation.
After Olivia approves the release PR, use `main` as the production branch,
repository root as base, and `dist` as publish directory. `netlify.toml` sets
the production-context command to `npm run check:release`. This fails clearly
until approved public records have been generated and committed. Other contexts
retain `npm run check` for development previews. No environment variable can
publish pending research. Verify the resolved Netlify production command and SHA
in the build log; remove a conflicting UI override if one exists.

Run `npm run build` and `npm run preview` to reproduce the current public view.
The public snapshot now contains all 27 listings and passes the nonempty release
gate. The user explicitly authorized merging PR #2 and publishing every listing.
See ALL-LISTINGS-RELEASE.md for the scope and visible confirmation notes. Verify
the final PR checks and live deployment. Node and npm configuration is unchanged.

No hosting connection, domain/DNS change or production publication was performed. Local development is the only preview of pending research.

## Local previews

- `npm run dev`: private research preview on 127.0.0.1. Do not expose it on a public host or tunnel. This workstation has 27 private records; another clone has none until an authorized import.
- `npm run check:release` followed by `npm run preview`: production-equivalent preview with 27 approved public records, including visible unconfirmed-information notes. This does not require private research or the original spreadsheet.

## Netlify Deploy Preview

1. Confirm hosting/account/branch arrangement with Olivia and the existing organization owner. Use the existing GitHub repository; no duplicate repositories.
2. Check the current Netlify Free plan terms and account usage. Use the Free plan only; do not select paid add-ons, seats, analytics or billing upgrades.
3. Repository connection/import may trigger an initial production deployment. Do not connect or merge to a production-connected branch without authorization. Arrange production publishing controls with the account owner before connection; if this cannot be assured, stay with local preview.
4. After authorization, configure base as repository root, build as `npm run check`, publish as `dist`, Node 24.14.1 and npm 11.11.0 from `netlify.toml`. Commit package-lock.json and use npm's lockfile installation. No credentials or environment variables are needed by the application.
5. Enable PR Deploy Previews on the approved feature branch. They use the same approved-only build as production. There is deliberately no environment switch to include pending research in public preview builds. Preview links may be public. Share only approved content and never upload source exports/reports.
6. Inspect `/`, `/scholarships`, a published `/scholarships/:id`, and a refreshed deep link. `netlify.toml` rewrites client routes to index.html. Unknown IDs show a not-found page. Validate provider links and keyboard/mobile behavior.
7. Obtain Olivia's final publication approval before production publish/merge. Record the approved SHA and decision in the shared project process. Verify the production URL after release. No DNS changes are implied.

## Budget and maintenance

Netlify's Free plan is metered; do not assume unlimited traffic, deployment usage, preview requests or team seats. The Phase 0 check recorded 300 monthly credits/one concurrent build; recheck https://www.netlify.com/pricing/ and account-specific terms before connecting. Existing/legacy accounts can differ. Do not enable paid capacity or auto-recharge. Monitor usage notifications, batch reviewed updates and agree a response if limits interrupt availability. No forms, functions, database or third-party tracking are required.

Production builds validate approved snapshots and matching content hashes even when the private research dataset is absent on Netlify. Only `dist` is deployed, not the repository or ignored local files. Deploy Previews are not a substitute for content approval. Roll back using a previously approved deploy or a reviewed revert of the public JSON **and** its matching review evidence; recheck content freshness.


## Deployment audit, November 30, 2026

Node 24.14.1 is an official Krypton LTS release dated March 24, 2026, shipped with npm 11.11.0 and Linux x64 binaries. Netlify supports released Node versions through NODE_VERSION. Exact toolchain settings now live in netlify.toml. The duplicate .nvmrc was removed to avoid conflicting selectors. The package.json Node engine is a compatibility range, not another exact version selection.

Before this change, origin/main contained .nvmrc bytes `32342e31342e310d0a`, while origin/week-2-design-data contained `32342e31342e31`. The deployment branch already had the newline fix. A malformed .nvmrc failure was not reproduced in this audit.

All 25 direct dependency declarations and their lockfile resolutions were verified against the public npm registry. Every locked Node engine accepts 24.14.1. Lockfile resolutions use the public npm registry and include optional Linux x64 Rolldown, Tailwind Oxide and Lightning CSS binaries. The existing lockfile required no regeneration. Netlify's install flags explicitly include development tools and optional native dependencies.

A fresh Git-tracked checkout with no node_modules, research exports, data/private or local environment files passed npm ci and every requested check on Windows. The private source dataset is unnecessary for public builds. Production validation continues to require matching approval decisions. Empty approved JSON is valid.

The Linux workflow uses Ubuntu 24.04, reads the exact Node/npm versions from netlify.toml, performs a fresh npm ci and runs every check, including the Netlify build command. It uses only public source and synthetic test fixtures. The workflow builds and tests without deployment credentials.

### Olivia's Netlify settings

| Setting | Value |
|---|---|
| Repository | Future-Youth-Market/Scholarship-Opportunity-Finder |
| Branch to deploy | week-2-design-data |
| Base directory | Repository root, represented by . in netlify.toml |
| Package directory | Leave unset |
| Build command | npm run check |
| Publish directory | dist |
| Node | 24.14.1 from netlify.toml |
| npm | 11.11.0 from netlify.toml |
| npm install flags | --include=dev --include=optional |
| Build image | Ubuntu 24.04 where available |
| Functions directory | Leave unset |
| Application environment variables or paid services | None required |

Enabling branch deploys does not change a project's production branch. Check the failed deploy's actual branch, commit SHA and resolved base directory. At the start of this audit, origin/main at 9437891 contained configuration files only and omitted src, scripts and data. It cannot build this application. Switching to main would require an approved merge first.

Check context-specific settings for NODE_VERSION, NPM_VERSION, NODE_ENV, NPM_FLAGS and dependency-omission settings. Use the committed versions and include build tools/native dependencies. Remove stale conflicting overrides where present. These are diagnostic checks, not confirmed account misconfigurations.

After the new commit appears on the selected branch, retry once with Netlify's cleared dependency cache. If it fails, retain the entire log from repository checkout and toolchain selection through the first error and final failure. Include the deploy URL, branch, SHA, build image, effective base/package directories, command and publish directory. Share relevant configuration values with credentials redacted.

No Netlify deploy log or account configuration was available during the repository audit, and GitHub reported no Netlify status on the inspected commit. Local/CI success cannot establish the cause of Olivia's particular failure or confirm a successful Netlify deployment.

Sources checked November 30
- Node release metadata https://nodejs.org/dist/index.json
- Netlify dependency and version selection https://docs.netlify.com/build/configure-builds/manage-dependencies/
