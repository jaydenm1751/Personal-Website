# Personal website roadmap

**Updated 2026-12-22** · Phase 4, core website experiences · Baseline `cc73f5f`

**Next up is [archive search](features/project-archive-rm.md#7-phase-4--implement-search).** The current Canvas-Lite writeup is sufficient for the MVP. More writing can wait until visitors can search and filter the archive.

## Where the site stands

| Experience | In place | Remaining work |
|---|---|---|
| [Homepage](features/homepage-rm.md) | Hero, About preview, four featured projects, email and profile links | Link each highlight to its internal detail page, verify claims and destinations |
| [Projects archive](features/project-archive-rm.md) | 15 cards from the shared catalog, detail links, total count | Enable search, then categories, combined results and reset |
| [Project details](features/project-details-rm.md) | Reusable intro, optional Markdown, sticky contents, missing-project view | Review the other 14 intro-only entries and add evidence-backed writeups where useful |
| [About and contact](features/about-contact-rm.md) | Background, interests and homepage email link | Confirm contact method, verify profiles and provide a resume |
| [Shared design](../specs/design-system-spec.md) | Light palette, typography, responsive layouts and focus treatments | Check consistency, accessibility and performance across routes |

## Delivery sequence

1. **Baseline and requirements, phases 1–2.** The [constitution](../constitution/constitution.md), [product spec](../specs/product-spec.md) and feature specs define the MVP. Revisit a decision when content or user needs change.
2. **Shared foundation, phase 3.** React, TypeScript, Vite and React Router support the current routes. Home, archive and detail pages read one [catalog](../src/data/projects.json). Keep slug and field changes coordinated across all three.
3. **Core experiences, phase 4, in progress.** Finish archive discovery, review remaining project content, connect homepage highlights and finish About, resume and contact.
4. **Launch validation, phase 5.** Complete the checks below after feature work. A successful build alone cannot establish launch readiness.
5. **Personal extensions, phase 6.** Revisit travel, study abroad and photography after the core site is stable. These are outside the MVP.

## Launch checklist

- [ ] Follow Home → Projects → detail → archive on desktop and mobile. Check direct loads, refresh, browser history, unknown project and unknown route on the deployed host.
- [ ] Test keyboard order, visible focus, contrast, reduced motion, image alternatives, zoom and long content. Review asset sizes and loading on a slow connection.
- [ ] Verify public claims, project evidence, privacy of private work, resume, profile and repository links.
- [ ] Verify the homepage email link and confirm the intended contact path from About. Its prototype form is commented out in the current working tree.
- [ ] Review Cloudflare Pages Functions, D1 configuration, migrations and logging choices. Verify navigation and contact still work if analytics fails.
- [ ] Run `npm run build` on the release revision and verify the deployed site against the [product success criteria](../specs/product-spec.md#11-definition-of-success).

## Evidence and maintenance

On 2026-12-22 the local production build passed. Catalog checks found 15 unique slugs, four featured entries and two public repository URLs. All nine image paths in the Canvas-Lite writeup resolved locally. These checks cover local files and compilation only. External destinations, deployment and complete accessibility review remain open.

Keep expected behavior in `specs/` and execution tasks in `plans/features/`. Update this overview when the next milestone, scope or a launch blocker changes. Mark a check complete only for the outcome actually verified.
