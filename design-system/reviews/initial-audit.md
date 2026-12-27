# Initial design-system audit

Baseline: tracked website at commit `9ec78f9`, before consolidation

Method: source inspection guided by the installed Impeccable `audit` playbook and context command. Production HTML, shared CSS, SVG logo and authoring template were inspected. This is a source audit, not a rendered accessibility certification. Browser, keyboard, zoom, pixel contrast and form delivery remain to be verified. Findings refer to the baseline; the concurrent refactor may already resolve some of them.

## Verdict

The website has a recognizable blue/coral identity and reusable experience content, but its implementation is not yet a coherent design system. Parallel shells, copied event CSS and cascade overrides make edits unpredictable. Consolidation should preserve the existing brand and event facts while removing these sources of drift.

No confirmed P0 blocker. Three P1 findings and seven P2 findings follow. Scores below are provisional source assessments, not measured browser results.

| Dimension | Score | Evidence / limitation |
|---|---:|---|
| Accessibility | 2/4 | Native links and details exist; shared focus treatment and readable small type need work |
| Performance | 3/4 | Lean static pages; below-fold imagery lacks lazy loading |
| Theming | 2/4 | Blue/coral tokens exist alongside duplicated palettes and literal colors |
| Responsive design | 2/4 | Breakpoints exist; a later rule overrides mobile testimonial layout |
| Implementation integrity | 1/4 | Duplicated shells, copied CSS and public placeholder template |
| Total | 10/20 | Significant work needed; rendered assessment still required |

## P1 — resolve before release

### 1. Mobile testimonial layout overridden by later desktop rule

- Location: `assets/org.css`, `.voice-more` declarations
- Evidence: the mobile media query sets one column and a 45px left margin; a later base declaration sets `grid-template-columns:1fr 1fr` and `margin:48px 0 0 90px`
- Impact: later equal-specificity declarations win even on mobile, squeezing quotes into two columns
- Fix: put responsive overrides after base definitions; use shared spacing tokens and test long quotes at 320px, 390px and 200% zoom
- Verification: browser layout and horizontal overflow checks; Impeccable adapt

### 2. Authoring template is mixed into publicly served pages

- Location: root `experience-template.html`
- Evidence: page title, image paths and CTA links contain unresolved `{{EXPERIENCE_NAME}}`, `{{HERO_IMAGE_PATH}}` and `{{INTEREST_FORM_URL}}` tokens
- Impact: static deployment can expose a broken authoring page; unresolved links cannot complete the booking action
- Fix: keep templates under source-only paths and generate only concrete event pages into the public build
- Verification: production build has no placeholder tokens or authoring template route

### 3. Important commercial facts need owner verification

- Location: `experience-rishikesh.html`, refunds section
- Evidence: page promises a 75% refund by 17 February 2027 and no refund from 18 February after the event moved to 20–21 February. The conversation explicitly established January terms; the February cutoff appears to have been carried forward by inference
- Impact: an inferred policy is presented as a booking commitment
- Fix: keep provenance and an explicit owner review item in content documentation; obtain the organizer's decision before publishing new financial terms. Do not silently invent replacement dates
- Verification: compare approved content source with rendered event and FAQ

## P2 — resolve in consolidation

### 4. Duplicate shells and token vocabularies

- Location: `index.html`, `about.html`, `faq.html`, `experiences.html`, both experience pages, `assets/org.css`
- Evidence: repeated header/footer markup; Rishikesh has a full inline stylesheet and uses `--blue`/`--coral`, while the organization stylesheet uses overlapping `--ink`/`--orange` concepts. `.outcomes` is defined as a grid and later as block
- Impact: navigation, palettes and layout change independently across pages
- Fix: one header/footer, a documented token layer, separate organization/event compositions, and stories using those same production components
- Verification: no copied shells or page-level style blocks; component graph maps every page to shared parts

### 5. Small type and inconsistent focus treatment

