# Introduction review and variant comparison

Status: **Source-based review; rendered checks pending**

The current introduction already supplies the facts needed to assess the event. The exploration tests how strongly those facts compete with the display title, rather than treating the existing design as broken.

| ID | Severity / type | Evidence | Visitor implication | Acceptance criterion |
|---|---|---|---|---|
| I-01 | Design hypothesis | Source `.event-intro-grid` places a large title and description before a four-item fact group | A more compact composition may help visitors compare the event quickly | In rendered mobile review, date, place, price and action remain easy to find without an oversized gap |
| I-02 | Preserve | Source explicitly says venue and investor guest are unconfirmed | Honest uncertainty helps visitors judge readiness | Both alternatives retain this note near the action |
| I-03 | Preserve | Source has an accessible court illustration and direct WhatsApp inquiry | The visual explains the format and the action has a clear next step | Illustration remains legible and CTA retains Seema's exact destination |
| I-04 | Verification required | Source-only inspection cannot establish contrast, focus or overflow | Polished static artifacts may still fail real interaction | Test keyboard focus, link destination, contrast and overflow at 360/768/1440 before translation |

## Comparison

| Direction | Intent | Main difference | Tradeoff to check |
|---|---|---|---|
| A · Editorial split | Introduce the social experience through an open, reading-led composition | Copy and inquiry on the left, tall illustration on the right, facts in a separate ruled strip | More vertical space; check whether facts are found quickly on a short phone screen |
| B · Event poster | Make date, price and activity immediately scannable | Bounded dark poster, large date column, title and illustration center, price/action rail below | Denser display; check long text and whether the prominent date competes with the event name |

Both consume the same shared tokens. Neither changes event facts or uses new fonts. The comparison artifact uses local layout CSS because it is not production; translation must map the chosen direction into existing shell patterns.

## Verification record

- Source and asset references inspected
- Facts matched to the current Pause & Play source
- Standalone HTML provided with responsive rules and visible keyboard focus styling
- Browser screenshots, computed contrast, keyboard navigation and cross-device checks **not performed in this example**
- Baseline screenshot: **not captured**
- Selection: **none**
- Translation: **not started**

Do not read this comparison as approval. A chosen direction must pass rendered review and `bth-design-translate` before the current stories/baseline can be updated.
