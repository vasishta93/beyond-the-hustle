# Consolidation baseline and translation

Scope: establish a story-first system for the existing website, preserving the brand, pages, event facts and destinations. This is a consolidation, not a new visual direction.

Baseline: source commit `9ec78f9`; pre-change file hashes and original shared CSS are preserved under `design-system/baselines/`. The initial audit is source-only; no pre-change screenshot comparison is claimed. Pre-existing scratch pages and screenshots were left untouched.

Review: `design-system/reviews/initial-audit.md`. Addressed duplicate shells, conflicting responsive rules, tiny labels, focus states, Pause & Play facts layout and stale pending-price wording. Deep coral is used for accessible white button text; brand coral remains the decorative surface. Footer logo now sits on paper so its coral lettering stays visible.

Translation: all seven compositions live in `src/pages`; header/footer in `src/components`; footer data in `src/pages.json`. Shared tokens feed organization and scoped overnight-event styles. Stories extract actual rendered production markup rather than maintaining a second set of mock components. Inline layout styles moved to named classes.

Validation: 18 browser page/viewport combinations at 360, 768 and 1440px; no horizontal document overflow, broken images, duplicate main landmarks or missing H1. Representative full-page captures attached. Manual image review covered the home and Rishikesh compositions. Structural validation covers all seven outputs and 20 stories. External form/email/WhatsApp availability was not tested.

Known content risks remain documented rather than silently invented: February refund cutoff needs host confirmation; property/connectivity details and investor/venue remain unconfirmed. The generic authoring template retains placeholders and is marked noindex. No live deployment was performed.