- Location: `assets/org.css`, `.meta-cell small`, `.experience small`, `.person p`, `.footer-meta`, navigation and mobile summary
- Evidence: labels at 9px, roles at 10px, navigation at 11px; no explicit `:focus-visible` rules in shared stylesheet. Event inline CSS does include focus outlines
- Impact: small text is difficult to read; focus appearance relies on browser defaults and differs between page families
- Fix: increase useful small text to a readable token, keep body around 16px, and share a visible focus ring with offset on links, buttons and summaries
- Verification: keyboard traversal on all shells, 200% zoom, rendered contrast and target spacing. Missing custom focus alone is not proof of a WCAG failure

### 6. Pause & Play fact grid and stale details

- Location: `assets/org.css`, `.event-facts`; `experience-pause-play.html`, final joining section
- Evidence: four fact cells use `repeat(3,1fr)`. Final copy still asks people to message for schedule and price despite displaying 11 am onwards and ₹899
- Impact: price wraps onto an unbalanced row; confirmed information appears provisional
- Fix: intentional four-column desktop / two-column intermediate / one-column mobile layout; only venue and investor guest remain pending
- Verification: all four facts visible at 320–1440px; copy uses 16 January 2027, New Delhi, 11 am onwards, ₹899 per person

### 7. Footer wordmark loses its middle word

- Location: `assets/wordmark.svg`; organization footer styling in `assets/org.css`
- Evidence: SVG renders “THE” in `#F46451`; organization footer uses the same coral background without a contrasting logo backing. Event footer already has a paper backing
- Impact: “THE” can disappear against its background
- Fix: shared paper-backed logo treatment or an approved single-color logo variant
- Verification: inspect full wordmark on both footer types, not just its image bounds

### 8. Mobile navigation differs by page family

- Location: Rishikesh inline CSS, `@media(max-width:560px)`; shared `.mobile-menu`
- Evidence: event `.nav` is hidden without the organization shell's native details menu
- Impact: visitors lose navigation destinations on event pages at mobile widths
- Fix: shared responsive shell retaining access to experience listing, about and FAQ
- Verification: keyboard and touch open/close, reachable links, no overlapping CTA

### 9. Incomplete stay imagery and external booking dependency

- Location: `experience-rishikesh.html`, stay caption and CTA URLs
- Evidence: visible caption “River setting · Property room photos to be added”; CTA points to `https://beyondthehustle.live/interest.html`, while no form/backend exists in tracked files
- Impact: draft content reduces confidence; local review does not establish that submissions work
- Fix: clearly track missing property assets and form ownership; replace draft caption only when actual photos are available. Keep external endpoint explicit rather than pretending it is managed here
- Verification: owner-approved photos; separately test external form routing, room prefill, submission and confirmation. This audit did not confirm that endpoint is broken

### 10. Image loading and testimonial provenance need explicit handling

- Location: Rishikesh's seven image elements; testimonial quotes in organization pages
- Evidence: event images do not use lazy loading. Testimonials are polished quotations with named attributions; conversation began with paraphrased drafts before the owner described them as real
- Impact: unnecessary image work below the fold; no repository record distinguishes approved endorsement wording from editorial paraphrase
- Fix: lazy-load below-fold imagery, keep hero eager, add intrinsic dimensions where appropriate; record quote provenance/approval in content source without inventing testimonials or adding an unsolicited public disclaimer
- Verification: image dimensions/network behavior, exact owner-approved quote text and attribution

## Preserve

- Organization identity, original logo, blue/coral palette and editorial layout direction
- Native links and details/summary FAQ controls
- External links already using `noopener noreferrer`
- Actual event distinctions: Pause & Play is a one-day Delhi experience; Rishikesh is a two-day Ganga experience
- Pending venue, investor, connectivity and accessibility facts kept honest rather than fabricated

## Required follow-up verification

Build and check production pages plus component stories at 320px, 390px, 768px and 1440px. Keyboard-test navigation/FAQ, check zoom and text overflow, confirm imagery and focus contrast, and test event CTA destinations. Capture matching baseline screenshots before evaluating design variants. Keep factual approval checks separate from visual review so a visual redesign cannot silently change commitments.
