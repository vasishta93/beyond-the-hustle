---
name: bth-design-translate
description: Translate a selected Beyond the Hustle design artifact into shared repository sources and real stories, validate it and refresh the baseline
---

# Translate the selected design

1. Read `design-system/GRAPH.md`, the change brief, review, baseline and selection record. Confirm the selected artifact and allowed deviations. If a user authorized a direct correction instead of variants, record that instruction as the selection. Do not choose an unapproved alternative implicitly.
2. Map the artifact to existing tokens, includes, shell styles and page templates. Document this mapping in `translation.md`. Preserve unaffected content and behavior. Read the Impeccable craft-floor guidance before UI edits.
3. Edit source: `src/components/` for shared includes, `src/pages/` for compositions, `assets/tokens.css` for shared values and the appropriate shell stylesheet for presentation. Do not implement by copying an entire mockup into generated root pages. Extract only stable, useful reuse; avoid speculative component APIs.
4. Update `stories/manifest.json` for affected or new components, shells and pages. Include relevant states and responsive coverage. Rebuild with `node scripts/build.mjs`, then `node scripts/stories.mjs`; run `node scripts/check.mjs`.
5. Compare the rendered implementation with both the chosen artifact and original baseline at identical viewports. Check navigation, CTA destinations, keyboard focus, FAQ/menu interactions, image/font loading, overflow and any affected form states. Record remaining differences; intentional deviations need a reason tied to real constraints.
6. Resolve review findings and rerun only checks affected by further changes. Retain original evidence and baseline snapshots in the change directory. Do not claim visual parity without inspecting the actual output.
7. Once validated, run `node scripts/stories.mjs --baseline` to refresh the current baseline. Record new provenance and evidence in `translation.md`; keep the original scoped `baseline.json` immutable. Update `design-system/GRAPH.md` whenever ownership or relationships change, and update design documentation when actual tokens/patterns change.
8. Report what changed, story coverage, verification, limitations and delivery state. Building locally does not imply a deployment; follow the user's latest publication instruction.

## Completion gate

The chosen design is implemented in canonical sources, affected stories are reproducible, shared consumers have been checked, blockers are resolved or explicitly reported, and the graph and current baseline reflect the result. No unused alternative becomes a runtime dependency.
