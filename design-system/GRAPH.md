# Beyond the Hustle design system graph

**Start here before stories or design edits.** This is the map of ownership and relationships, not a second stylesheet. The executable source is authoritative for exact values; the story registry is authoritative for current story IDs.

## System map

```mermaid
flowchart TD
  T[assets/tokens.css] --> O[assets/org.css]
  T --> E[assets/event.css]
  H[src/components/header.html] --> B[scripts/build.mjs]
  F[src/components/footer.html] --> B
  P[src/pages/*.html] --> B
  PC[src/pages.json] --> B
  O --> P
  E --> P
  B --> R[Root production HTML]
  M[stories/manifest.json] --> S[scripts/stories.mjs]
  R --> S
  S --> C[stories/index.html and generated stories]
  C --> BL[stories/baselines/current.json]
  BL --> RV[Baseline review]
  RV --> A[design-system/artifacts: design variants]
  A -->|Chosen direction only| P
  A -->|Reusable changes| H
  A -->|Reusable changes| T
```

## Sources and consumers

| Layer | Source of truth | Used by / purpose |
|---|---|---|
| Tokens | [`assets/tokens.css`](../assets/tokens.css) | Shared palette, type, spacing and other reusable values; consumed by both visual shells |
| Organization shell | [`assets/org.css`](../assets/org.css) | Organization landing, discovery, about and FAQ pages; shared navigation, buttons, editorial layout |
| Homepage composition | [`assets/home.css`](../assets/home.css) | Scoped `.organization-home` purpose, care, comparison and community patterns; consumes shared tokens and controls |
| Experience shell | [`assets/event.css`](../assets/event.css) | Rishikesh and reusable event-template layouts; uses shared tokens. Pause & Play currently uses the organization shell |
| Header | [`src/components/header.html`](../src/components/header.html) | Shared site navigation; active-page configuration is resolved by the build |
| Footer | [`src/components/footer.html`](../src/components/footer.html) | Shared footer and organization links |
| Page compositions | [`src/pages/`](../src/pages/) | Page-specific structure, content and placement of shared shell includes |
| Page configuration | [`src/pages.json`](../src/pages.json) | Page-specific shared-footer values consumed by the build |
| Production renderer | [`scripts/build.mjs`](../scripts/build.mjs) | Renders source templates into root HTML; generated output must stay reproducible |
| Story registry | [`stories/manifest.json`](../stories/manifest.json) | Enumerates components, shells and pages; read this for exact IDs and coverage |
| Story renderer | [`scripts/stories.mjs`](../scripts/stories.mjs) | Builds [`stories/index.html`](../stories/index.html) and isolated `stories/generated/` examples |
| Baseline | [`stories/baselines/current.json`](../stories/baselines/current.json) | Current generated baseline metadata (`schemaVersion`, timestamp, git commit, source hashes, story IDs, viewports and review status); pair with a scoped brief and visual evidence |
| Validation | [`scripts/check.mjs`](../scripts/check.mjs) | Structural/source consistency checks; supplement with real browser checks |
| Explorations | [`design-system/artifacts/`](artifacts/) | Briefs, reviews, variant HTML and comparison evidence; never a production dependency |

## Page relationships

| Page source | Public output | Composition and reuse |
|---|---|---|
| `src/pages/index.html` | `index.html` | Organization home; introduces the organization and routes to experiences |
| `src/pages/experiences.html` | `experiences.html` | Experience discovery; links to detail pages |
| `src/pages/about.html` | `about.html` | Founder story and organization context |
| `src/pages/faq.html` | `faq.html` | Organization questions and next steps |
| `src/pages/experience-rishikesh.html` | `experience-rishikesh.html` | Rishikesh experience using the event shell |
| `src/pages/experience-pause-play.html` | `experience-pause-play.html` | Pause & Play experience using the organization shell and shared tokens |
| `src/pages/experience-template.html` | `experience-template.html` | Reusable event authoring template; placeholders must not become factual claims |

Use the source directory and manifest to verify the current route inventory. Archived experiments are historical references, not additional canonical shells.

## Pattern ownership

- **Navigation and footer:** edit the shared includes, then regenerate all consumers. Check active navigation, keyboard focus and narrow-screen layout.
- **Buttons and links:** shared styles in the shell CSS consume tokens. Keep semantic anchors for navigation and buttons for actions. Preserve existing destinations and visible focus.
- **Experience cards:** discovery pattern, composed in page templates and covered by stories. Cards must expose title, date/location and the right detail link without relying on hover.
- **Event hero, metadata, itinerary, inclusions, pricing and FAQ:** related event patterns, composed by the event page/template. Rishikesh and the reusable template use `event.css`; Pause & Play uses event-related patterns in `org.css`. Event formats differ; do not force every experience into an identical itinerary or fixed three-column layout.
- **Editorial headings, images and testimonial patterns:** organization patterns composed in page templates. Typography and spacing should consume the shared system; factual content stays page-owned.

A named pattern does not necessarily have its own template file. Extract a new include only when real reuse and a stable purpose justify it. When ownership changes, update this graph and the registry together.

## Working loop

```text
Scope + current stories → baseline → evidence-based review
                                     ↓
                         variants when requested
                                     ↓
                            chosen direction
                                     ↓
                 source edits → build → stories → checks
                                     ↓
                   desktop/mobile + interaction review
                                     ↓
                   refreshed baseline + graph if changed
```

Use the [baseline](../.agents/skills/bth-design-baseline/SKILL.md), [review](../.agents/skills/bth-design-review/SKILL.md), [ideate](../.agents/skills/bth-design-ideate/SKILL.md) and [translate](../.agents/skills/bth-design-translate/SKILL.md) skills. [Artifact conventions](artifacts/README.md) define the review trail. Impeccable provides craft guidance; this family binds that guidance to repository sources and evidence.

## Guardrails against drift

1. Reuse tokens and shared patterns before introducing new values or shells
2. A baseline records the incumbent design; generated `reviewStatus: needs-review` correctly indicates that capture does not declare it approved or accessible. Default catalog viewports are 360, 768 and 1440 pixels
3. Review screenshots at matched viewports and test actual interactions; hashes alone are not visual acceptance
4. Keep variants out of production until one is selected by the user or the current task authorizes a choice
5. Translate the selected variant into existing sources; do not ship a parallel mockup page as the implementation
6. Preserve the pre-change baseline and evidence before refreshing the current snapshot
7. Update this graph when a component, shell, route or ownership relationship changes
