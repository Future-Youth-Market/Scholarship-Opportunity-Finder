# Initial public dataset approval and scope

Historical preparation notes. The authoritative approval date/reference for the
current proposal is **December 12, 2026**, as now supplied by the user; see
DECEMBER-12-APPROVAL.md. Earlier date/scope attributions below are not current
approval evidence. The proposed snapshot has eight approvals and nineteen holds.

Historical initial six-record scope. The user's subsequent explicit instruction
to publish every scholarship and merge PR #2 supersedes this scope; see
ALL-LISTINGS-RELEASE.md. All 27 entries are now included with visible limitations.

## Authorization

On December 10, 2026, the user relayed Olivia Chevalier's response after reviewing
the private research report: “Please proceed with preparing the public dataset
and completing production testing.” Her message also requests that remaining
accuracy, eligibility, and deadline warnings be flagged before deployment.

This authorizes dataset preparation and testing. It is not recorded as an
authorization to merge the PR or redeploy production. Approval attribution in
`data/reviews.json` explicitly identifies the message as relayed in project chat.
No approval was inferred from a research Last Checked date.

## Selected release scope

The first public snapshot contains six records from the reviewed corrected
export. Each has zero importer errors and warnings, matching content-bound
approval evidence, and provider-source checks. Last Checked remains the original
research date, not a fabricated new date of complete verification.

| Listing | ID | Provider source |
|---|---|---|
| GE-Reagan Foundation Scholarship Program | ge-reagan-foundation-scholarship-program-47bbdf299e | https://www.reaganfoundation.org/education/ge-reagan-foundation-scholarship |
| Jackie Robinson Foundation Scholarship | jackie-robinson-foundation-scholarship-3eed87f78d | https://jackierobinson.org/apply/ and https://jackierobinson.org/scholarship/ |
| Appalachian Region Vocational Scholarship | appalachian-region-vocational-scholarship-f25359dacb | https://bold.org/scholarships/appalachian-region-vocational-scholarship/ |
| Connex Foundation Skilled Trades Scholarship | connex-foundation-skilled-trades-scholarship-af032511e2 | https://www.connexfoundation.org/scholarship-opportunities/ |
| NFPA Fluid Power Scholarship | nfpa-fluid-power-scholarship-fcd64a0bae | https://www.nfpa.com/grantsandscholarships |
| National Eagle Scout Association Scholarship | national-eagle-scout-association-scholarship-59d333a65f | https://nesa.org/scholarships/ |

Scholarship eligibility summaries do not replace full provider requirements.
Application links may lead to the official program page from which students
start an application. Future deadlines do not guarantee an open application.

Final preparation also clarified five source-backed fields: Appalachian permits
traditional two-/four-year STEM study as well as trade school; Connex requires
at least senior/GED standing and specifies the prohibited family relationships;
NFPA requires a relevant program where fluid power is taught; NESA specifies
full-time credit load and the Eagle Board of Review cutoff. These refinements
are recorded explicitly under the authorization to prepare public data. Changed
content was reimported and assigned new matching decisions using the review CLI;
earlier content decisions remain as history. No source check date was invented.

The review CLI stores the decision date in UTC. A December 11 UTC timestamp can
correspond to the December 10 evening project-chat authorization in New York.

## Exclusions and remaining review

All 27 research records remain preserved privately. The other 21 are excluded
from this initial snapshot, not silently deleted or automatically approved.
Their record-by-record reasons, sources, IDs and hashes remain in the private
publication approval report. These include unresolved deadline wording/cycles,
aggregate eligibility, amount/currency evidence, provider restrictions, and
unavailable source pages. No `--acknowledge-warnings` override was used.

Before expanding the public set, resolve each hold and obtain content approval
for the resulting exact record. Before deploying this initial set, Olivia should
review the PR's final scope, test evidence and the private exclusions report.
