# Pause & Play introduction — composition study

Status: **Exploration only; no selected winner and no production translation**

## Visitor and goal

A potential attendee should quickly understand the format, date, location and price, then know how to ask Seema for details. Compare an editorial introduction with a compact event-poster composition. This example demonstrates the ideate workflow, not a user-approved redesign.

## Baseline references

- Source: [`src/pages/experience-pause-play.html`](../../../src/pages/experience-pause-play.html), `.event-intro-section`
- Shell: [`assets/org.css`](../../../assets/org.css)
- Shared values: [`assets/tokens.css`](../../../assets/tokens.css)
- Shared components: [`src/components/header.html`](../../../src/components/header.html), [`footer.html`](../../../src/components/footer.html)
- Page configuration: [`src/pages.json`](../../../src/pages.json)
- Story IDs and generated provenance: [`stories/manifest.json`](../../../stories/manifest.json), [`stories/baselines/current.json`](../../../stories/baselines/current.json)
- Existing illustration: [`assets/pause-play-court.svg`](../../../assets/pause-play-court.svg)

The current intro pairs copy and four facts with a court illustration. It already exposes the essential facts and a WhatsApp action. No original baseline screenshots were captured for this example; source inspection supports the observations in the review, not claims of visual or accessibility validation.

## Pinned facts and behavior

Pause & Play by Beyond the Hustle · 16 January 2027 · New Delhi · 11 am onwards · ₹899 per person

One day of pickleball, meeting an investor and networking over sandwiches and drinks. The venue and investor guest remain unconfirmed. Do not invent a venue, investor identity, capacity, booking promise, food policy or end time. Preserve the WhatsApp destination for Seema: `https://wa.me/918826134311` with the existing Pause & Play inquiry text.

## Design scope

Mode: Persuade. Change only the intro composition. Preserve shared palette and fonts, event facts and CTA intent. Do not redesign the site header/footer, introduce new fonts, or apply changes to production. Both alternatives are in [`variants.html`](variants.html), with responsive CSS and reduced-motion-safe static layouts.

## Review and next step

Compare information scanning, illustration prominence, long-title resilience and narrow-screen order at 360, 768 and 1440 pixels. Select a direction only after reviewing rendered variants. No winner has been selected; neither artifact is a baseline replacement.
