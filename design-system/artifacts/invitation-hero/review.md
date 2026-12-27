# Invitation-led hero

User selected the proposed invitation-led opening: “A little out of the ordinary,” offset founder portraits, Explore experiences and Meet the people behind it. Implemented locally in src/pages/index.html and assets/home.css.

Baseline retained as before-source.html, before-home.css, baseline.json and before-desktop.png. Previous implementation also remains in commit 0750e19. This revision changes only the hero; organization story, events, testimonials and community sections are preserved.

Review: smaller portrait pair introduces the people behind the organization rather than making a destination or event the identity. Mobile stacks text and portraits; both faces and both links remain visible without overlap.

Verification: Chromium at 360/768/1440 CSS pixels; no horizontal overflow, both portraits decode successfully, both hero anchors reach their intended sections. Desktop and mobile screenshots inspected. Seven-page / 23-story structural checks passed. No external service or full accessibility audit performed.

No push or deployment. The original and revised versions are available for comparison in evidence/.
