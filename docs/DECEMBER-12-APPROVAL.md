# Reviewed publication scope — December 12, 2026

## Authority and release boundary

The user supplied Olivia Chevalier's approval dated December 12, 2026:

> Hey Aayush! I’ve reviewed the report, and everything looks good based on the research Avanthi provided (Im assuming it’s his listings) I’m happy to move forward with getting the Scholarship Opportunity Finder up and running. Please proceed with preparing the public dataset and completing production testing. If there are any remaining warnings that could affect scholarship accuracy, eligibility, or deadlines, please flag those before deployment. I’d like to get this launched as soon as possible. Thank you!

This is the approval reference for accurate records covered by the reviewed
report. The accompanying user instruction explicitly accepts **no outstanding
warnings**, requires holds for unresolved issues, and requires a PR for Olivia's
final review before merging or redeploying. This supersedes the earlier
all-listings instruction and warning waivers **on this proposed release branch**.
The existing production site is not changed by this work.

## Provenance

The original local XLSM matches the file downloaded through authorized Drive
access byte-for-byte:

`de624036fb8fab97e2885c4a9c6c610191b06e8e171c7874132f44f4c809516f`

Source: the team's [research workbook](https://drive.google.com/file/d/1SJ6gF3Ov_WOYNUae25j2DvUm5X_wg3wz/view)
in the research folder. The adjacent [Week 1 research document credited to Avanthi](https://docs.google.com/document/d/1f7BlUmZzpI3yT6cTjeswiFQqS-JQy3eCgJu-uT1Pfzk/edit)
matches the original GE-Reagan example. All 27 current program identities were
reconciled to the original worksheet rows, allowing documented spelling/accent
corrections. Every original research Last Checked date is preserved. Macros were
not executed. This confirms the team-source provenance; it does not assert that
Excel metadata independently identifies the author of each cell.

The exact 27 IDs in the existing private report were captured before editing.
No record outside that set is approved. Detailed row mappings, correction logs
and the earlier report remain private under ignored reports/data directories.

## Eight approved IDs

| Scholarship | Exact approved ID | Official source |
|---|---|---|
| GE-Reagan Foundation Scholarship Program | ge-reagan-foundation-scholarship-program-47bbdf299e | https://www.reaganfoundation.org/education/ge-reagan-foundation-scholarship |
| Taco Bell Live Más Scholarship | taco-bell-live-mas-scholarship-53f097262d | https://tacobellfoundation.org/live-mas-scholarship/eligibilityfaq/ |
| Jackie Robinson Foundation Scholarship | jackie-robinson-foundation-scholarship-3eed87f78d | https://jackierobinson.org/apply/ and https://jackierobinson.org/scholarship/ |
| Appalachian Region Vocational Scholarship | appalachian-region-vocational-scholarship-f25359dacb | https://bold.org/scholarships/appalachian-region-vocational-scholarship/ |
| Connex Foundation Skilled Trades Scholarship | connex-foundation-skilled-trades-scholarship-af032511e2 | https://www.connexfoundation.org/scholarship-opportunities/ |
| NFPA Fluid Power Scholarship | nfpa-fluid-power-scholarship-fcd64a0bae | https://www.nfpa.com/grantsandscholarships |
| National Eagle Scout Association Scholarship | national-eagle-scout-association-scholarship-59d333a65f | https://nesa.org/scholarships/ |
| Pronto Network Scholarship | pronto-network-scholarship-d234f3fe78 | https://automotivescholarships.com/scholarships/pronto |

The eight selected records have zero importer errors/warnings and no identified
unresolved accuracy/eligibility/deadline issue in this review. Provider facts and
current cycles were rechecked. All decisions name **Olivia Chevalier** and cite
her **December 12, 2026** message. The hash is computed after any correction.

Taco Bell's destination is now the actual official program entry page, which
links to its application. Its [current terms](https://tacobellfoundation.org/wp-content/uploads/2027_Live_Mas_Scholarship_New_Applicant_TC.pdf)
confirm the award amounts, January 5 date, new-applicant eligibility, minors'
consent and separate renewal rules. Using the official program entry point
resolves the cross-domain flag without adding an allowlist, suppressing the
validator or passing `--acknowledge-warnings`.

Pronto's provider page confirms the amount, date, employee relationship,
full-time enrollment, sponsor selection and separate vetting form. Its remaining
note describes required steps, not an unverified eligibility claim.

## Nineteen held records

All other reviewed records are `needs-correction`, excluded from the generated
public snapshot and preserved in private research. Seven have unknown,
program-specific or conflicting deadline warnings: Optimist, both Fisher House
programs, Horatio Alger, SWE, Bumper to Bumper and Greater Hartford. Twelve
others need content verification even though their structural validation passes:
Breanna Coleman, Technology Addiction, Elks Legacy, Davidson, TheDream.US, ACB,
AWS National, AWS District, UAF, Money Fit, Bow Seat and Blue Grass.

The current private approval report lists every held ID/hash and its specific
issue. Examples include missing award/currency confirmation, platform rules,
program-level versus individual eligibility, immigration criteria, funding
cycles and inaccessible official pages. Absence of a schema warning is not
evidence that these questions are resolved. No warning acceptance is inferred.

Earlier blanket approval decisions are retired on this branch; Git history and
a private backup preserve their audit trail. The current review file is rebuilt
through the existing review CLI: eight approvals and nineteen technical holds.
The publication script then generates the public JSON. No records are manually
inserted into public JSON and no approval checks are disabled.

## Executed production verification

On December 12, 2026, using Node **24.14.1** and npm **11.11.0**:

- `npm ci`: 258 packages installed, zero audit vulnerabilities.
- `npm run check:release`: nonempty release gate, public-data validation,
  TypeScript, ESLint, **37 tests in four files**, and production build passed.
- Repeated clean installation and the full release command in a tracked-file
  snapshot with **no private research file or source spreadsheet**: passed.
- Browser-tested both production builds using `npm run preview`, including the
  clean snapshot. Eight directory records, three homepage cards and the correct
  total count; search, location/age/award filters, all four sorting options,
  empty/invalid states and keyboard skip link passed.
- All eight detail routes, including direct loads and refreshes, passed at
  **375px, 768px and 1440px** (24 detail-page checks per build). Provider names,
  award text, research dates and official/application link destinations matched
  the public snapshot. No horizontal overflow or browser console errors.
- Built assets exclude all nineteen held records and reviewer/decision notes.
  No private-preview banner or review badge appears in production.

Local evidence is intentionally ignored by Git:
`reports/december12-production-browser-results.json` and
`reports/december12-production-{home,directory}-{375,768,1440}.png`.
These screenshots were regenerated against the clean snapshot's production
preview. Destination URLs were checked against provider sources; browser tests
did not submit scholarship applications or claim to test providers' forms.

Outstanding warnings: **14 importer messages on seven held records** (two
messages per unknown/imprecise deadline), plus the content-review issues on the
other twelve held records. **Zero warnings in the eight-record public set.**
The production website has not been redeployed. Linux CI and Netlify checks
must be reviewed on the PR; local Windows results are not a claim of a completed
Netlify production deployment.
