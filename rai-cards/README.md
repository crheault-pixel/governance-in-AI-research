# Responsible Research Cards (layout prototype)

A no-framework static site for testing the card layout. Open `index.html` in a browser to preview locally (no server needed).

## What's here

- `index.html`: page shell (router, filters, search, sections, card dialog)
- `assets/style.css`: colour-coded phase sections, card grid, dark mode, responsive
- `assets/app.js`: grouping by phase, filters, search, "I'm about to…" router, card dialog, shareable `#card-id` links
- `data/cards.js`: sample phases, tracks and 18 placeholder cards

## Publish on GitHub Pages

1. Upload all files to the root of your repository (keep the folder structure).
2. Repository **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
4. After a minute the site appears at `https://<owner>.github.io/<repo>/`.

## Customising

- A card is one object in `data/cards.js`. Change `phase` or `track` to move it to another section.
- Section names, order and colours: `PHASES` in `data/cards.js` and the `--intake` ... `--anytime` variables in `style.css`.
- Router buttons: `ROUTER` in `data/cards.js`.

## Before publishing for real

All text, status labels (Required / Expected / Recommended), owners and resource links are placeholders. The few external links (NIST AI RMF, Datasheets for Datasets, Model Cards) were added from memory and should be verified.
