# Code audit — December 1, 2026

Reviewed all 54 previously tracked files on `week-2-design-data`: application,
import/review scripts, tests, configuration, documentation, and dataset files.
Generated dependency metadata was checked through a fresh installation and npm
audit. The separate, untracked `FYM-WEBSITE` repository was excluded.

## Confirmed defects corrected

- Award comparisons now handle cents and ranges without a repeated dollar sign,
  reject malformed amounts, and avoid interpreting “million” as a small award.
- Location matching uses complete words, so `U.S.` cannot match `must`.
- Conditional parental consent and alternative eligibility paths no longer
  incorrectly impose an applicant age limit.
- Invalid age and award URL parameters display accessible correction messages
  instead of silently ignoring the requested criteria.
- CSV reports retain actual source row numbers after blank lines.
- Failed atomic file replacement cleans up its temporary file.
- Shared validation rejects future last-checked dates, including published data.
- Malformed research/review JSON produces readable validation errors.
- Excel date values with milliseconds retain their time information as text.
- Patched locked cross-spawn and minimatch dependencies; clean npm audit reports
  zero known vulnerabilities. This is a point-in-time registry result.

Regression tests use synthetic records restricted to test files. Scholarship
research, approvals, public data, CSS, and the website design were not changed.

## Verification

Node 24.14.1 and npm 11.11.0:

- Fresh `npm ci`: 258 packages installed; zero reported vulnerabilities.
- `npm run check`: data validation, TypeScript, ESLint, 31 tests across three
  files, and production build passed.
- Headless Edge: homepage, directory, and details at 375, 768, and 1440px;
  no horizontal overflow or uncaught JavaScript errors. Search, sort persistence,
  keyboard skip link, missing routes, and private-file denial passed.
- Production asset scan: all 13 private research names and IDs absent.
- Public dataset remains empty pending content-bound review and publication.

## Remaining deployment blocker

`origin/main` at `267f9aa478947a1b13f2a1a269aa473d4dd36f4d` lacks the
application and scripts. A clean check fails with `MODULE_NOT_FOUND` for
`scripts/check-data.ts`. Removing `.nvmrc` cannot resolve those missing files.
Draft PR #1 contains the application; it requires review and explicit approval
before merging into the production-connected branch.

No Netlify account build logs were available, and a successful live Netlify
deployment has not been verified. Location/age controls remain conservative text
helpers, not a determination of eligibility. Structured research criteria and
team approval remain necessary before finalizing those controls.
