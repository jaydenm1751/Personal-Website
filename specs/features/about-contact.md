# About, resume and contact

**Updated 2026-12-22** · MVP requirements · [Roadmap](../../plans/features/about-contact-rm.md) · [Product spec](../product-spec.md)

## User goals

A visitor can understand Jayden's background and interests, find a current resume and professional profiles, and choose a reliable way to get in touch. The homepage offers a short introduction. The full About page at `/about` adds background, current focus and interests outside engineering.

## Expected behavior

- Keep About reachable from primary navigation. Use accurate, current copy and descriptive headings. Provide a clear path back to the site.
- Make a reviewed public resume easy to find. Label the destination and indicate a download or new context when applicable. Keep personal details appropriate for publication.
- Provide direct email or a working delivery service. The existing homepage `mailto:` link opens the visitor's email client. A separate backend is optional.
- If a form is offered, label inputs, explain required fields and use accessible validation. Report success only after a delivery service accepts the submission. Preserve input on errors and offer a retry or direct email fallback.
- A control must perform the action its label promises. Hidden controls must not send visitors to unrelated destinations.
- Keep interaction logging independent of message delivery. Exclude entered field contents from analytics and preserve contact access when logging fails.

## Acceptance criteria

A keyboard and mobile user can reach About, open the approved resume and professional profiles, and initiate contact. Test the actual destination or receipt, failure states and return navigation. The [roadmap](../../plans/features/about-contact-rm.md) records the current form and resume gaps.
