# Beyond the Hustle website

A responsive, static website for Beyond the Hustle, an organization curating experiences for founders, freelancers and creators.

## Pages

- `index.html` — organization homepage, hosts, partner logos, testimonials and featured experience
- `experiences.html` — upcoming experience calendar
- `experience-pause-play.html` — Pause & Play in New Delhi, 16 January 2027
- `experience-rishikesh.html` — Beyond the Hustle by the Ganga, 20–21 February 2027
- `about.html` — the story, approach and hosts
- `request.html` — request form for both experiences (set `data-endpoint` before launch; nothing is sent until then)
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
