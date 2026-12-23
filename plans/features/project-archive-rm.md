# Projects archive roadmap

**Updated 2026-12-22** · Phase 4 is next · [Archive spec](../../specs/features/project-archive.md) · [Projects.tsx](../../src/routes/Projects.tsx)

## 1. Purpose

Enable visitors to find a project, open its detail page and return to the collection. Keep the existing card design and work with local data.

## 2. Guiding decisions

Search comes first, then a single active category, then combined results and reset. Technology-specific controls remain optional. No backend or Markdown indexing is needed.

## 3. Current state

The archive renders all 15 catalog entries. The search input and five category buttons are disabled. The footer always prints the full count. There is no empty state. Search and category work can proceed while historical claims are checked.

## 4. Phase 1 — Audit and establish the baseline

- [x] Trace the shared data import, disabled controls, card links, technology tags and footer count. The local production build passes.
- [ ] Capture representative desktop and mobile views before changing the controls. Decide whether numbering and artwork should follow each project's original index when filtering.

## 5. Phase 2 — Verify the inventory

- [x] Count 15 unique slugs, nine category strings, four featured entries, two public repository URLs and 13 private records.
- [ ] Review titles, dates, technologies, status, descriptions and links against project sources. Verify benchmarks and publication rights before launch.
- [ ] Reconcile the category labels. For example, the Backend button needs to account for “Backend · Systems”. Five catalog entries fall outside the four named buttons. Keep all projects discoverable.

## 6. Phase 3 — Shared data

- [x] Use [projects.json](../../src/data/projects.json) through [projects.ts](../../src/data/projects.ts) on Home, Projects and ProjectDetail. Keep optional metadata in [Project](../../src/data/project.types.ts).
- [x] Verify unique slugs, populated core fields and the correspondence between public status and repository URLs for this snapshot.
- [ ] Recheck these invariants when adding entries. The TypeScript assertion on imported JSON does not validate catalog contents at runtime.

## 7. Phase 4 — Implement Search

**Goal:** Make the existing search control functional without disrupting the current layout.

### Tasks

- [x] Use title, description and technologies as the minimum searchable fields.
- [ ] Implement case-insensitive matching.
- [ ] Search project titles, summaries, and technologies.
- [ ] Decide whether category names should also match search queries.
- [ ] Connect the search input to the displayed project collection.
- [ ] Ensure results update without a full page reload.
- [ ] Ensure clearing the search restores the collection permitted by active filters.
- [ ] Provide a clear and accessible label for the search control.
- [ ] Provide a useful empty state when no projects match.
- [ ] Preserve the existing visual treatment of the search field.
- [ ] Verify keyboard interaction and narrow-screen behavior.

### Acceptance Criteria

- [ ] Searching for a project title returns relevant projects.
- [ ] Searching for a technology returns projects associated with it.
- [ ] Search is case-insensitive.
- [ ] Partial queries work as expected.
- [ ] Search and category filters work together.
- [ ] Clearing the query restores the appropriate collection.
- [ ] No-match searches produce a helpful message and recovery path.
- [ ] Search works without a backend or external service.
- [ ] The existing design remains visually consistent.

### Search checks using the current catalog

| Input | Expected behavior |
|---|---|
| Empty or whitespace only | All 15 entries with no category selected |
| `cAnVaS` | Canvas-Lite by partial title |
| `grpc` | Includes Raft Key-Value Store through its technology list |
| `zz-no-match` | Zero results, a clear message and a way to reset |
| `FastAPI` with Machine learning | No matches. Clearing the category reveals Canvas-Lite |

## 8. Phase 5 — Implement Category Filters

**Goal:** Complete the existing category-filter interface using meaningful categories derived from the project inventory.

### Tasks

- [ ] Review the actual project categories and consolidate inconsistent labels.
- [ ] Determine whether the existing category controls can be reused.
- [ ] Implement filtering against project category metadata.
- [ ] Make the active category visually apparent.
- [x] Start with one active category and an All projects reset.
- [ ] Ensure category filtering composes correctly with search.
- [ ] Provide a straightforward way to return to all categories.
- [ ] Ensure the interface does not display categories without matching projects.
- [ ] Provide accessible control names and states.
- [ ] Preserve the current filter-control styling wherever possible.

### Decision: Single or Multiple Categories

Start with the simplest behavior that fits the existing interface. A single active category is sufficient unless the design or project inventory establishes a clear need for multi-select filtering.

Do not add complex filter interactions merely for technical sophistication.

### Acceptance Criteria

- [ ] Selecting a category displays the appropriate projects.
- [ ] The active category is visually clear.
- [ ] Search and category filters compose correctly.
- [ ] Clearing the category restores all projects permitted by the search query.
- [ ] Every displayed category corresponds to available project data.
- [ ] Empty results are handled gracefully.
- [ ] The existing layout and interaction style are preserved.

