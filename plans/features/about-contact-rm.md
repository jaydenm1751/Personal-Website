# About, resume and contact roadmap

**Updated 2026-12-22** · Launch issues open · [Specification](../../specs/features/about-contact.md)

## Current behavior

- [x] Provide background, current interests and personal context at [About](../../src/routes/About.tsx).
- [x] Offer direct email and profile links in the [homepage contact section](../../src/routes/Home.tsx).

## Required before launch

- [ ] Verify biography, current focus, contact address and intended professional profiles. Confirm the homepage preview and About page agree.
- [ ] Choose direct email or a working form for About. The form is commented out in the current working tree. Its handler logs interaction metadata and would display success without delivering the message. Retire unused code if email alone is chosen.
- [ ] If restoring the form, discard the commented no-phone link that opens an unrelated YouTube channel, review whether a phone number is needed and provide honest, accessible controls.
- [ ] Obtain an approved public resume, review personal information, choose a stable destination and link it from a discoverable location. No resume path is currently exposed.
- [ ] Review logging across the client, Pages Functions and D1. Confirm the intended metadata, access, retention and any disclosure before deployment.

## Verification

- [ ] Check navigation, keyboard order, labels, focus, zoom and mobile layout. Confirm direct email opens the intended address and all profile and resume links resolve.
- [ ] If retaining the form, confirm actual receipt with test data. Exercise invalid input, unavailable service, retry and success. Check that no form values reach analytics.
- [ ] Verify that failed logging requests do not prevent navigation or contact. Rebuild and repeat core checks on the deployed site.
