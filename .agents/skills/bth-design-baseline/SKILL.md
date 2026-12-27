---
name: bth-design-baseline
description: Capture the current Beyond the Hustle design and its component, shell and page stories before creating or editing designs
---

# Establish the design baseline

Use before every design change. For a new surface, baseline its nearest shared patterns and record that the page itself is new. This is repository evidence, not an approval ceremony.

1. Read `AGENTS.md`, `design-system/GRAPH.md`, then `stories/manifest.json`. Inspect the affected templates, shared includes and styles. Follow `design-system/IMPECCABLE.md` to locate Impeccable, then read its installed `SKILL.md` when available and the relevant playbook; use the user's brief as the constraint.
2. Create `design-system/artifacts/<change-slug>/brief.md`. Record the visitor's task, desired outcome, scope, mode (usually Persuade for landing/event pages), requested aesthetic, invariants and known unknowns. Distinguish a targeted refinement from a replacement design. Do not invent event information.
3. Run `node scripts/build.mjs`, then `node scripts/stories.mjs`. Identify affected component, shell and full-page story IDs from the registry. Add missing baseline stories using the registry's existing schema and regenerate them. Include real states such as expanded FAQ, focus and long content when relevant.
4. Run `node scripts/stories.mjs --baseline`. Copy `stories/baselines/current.json` into the change directory as `baseline-manifest.json` before later edits. This generated manifest is structural provenance, not a visual review.
5. Capture the affected stories or public pages at representative desktop and mobile widths (defaults 1440 and 360 CSS pixels), and any breakpoint or interaction that matters. Store captures under `evidence/` with dimensions in filenames. Record browser/device settings where available. Check image loading and font loading before capturing.
6. Write scoped `baseline.json` using `design-system/artifacts/README.md`: source commit, existing working-tree changes, story IDs, viewport sizes, invariants, evidence paths and verification limitations. Preserve this snapshot throughout the change.
7. Hand off to `bth-design-review`. For a small authorized fix, proceed directly through review to implementation without demanding variants or new permission.

## Completion

The next agent must be able to identify what existed, what may change, what must remain, and how to reproduce the comparison. If screenshots cannot be captured, record the limitation explicitly; do not describe the baseline as visually verified.
