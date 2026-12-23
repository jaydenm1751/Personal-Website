# Homepage roadmap

**Updated 2026-12-22** · In progress · [Homepage spec](../../specs/features/homepage.md) · [Home.tsx](../../src/routes/Home.tsx)

## Current implementation

- [x] Provide the homepage hero, geometric illustration, About preview, highlighted work and contact section.
- [x] Link to `/about` and `/projects` and provide local anchors for Home, About, work and contact.
- [x] Read featured entries in catalog order. Use `highlightDescription` when present and fall back to `description`.
- [x] Distinguish public GitHub links from private repository notices. Provide email, GitHub, LinkedIn and Instagram links.

## Next changes

- [ ] Link each featured title to `/projects/${project.slug}`, including private projects. Keep the external repository action separate and avoid nested links.
- [ ] Verify the hero, biography, availability and professional links against current information. Check whether the private-project invitation accurately reflects what can be shared.
- [ ] Review featured descriptions against the catalog and supporting material. Verify the CUDA speedup, baseline and test conditions before release.
- [ ] Coordinate [resume and contact access](about-contact-rm.md) with About. Keep the current hero and section hierarchy unless testing identifies a problem.

## Acceptance review

- [ ] Walk through each header, hero, project, contact and footer link. Check section targets, browser back, the archive and the full About page.
- [ ] Review short and long titles, illustration sizing, navigation wrapping, ticker motion and text contrast on desktop, tablet and mobile.
- [ ] Test keyboard order, focus, accessible names, reduced motion and zoom. Confirm decorative elements do not distract screen readers.
- [ ] Check loading, layout shifts, console errors and broken assets. Run the production build after changes and review the [acceptance criteria](../../specs/features/homepage.md#11-acceptance-criteria).
