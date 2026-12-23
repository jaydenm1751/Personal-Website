# Project detail intro redesign

**Completed 2026-12-22** · [Project details roadmap](project-details-rm.md) · [Intro component](../../src/components/projects/ProjectIntro.tsx) · [Styles](../../src/styles/project-detail.css)

## Final layout

At an available content width of 36rem or more, show the category, title and one-sentence summary on the left and a definition list on the right. At narrower widths, stack the facts below the intro. Measure the content column because the sticky contents sidebar takes up part of the viewport.

The final GitHub link sits **under the summary**, centered horizontally and vertically in the space left by the taller facts column. It appears only for a public project with a repository URL. Keep the GitHub and external-link icons decorative.

## Facts in display order

| Label | Catalog value | Display rule |
|---|---|---|
| Date | `date` | Preserve the date or date range |
| Project type | `projectType` | Use the verified context of the work |
| Scope | `scope` | Summarize what the project covers |
| Stack | `technologies` | Join the existing list with commas |
| My role | `role` | Identify personal responsibility, including on team projects |
| Result | `result` | Prefer a concrete outcome. Include a comparison baseline for measured gains |

## Completed checks

- [x] Add optional flat fields for project type, scope, role and result to the shared Project type.
- [x] Record Canvas-Lite as Personal Project and Sole Developer using the owner's catalog edits.
- [x] Render each available fact independently, with subtle dividers and no empty panel.
- [x] Check Canvas-Lite and Raft Key-Value Store at six widths. Verify the public link placement and its absence on the private project.
