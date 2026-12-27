---
name: bth-design-review
description: Review Beyond the Hustle baseline stories and rendered designs for hierarchy, trust, consistency, accessibility and responsive behavior
---

# Review the baseline

1. Read `design-system/GRAPH.md`, the scoped brief and baseline, then the affected story entries. If no baseline exists, use `bth-design-baseline` first.
2. Apply `.codex/skills/impeccable/SKILL.md` and its critique or audit playbook as appropriate. Assess the requested surface and visitor task, not a generic taste checklist. Preserve the brand and user-approved direction unless redesign is in scope.
3. Inspect both isolated stories and full-page context at the baseline viewports. Test links, keyboard navigation, focus visibility, menu behavior, FAQ expansion and form states where present. Inspect color contrast, heading order, accessible names, image alternatives, text wrapping, overflow, motion preferences and touch-target usability. Do not infer passed accessibility from a screenshot alone.
4. Write `design-system/artifacts/<change-slug>/review.md` with this structure:
   - Visitor task and most important finding
   - Findings table: ID, severity, story/route + viewport + state, evidence, user impact, proposed correction, acceptance criterion
   - Shared-system drift: duplicated patterns, competing tokens or unexplained shell differences
   - Preserve: successful elements and invariants
   - Verification performed and remaining limitations
5. Use severity to prioritize: blocker prevents the task; major materially harms comprehension or access; minor is a localized craft issue. Separate observed facts from design hypotheses. Explain why each change helps the visitor.
6. Give every finding a disposition after implementation: resolved with evidence, accepted tradeoff with reason, or deferred with owner/context. Review the same viewports and states after changes.

## Gate

Do not claim a design is ready while a known blocker remains. Do not silently change factual copy to solve layout. A review may inform direct authorized fixes or the `bth-design-ideate` skill; it does not automatically authorize a new visual identity.
