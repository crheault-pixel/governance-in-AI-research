# Governance in AI research

Responsible Research Cards: action cards for responsible AI research, organised by research stage.

**Website:** https://crheault-pixel.github.io/governance-in-AI-research/

## Files

| Path | What it is |
|---|---|
| `index.html` | The cards page (home) |
| `data/cards.js` | **All card content.** Mirrors the Table-Governance spreadsheet, one card per column |
| `assets/style.css` | Layout and the colour of each section |
| `assets/app.js` | Builds the sections and cards, and opens a card when clicked |
| `rai-cards/index.html` | Redirects the old `/rai-cards/` address to the home page |

Plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser to preview.

## Editing a card

Open `data/cards.js` and edit the card's fields:

- `title`, `section`, `tiers` (e.g. `["L1", "L2"]`), `templates` (number)
- `description`, `actions` (list), `resources` (list of `{ title, url }`)

Section colours are at the top of `assets/style.css`.

## Linking to a card

Add the card title in lowercase with dashes, e.g. `…/governance-in-AI-research/#risk-screening` opens that card.
