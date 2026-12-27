> Source templates now live in `src/pages/`. Edit there, then run `npm run stories`. See [the design-system graph](design-system/GRAPH.md) first.

# Beyond the Hustle experience page template

`experience-template.html` is the reusable, single-file page template. Duplicate it for each new experience and replace every `{{PLACEHOLDER}}` token with the event's confirmed details. The visual system and responsive layout are already included, so each page stays consistent with the main site.

## Before publishing

1. Duplicate `experience-template.html` and name the copy for the experience, for example `experience-jaipur.html`.
2. Replace all placeholders. Search for `{{` to find them all. Do not leave any placeholder text in the published page.
3. Put photos in `assets/` and use their relative paths, such as `assets/jaipur-hero.jpg`. Give each image descriptive alt text.
4. Keep only the sections that fit the experience. The agenda supports a two-column/two-day layout; for a different format, reshape the agenda cards but retain the existing class names where possible so the styles carry over.
5. Add or remove schedule rows, host cards, price options and FAQ `<details>` blocks as needed.
6. Use only confirmed logistics, accessibility, food, safety, refund and payment information. If a detail is unresolved, remove the claim or state clearly that it is being confirmed.
7. Set `{{INTEREST_FORM_URL}}` to the correct form URL. The page appends tracking parameters such as `?src=event-hero`; if your form URL already has query parameters, change those links to use `&src=`.
8. Update the home page experience card to point to the new file.

## Main placeholders

- Identity: `EXPERIENCE_NAME`, `SHORT_DESCRIPTION`, `LOCATION`, `DATE_RANGE`, `GROUP_SIZE`, `DURATION`
- Hero: `HERO_IMAGE_PATH`, `HERO_IMAGE_ALT_TEXT`, `HERO_EYEBROW`, title lines, `HERO_DESCRIPTION`, `STARTING_PRICE`, `HERO_CTA_NOTE`
- Content: intro, included items, day-by-day schedule, host names/roles/bios/photos, stay details and prices
- Booking: interest form URL, booking process, refund terms, FAQ questions and answers
- Contact: WhatsApp number and label, closing CTA line, home page URL

The template deliberately uses visible placeholder tokens so missing event details are easy to catch during editing.
