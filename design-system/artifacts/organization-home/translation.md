# Translation and verification

The user approved an organization-first homepage and instructed implementation. This direct correction is the selected direction.

Canonical source: `src/pages/index.html`. Scoped presentation: `assets/home.css`, layered over existing tokens and controls. Home footer copy: `src/pages.json`. Added stories for purpose/origin, care and experience comparison. Existing event pages remain unchanged.

Resolved review findings: event-led hero removed; both experiences expose comparable facts; founders precede contextual work testimonials; end-to-end care and WhatsApp continuity are explicit. Partner logos remain in a compact strip. Mobile photo caption is below the image to keep Seema visible.

Browser validation: 360, 768 and 1440 CSS pixels, Chromium. After awaiting lazy image decoding, no broken images or horizontal document overflow. Desktop and mobile renders inspected. Keyboard skip link, hero section anchor, Pause & Play navigation and mobile menu checked. Structural checks cover seven pages and 23 stories. External WhatsApp/form services were not exercised. This is not a complete WCAG audit.

Reproduce optional browser evidence in the prepared environment: start the local server on 4173 and run `node design-system/artifacts/organization-home/check.cjs` (requires Playwright and Chromium). Evidence captures are not runtime dependencies.

No production deployment or remote push. No changes to the content branch.