## 9. Phase 6 — Evaluate Technology Filters and Results Information

**Goal:** Decide whether additional controls improve the archive enough to justify their complexity.

This phase is deliberately conditional. The specification permits technology filters but does not require them if the collection is too small or the interface would become unnecessarily complicated.

### Tasks

- [ ] Evaluate the size and diversity of the verified project inventory.
- [ ] Determine whether technology filtering adds meaningful value beyond search.
- [ ] Keep the existing footer count synchronized with visible cards, including zero and singular results.
- [ ] Assess whether displaying project status improves browsing.
- [ ] Confirm that additional controls can fit the existing design on mobile.
- [ ] Document the decision to implement or defer each optional capability.

### If Technology Filters Are Justified

- [ ] Implement technology filtering using the shared metadata.
- [ ] Define how technology filtering interacts with category filters and search.
- [ ] Make active technology selections visible.
- [ ] Provide a clear way to remove selections.
- [ ] Validate the behavior against projects with multiple technologies.

### Acceptance Criteria

- [ ] The technology-filter decision is documented.
- [ ] Any implemented technology filter works correctly with search and categories.
- [ ] Any displayed result count is accurate.
- [ ] Any displayed status is verified and consistently represented.
- [ ] No unnecessary complexity has been added solely to increase feature count.

## 10. Phase 7 — Integrate with Project Details and Homepage

**Goal:** Ensure the archive is part of a coherent three-page project experience.

This phase may overlap with implementation of the Project Details and Homepage roadmaps.

### Tasks

- [x] Coordinate shared metadata and slug conventions with `plans/features/project-details-rm.md`.
- [ ] Ensure every published project intended to have a detail page resolves to the correct route.
- [x] Ensure project detail pages use the same titles and shared metadata as the archive.
- [x] Coordinate featured-project selection with `plans/features/homepage-rm.md`.
- [ ] Ensure homepage project summaries do not contradict archive summaries.
- [ ] Verify navigation from the homepage to the archive.
- [ ] Verify navigation from the archive to project details.
- [ ] Verify the return path from detail pages to the archive.
- [x] Handle unknown project slugs through the Project Details feature's not-found behavior.

### Acceptance Criteria

- [ ] Shared project metadata is consistent across all three experiences.
- [ ] All intended archive-to-detail links work.
- [x] Homepage featured projects correspond to valid shared project records.
- [x] The archive does not maintain conflicting duplicate project descriptions.
- [ ] Navigation between the three experiences is reliable.

## 11. Phase 8 — Responsive, Accessibility, and Regression Validation

**Goal:** Verify that functional improvements preserve the existing visual quality and usability.

### Tasks

- [ ] Compare the updated archive against the original visual baseline.
- [ ] Verify desktop layout and project-card spacing.
- [ ] Verify tablet and mobile layouts.
- [ ] Check long project titles and descriptions.
- [ ] Check project entries with missing optional metadata.
- [ ] Verify keyboard navigation through search, filters, and project links.
- [ ] Verify visible focus states and accessible control names.
- [ ] Verify active filter states are communicated accessibly.
- [ ] Verify the empty state at narrow viewport widths.
- [ ] Verify internal and external links.
- [ ] Run the production build.
- [ ] Fix regressions introduced by the archive implementation.
- [ ] Record any unrelated pre-existing defects separately rather than expanding the scope.

### Acceptance Criteria

- [ ] The archive remains visually consistent with the approved baseline.
- [ ] No critical layout defects occur at representative viewport widths.
- [ ] Search, filters, and navigation are keyboard accessible.
- [ ] Empty and filtered states remain usable.
- [ ] No known critical rendering or runtime regressions remain.
- [ ] The production build succeeds.

## 12. Phase 9 — Final Acceptance Review

**Goal:** Confirm that the completed archive meets its feature specification.

### Final Checklist

- [ ] Project inventory reviewed and published entries verified.
- [x] Shared project data implemented.
- [ ] Project cards render consistently.
- [ ] Search works as specified.
- [ ] Category filters work as specified.
- [ ] Optional technology filters evaluated and implemented or deliberately deferred.
- [ ] Empty states and clearing controls work.
- [ ] Navigation to and from project detail pages works.
- [x] Homepage and archive use consistent shared metadata.
- [ ] Existing visual identity is preserved.
- [ ] Responsive and accessibility checks completed.
- [ ] Production build passes.
- [ ] Remaining noncritical limitations documented.

**Completion rule:** The archive is complete when its accepted requirements are verified, not merely when the page renders or the build passes.
