# Governance in AI research

A practical toolkit for responsible AI research.

- **Website:** https://crheault-pixel.github.io/governance-in-AI-research/
- **Responsible Research Cards:** https://crheault-pixel.github.io/governance-in-AI-research/rai-cards/

## What's here

| Path | What it is |
|---|---|
| `index.html` | Landing page: how the toolkit works, levels, template library, further resources, contacts, glossary, how to contribute |
| `assets/home.js`, `assets/home.css` | Landing page script and styles |
| `assets/resources.js` | Landing-page-only content: further resources, contacts, glossary |
| `rai-cards/` | The cards site |
| `rai-cards/data/cards.js` | **All card content**: stages, levels, templates, cards. The landing page reads it too |

Everything is plain HTML, CSS and JavaScript, with no build step. Open `index.html` in a browser to preview.

## Common edits

- **Add or finish a card:** edit `rai-cards/data/cards.js`. A card with an empty `summary` shows as *Draft*.
- **Add a template:** add it to `TEMPLATES` in `cards.js` with its Google Docs link, then list its `id` in each card's `templates`. It appears in the landing page's template library automatically.
- **Define the levels:** edit `LEVELS` in `cards.js`.
- **Add a resource, contact or glossary term:** edit `assets/resources.js`.

## Publishing

GitHub Pages: **Settings → Pages → Deploy from a branch**, `main`, `/ (root)`.
