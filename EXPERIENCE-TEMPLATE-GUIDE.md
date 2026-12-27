# Beyond the Hustle experience page template

`experience-template.html` is the reusable page template. Duplicate it for each new experience and replace every `{{PLACEHOLDER}}` token with the event's confirmed details. The visual system and responsive layout come from `assets/site.css`, so each page stays consistent with the main site.

## Before publishing

1. Duplicate `experience-template.html` and name the copy for the experience, for example `experience-jaipur.html`.
2. Replace all placeholders. Search for `{{` to find them all. Do not leave any placeholder text in the published page.
3. Put photos in `assets/` and use their relative paths, such as `assets/jaipur-hero.jpg`. Give each image descriptive alt text.
4. Keep only the sections that fit the experience. The agenda supports a two-column/two-day layout; for a different format, reshape the agenda cards but retain the existing class names where possible so the styles carry over.
5. Add or remove schedule rows, host cards, price options and FAQ `<details>` blocks as needed.
6. Use only confirmed logistics, accessibility, food, safety, refund and payment information. If a detail is unresolved, remove the claim or state clearly that it is being confirmed.
7. Set `{{EVENT_ID}}` to a short id such as `jaipur`, then add the event with the same id to `request.html` (the first card) to the `events` list in `assets/request.js`, and to `lib/events.js`, which holds its name in the sheet and its receipt email. `npm test` fails if the page and the server don’t match.
8. Add the experience to the event sections and the “Next up” strip on `index.html`, and to the comparison on `experiences.html`.

## Main placeholders

- Identity: `EXPERIENCE_NAME`, `SHORT_DESCRIPTION`, `LOCATION`, `DATE_RANGE`, `GROUP_SIZE`, `DURATION`
- Link preview, shown when the page is shared on WhatsApp: `PAGE_FILE`, `SHARE_TITLE`, `SHARE_LINE`, `SHARE_IMAGE` (a 1200 by 630 JPG in `assets/`)
- Hero: `HERO_IMAGE_PATH`, `HERO_IMAGE_ALT_TEXT`, `HERO_DESCRIPTION`, `STARTING_PRICE`, `HERO_CTA_NOTE`
- Content: intro, included items, day-by-day schedule, host names/roles/bios/photos, stay details and prices
- Booking: event id, booking process, refund terms, FAQ questions and answers
- Contact: WhatsApp number and label, closing CTA line, home page URL

The template deliberately uses visible placeholder tokens so missing event details are easy to catch during editing.
