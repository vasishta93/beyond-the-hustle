---
name: bth-design-ideate
description: Explore and compare multiple Beyond the Hustle design variants as artifacts while preserving the recorded baseline and product facts
---

# Explore design directions

Use when the user requests alternatives or the scope calls for a new design direction. Do not force this phase onto routine corrections.

1. Read `design-system/GRAPH.md`, the change brief, immutable baseline and review. Run baseline/review first if missing. Follow `design-system/IMPECCABLE.md` to locate Impeccable, then read its installed `SKILL.md` when available and the relevant new-work/generate playbook.
2. Translate the prompt into explicit design axes: narrative order, hierarchy, image treatment, density, type treatment or interaction. Pin content facts, CTA behavior, shared shell constraints and accessibility. Preserve requested fonts/palettes unless the brief explicitly permits exploration.
3. Create at least two genuinely distinct, plausible directions under `design-system/artifacts/<change-slug>/variants/`; three is useful when requested. Name by intent, not “better” or “final.” Change meaningful composition decisions instead of merely recoloring the same layout. Keep artifacts separate from source and generated production pages.
4. Each artifact must include the scoped content, realistic long text and relevant interaction states. Use existing assets where possible. Label any placeholder or unavailable asset. Use safe mock interactions; do not submit real data. State which shared styles it consumes and which proposed values differ from the baseline.
5. Render alternatives at the same desktop/mobile viewports as the baseline. Capture evidence and review each against the original findings. Keep the baseline available beside alternatives. Iterate using versioned filenames or clear revision notes; never overwrite the original baseline.
6. Write `comparison.md`: variant, intention, strengths, tradeoffs, baseline deviations, responsive/accessibility findings, and unresolved concerns. Recommend a direction based on the visitor outcome and requested style, not novelty alone.
7. Record the selected artifact and selection source in `comparison.md` (user instruction or delegated decision already authorized by the task). If choosing a visual direction requires user input, present the rendered alternatives and ask one focused question. Do not mark an unselected mockup as approved.
8. Pass only the selected direction and explicit accepted deviations to `bth-design-translate`.

## Completion

Deliver inspectable artifacts and an evidence-based comparison. More variants are not a substitute for careful composition, and variants must not drift into invented content, unsupported claims or parallel production implementations.
