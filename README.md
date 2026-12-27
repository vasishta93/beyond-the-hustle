# Beyond the Hustle website

A responsive, static website for Beyond the Hustle, an organization curating experiences for founders, freelancers and creators.

## Pages

- `index.html` — organization homepage, hosts, partner logos, testimonials and featured experience
- `experiences.html` — upcoming experience calendar
- `experience-pause-play.html` — Pause & Play in New Delhi, 16 January 2027
- `experience-rishikesh.html` — Beyond the Hustle by the Ganga, 20–21 February 2027
- `about.html` — the story, approach and hosts
- `request.html` — request form for every experience, sent to `api/apply.js`
- `faq.html` — organization-wide FAQs
- `experience-template.html` — reusable detail-page template
- `EXPERIENCE-TEMPLATE-GUIDE.md` — instructions for using the template

## Run locally

From the project folder, start any static file server, for example:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

The site uses plain HTML, CSS and local assets; there is no build step. Shared styles are in `assets/site.css`; the homepage scroll story is in `assets/home.css` and `assets/home.js`.

## Request form

`request.html` sends to `api/apply.js`, a Vercel function. It checks the answers (`lib/request.js`), keeps a private backup in Vercel Blob, adds one row to the applications sheet (`lib/applications-sheet.js`), then emails the visitor a receipt written for their experience (`lib/events.js`) and alerts the hosts. Trying again never adds a second row, and a failed receipt never undoes a saved request.

It needs these Vercel project environment variables. Never commit their values.

- `RETREAT_GOOGLE_SERVICE_ACCOUNT` — service account key with edit access to the sheet. Without it, nothing can be saved.
- `RETREAT_SHEET_TAB_ID` — optional, only if the sheet's tab changes
- `BLOB_READ_WRITE_TOKEN` — for the backup
- `RESEND_API_KEY` and `RETREAT_FROM_EMAIL` — for the receipt and the alert
- `REQUEST_ALERT_EMAIL` — where new request alerts go. Without it, no alert is sent.

The function writes to columns A to R in the order set in `lib/applications-sheet.js`. Update that file if the sheet's columns move.

Run `npm ci` and `npm test`. The tests fake Google and the email service, so they never touch real applications.

`npm run build:production` copies the visitor pages into `dist/`, which is what Vercel serves.
