# Design artifacts

Use one directory per scoped change: `design-system/artifacts/<change-slug>/`. These files are review material, not production dependencies.

```text
<change-slug>/
  brief.md                  Scope, goals, constraints, known unknowns
  baseline.json             Scoped provenance and story/viewport references
  baseline-manifest.json    Copy of pre-change stories/baselines/current.json
  review.md                 Evidence, severity, criteria and disposition
  variants/
    a.html                  Self-contained or explicitly linked design artifact
    b.html
  comparison.md             Differences, tradeoffs and selected direction
  evidence/                 Before/variant/after captures, named by viewport
  translation.md            Source changes, checks, deviations, final baseline
```

Create only what the task needs. Small corrections can omit `variants/` and `comparison.md`. A mockup must label placeholder content and must not submit forms or use real personal data.

A scoped `baseline.json` should contain these project-owned fields (it does not replace the generated baseline schema):

```json
{
  "scope": "Name and purpose of the change",
  "capturedAt": "ISO-8601 timestamp",
  "sourceCommit": "git HEAD or unavailable",
  "workingTree": "clean or a description of pre-existing changes",
  "mode": "Persuade",
  "storyIds": ["exact IDs copied from stories/manifest.json"],
  "viewports": [{"width": 360, "height": 844}, {"width": 1440, "height": 1000}],
  "invariants": ["Existing event facts", "Navigation destinations"],
  "evidence": ["evidence/before-mobile.png"],
  "limitations": ["List untested interactions or unavailable browser tooling"]
}
```

Never claim a screenshot or check that was not performed. If the browser is unavailable, retain the limitation and distinguish structural verification from visual acceptance. Keep original baseline files immutable within the change directory; refresh only the current generated baseline after implementation is accepted.
