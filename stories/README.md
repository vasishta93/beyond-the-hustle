# Design stories

Read [the design system graph](../design-system/GRAPH.md) before working on designs

```sh
node scripts/build.mjs
node scripts/stories.mjs
node scripts/check.mjs
python3 -m http.server 8000
```

Open `http://localhost:8000/stories/` to inspect the page, shell and component catalog at 360, 768 or 1440 pixels. The viewport controls set the actual iframe width; use Fit to match the available space. Open a story separately when your browser is narrower than the selected desktop viewport. Stories are static files and need no additional package dependencies

`manifest.json` is the registry. Each entry references a built production page. Page stories retain the entire document; components extract balanced HTML elements from that page and inherit its head and body classes. Selectors support a tag, `tag.class` or `tag#id`. A missing selector fails generation instead of silently creating an empty example. Shell stories retain the real header and footer around an explicit content slot. Dark button stories retain their full production footer context

Generated story HTML contains a base URL pointing at the project root so images, styles and navigation use real assets. Do not edit `generated/` by hand. Component markup, copy and CSS must change at their production source, then be rebuilt

## Capture a baseline

```sh
node scripts/stories.mjs --baseline
```

This explicit command replaces `baselines/current.json`. Normal story generation does not change the baseline. Preserve the previous baseline in a scoped design artifact before replacing it

A baseline records SHA-256 hashes of canonical pages, source templates, assets and the manifest, the current commit, story IDs, capture time and review viewports. It begins with `reviewStatus: needs-review`; it does not claim screenshot comparison or visual approval. Attach desktop/mobile screenshots and a written review in `design-system/artifacts/` before marking a design accepted

Checks verify story coverage, missing fragments/assets, local links and anchors, shared shell markers, duplicate IDs and unresolved template tokens. The reusable authoring template intentionally retains its content placeholders. Structural checks do not test browser layout, keyboard behavior or external service availability
