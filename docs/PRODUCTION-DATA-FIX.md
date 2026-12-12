# Production data investigation — December 10, 2026

## Superseding review — December 12, 2026

The current feature branch proposes eight approved records and nineteen held
records under Olivia's December 12 message; no validation warnings are accepted.
See DECEMBER-12-APPROVAL.md. Earlier all-record publication was a separate release
and is not approval authority for the held records on this proposal. No merge or
production redeployment is part of this review task. Historical findings follow.

## Current status: all 27 records prepared for the authorized release

The user explicitly instructed merging PR #2 and putting every scholarship on
the website. All 27 entries are generated using content-bound decisions. Known
uncertainties are disclosed on cards and details; seven precise deadlines are
absent and never sort as upcoming. The prior six-record limit is superseded.
See ALL-LISTINGS-RELEASE.md for authorization, accepted warning classes and
limitations. No research Last Checked date was invented.

Release checks pass with 37 tests. Production browser tests cover all 27 entries
and 81 width-specific detail-page/refresh checks at 375, 768 and 1440px, notes,
all filters/sorts, no horizontal overflow or console errors. Explicit age formats
in the expanded dataset received regression coverage. Merge and live Netlify
verification are tracked separately in the PR and final report.

## Previous six-record stage (historical)

Olivia's authorization to prepare public data and complete production testing
has now been relayed by the user. Six zero-warning records were selected,
assigned content-bound decisions through the existing CLI and generated into
the public JSON. All 27 private records remain preserved; the other 21 are held
out of this initial snapshot. See RELEASE-APPROVAL.md for scope, sources and the
distinction between dataset authorization and merge/deployment approval.

Production testing also reproduced an award-filter bug for NFPA's “Multiple
scholarships of $2,500” text. The parser now recognizes that explicit per-award
amount; a regression verifies the $2,000 and $3,000 filter boundaries without
changing source award information. The suite now contains 35 tests.

The six-record production build passed `check:release`, including validation,
TypeScript, lint, all 35 tests and compilation. Headless Edge verified real
homepage/directory counts, all six detail routes with refresh at 375/768/1440px,
names/providers, awards, check dates, official link destinations, keyword search,
location/age/award controls, all four sorts, empty/invalid states and keyboard
skip navigation. No overflow or console errors were observed. All 21 excluded
research records and reviewer/decision notes were absent from production assets.
Safe local evidence is under ignored `reports/production-approved-*.png` and
`reports/production-approved-browser-results.json`. The live Netlify site has
not been redeployed or verified by these local checks.

## Initial investigation before authorization

`main` at `df456b2` contains the application, but both the public scholarship
snapshot and content-review decisions are empty arrays. Local private research
contains 27 records. No publication approvals were found in those decisions or
the available project Research, Development, Meetings, and Final Product folders.
Do not treat a research check date or source correction as approval.

## Confirmed data flow and root cause

- Development: `virtual:fym-data` reads ignored `data/private/research.json`,
  assigns matching review states and displays a local preview banner.
- Build: the same Vite plugin reads only committed `src/data/scholarships.json`
  and validates it against `data/reviews.json`. Neither private research nor
  Excel is needed. Review decision notes/reviewer names are not embedded.
- Production preview and Netlify: serve the compiled `dist`; no runtime import
  of a spreadsheet, API, or private dataset occurs.
- The unfiltered directory uses all provided listings. Search and criteria
  operate only on explicit URL parameters. There is no hidden filter that turns
  the current public data into zero records: it already contains zero records.

The old validator checked schema and approvals for each existing record. An
empty array vacuously passed. The generator already refused to replace public
data when nothing was approved. Thus a green build was possible before content
publication had happened. This is a release-readiness gap, not a Netlify loading
failure.

## Narrow technical changes

- `validate:release` calls the existing public-data validator with
  `--require-listings`; empty data produces a descriptive LAUNCH BLOCKED error.
- `check:release` gates all normal checks. Netlify's production context uses it.
  Ordinary builds/previews retain support for empty data; no switch includes
  unapproved research in a public build.
- CI runs the same release gate after all ordinary checks. While approvals and
  a generated public snapshot are missing, that final check is expected to fail.
  Do not disable it or merge this draft as a completed launch fix.
- The homepage receives the same dataset as the directory and shows up to three
  existing scholarship cards and the full directory count when records exist.
  Existing styling, routing, filters, and detail pages are retained.
- Regression tests cover an empty launch, matching approved data, revoked or
  pending decisions, a real Vite bundle without private files, and homepage cards.
- Production-browser verification found a request for a nonexistent favicon.
  An empty data-URL icon prevents that 404 without inventing a logo or changing
  the website design.

## Private research preparation

The actual source is `data/incoming/FYM_Scholarship_Simple_Template (3).xlsm`.
It matches the previous downloaded export byte-for-byte. Macros were not run.
The original dry run found 27 records, 26 valid and one rejected HTTP URL.

A separate ignored working CSV contains 27 structurally valid records and 21
proposed field corrections supported by provider sources. The original workbook
and Last Checked dates are preserved. No records were silently discarded.
The full corrected content, old/new IDs, hashes, sources, warnings, and a reason
for holding every record are in ignored `reports/PUBLICATION-APPROVAL.md`,
`reports/research.candidate.json`, and `reports/research-corrections.json`.
Keep these reports private. Structural validity does not establish complete
content verification. Several records need further research.

Automatic approval review rejected a combined private-import/public-generation
command because publication authorization was absent. Neither working research
nor public data was overwritten by that rejected command. The validated working
CSV and candidate remain ready for authorized follow-through.

## Complete the release after content approval

1. Avanthi reviews the working copy and resolves outstanding source conflicts.
2. Olivia identifies exact record IDs/content hashes approved for public display,
   with the actual reviewer and a decision reference. Any accepted automated
   warnings need explicit documented authorization.
3. Dry-run and import the corrected export using DATA-MAINTENANCE.md. Record only
   those authorized decisions with `review:data`; never bulk-approve by default.
4. Run `generate:data`. Review public JSON additions and matching decisions.
   Keep internal review notes out of the scholarship `notes` field, which is
   public-facing. Do not commit raw sources, candidates, or reports.
5. Run `check:release` from a clean checkout without private research. Preview
   `dist`, check real record counts, every detail route, filters and official
   links, then capture production-preview evidence.
6. Update the draft PR with actual counts, approval evidence, exclusions, and
   test results. Olivia reviews and authorizes merge and redeployment.
7. Verify the actual live Netlify URL separately after deployment. A local build
   or passing CI alone does not verify the deployed site.

## Executed verification

Using isolated Node 24.14.1 and npm 11.11.0 (global Node was not changed): clean
`npm ci` installed 258 packages, with zero reported vulnerabilities. Public data
validation, TypeScript, lint, 34 tests in four files, `build`, and `check` passed.
`validate:release` exits 1 with LAUNCH BLOCKED, as required for the current zero
public records. No approval or generation step was bypassed.

The actual `npm run preview` build was tested in headless Edge at 375, 768, and
1440px: homepage/directory/not-found routes, direct route refresh, zero-record
count, search and sort persistence, no overflow, no preview banner/review badges,
and no browser console errors passed after the favicon correction. All 27 private
research names/IDs were absent from production JavaScript. Screenshots of the
empty public view are local under ignored `reports/production-empty-*.png`.

Real approved homepage cards, counts, detail pages, link destinations and all
filters against actual public records remain **blocked**, not passed. Synthetic
regressions verify those data-flow behaviors without approving real content.
No screenshot of a real published listing can truthfully be provided yet.
