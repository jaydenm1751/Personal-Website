# Project detail intro redesign

Use Canvas-Lite to test a compact intro that gives readers the context they need before the technical writeup.

## Layout

- On desktop, put the category, title, and one-sentence summary on the left and a compact facts panel on the right. Stack the panel below the summary on narrow screens.
- Use a definition list with subtle row dividers for the facts panel.
- Put the GitHub link below the panel when the project has a public repository URL.

## Facts panel

| Field | What to show |
|---|---|
| Date | The project date or date range from the catalog. |
| Project type | The context in which the work was done, such as personal work or graduate coursework. |
| Scope | A short description of what the project covers. For Canvas-Lite, use “Backend API, relational database, and role-based access.” |
| Stack | The existing technology list from the catalog. |
| My role | Use “Solo developer” for solo projects. For team projects, describe the specific work you contributed. |
| Result | An optional outcome. Use a measured result with its comparison baseline where available. A concrete qualitative outcome also works, such as “Working course and enrollment API with role-based permissions” for Canvas-Lite. Omit the row if it would repeat the scope. |

## Implementation

- [ ] Add optional fields for project type, scope, role, and result to the shared project catalog. Reuse the existing date, technologies, summary, and repository URL.
- [ ] Fill in the Canvas-Lite metadata and confirm its project type and your role before publishing those fields.
- [ ] Render the panel in `ProjectIntro` and omit rows without values. Keep the intro summary brief so the Markdown overview can provide the technical detail.
- [ ] Check Canvas-Lite and a project with only the existing metadata at desktop and mobile widths.

See the [Project Details roadmap](project-details-rm.md#8-phase-5--define-the-page-template-and-visual-structure) for the table of contents and writeup layout.
