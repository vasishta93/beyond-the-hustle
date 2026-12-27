# Working on Beyond the Hustle

## Design first touch

Before opening stories or changing a design, read [design-system/GRAPH.md](design-system/GRAPH.md). It maps source ownership, shared patterns, stories, and the baseline workflow.

Use the repository skill family in order:

1. [Baseline](.agents/skills/bth-design-baseline/SKILL.md) — record the existing design and scope
2. [Review](.agents/skills/bth-design-review/SKILL.md) — identify evidence-backed issues
3. [Ideate](.agents/skills/bth-design-ideate/SKILL.md) — explore variants when requested
4. [Translate](.agents/skills/bth-design-translate/SKILL.md) — implement the chosen direction and refresh stories

Use [the Impeccable integration guide](design-system/IMPECCABLE.md) to install or locate its design craft playbooks. Read the installed skill when available. The user's brief and existing authorization take precedence over workflow defaults. Routine fixes need a baseline and review, not an unnecessary variant exercise or new approval round.

## Source ownership

- Work on the `website` branch for site implementation. The `content` branch is a separate editorial workspace; do not merge it blindly into the website.
- Edit `src/pages/*.html` and `src/components/*.html`, then run `node scripts/build.mjs`. Root HTML pages are build outputs.
- Shared design values belong in `assets/tokens.css`; organization and event presentation belong in `assets/org.css` and `assets/event.css` respectively.
- `stories/manifest.json` is the story registry. Regenerate the catalog with `node scripts/stories.mjs`; do not hand-edit `stories/generated/`.
- Run `node scripts/check.mjs` after changes. A passing structural check does not replace a rendered desktop/mobile review.
- Design experiments belong in `design-system/artifacts/`; they are not automatically production designs.

## Preserve truth and function

Keep navigation, CTA destinations, event facts, accessibility and mobile behavior intact unless the task changes them. Use “experiences” for the organization's offerings. Do not invent dates, venues, participant counts, testimonials, credentials, prices, availability or booking promises. Record unconfirmed details in the change brief rather than filling gaps with plausible copy.

Keep secrets and participant submissions out of source, stories, screenshots and sample data. Publishing or deploying is separate from building or reviewing locally; follow the user's current delivery instruction.
