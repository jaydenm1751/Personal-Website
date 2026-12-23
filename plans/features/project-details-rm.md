# Project details roadmap

**Updated 2026-12-22** · Template implemented, content review ongoing · [Detail spec](../../specs/features/project-details.md)

## Completed milestones

- [x] Use Canvas-Lite as the reference for a quick overview followed by optional technical depth. The owner considers the current writeup sufficient for the MVP.
- [x] Resolve `/projects/:slug` against the shared catalog. Keep the archive return link and the unknown-project recovery view.
- [x] Separate shared metadata from long-form Markdown. A known project without Markdown still gets its intro.
- [x] Implement the [intro redesign](project-intro.md), with optional facts and a public repository link under the summary.
- [x] Generate the contents list from level-two headings, share IDs with the rendered article and keep the sidebar sticky beside the intro and writeup. Stack it on narrow screens.
- [x] Check Canvas-Lite and Raft at 320, 390, 768, 1024, 1280 and 1440px during intro development. The earlier sidebar checks covered scrolling and all 11 Canvas-Lite heading targets.

## Remaining content

The [catalog](../../src/data/projects.json) contains 15 projects. [Canvas-Lite](../../src/content/projects/canvas-lite.md) is the only long-form page. A summary-only route is functional, but each project's coverage still needs editorial review.

- [ ] After archive discovery, review the other featured entries first. Raft Key-Value Store, CUDA K-Means and World Cup Outcome Predictor are the suggested order.
- [ ] Review the 11 other entries for scope, evidence and appropriate depth. Record which deserve longer writeups and where source material is missing.
- [ ] For each project, consult available source code, reports, documentation or reliable recollection. Confirm dates, collaborators, individual contribution, access restrictions and outcomes. Preserve benchmark conditions and avoid exposing private material.
- [ ] Update the catalog first. Add `src/content/projects/<slug>.md` for substantive explanation. Use the intro for the short summary and the body for decisions, limitations and evidence. Add diagrams or screenshots only when helpful.
- [ ] Check repository destinations, supporting links, image alternatives and public permissions before publication.

## Template and validation

- [ ] Exercise every catalog route, unknown slugs, direct loads, refresh and archive return. Check the no-Markdown and no-heading cases.
- [ ] Use distinct, plain-text H2 headings with unique generated IDs. Test repeated headings, inline formatting and punctuation before relying on them. The current text lookup can produce duplicate or missing anchors.
- [ ] Check TOC keyboard focus, anchor positions, scrolling on short displays, mobile stacking, zoom, wide diagrams and code overflow with each new writeup.
- [ ] Recheck the production build and [feature acceptance criteria](../../specs/features/project-details.md#13-acceptance-criteria) before closing the whole workstream.

The next site task is [archive search](project-archive-rm.md#7-phase-4--implement-search). No additional Canvas-Lite sections are planned.
