# Responsible Research Cards

Action cards for responsible AI research, grouped by research stage. Plain HTML, CSS and JavaScript with no build step: open `index.html` in a browser to preview.

## Files

- `index.html`: page shell (router, level filter, search, stage sections, card dialog)
- `assets/style.css`: stage colours, card grid, dark mode, responsive layout. The landing page reuses it.
- `assets/app.js`: grouping by stage, filters, search, "I'm about to…" router, card dialog, shareable links
- `data/cards.js`: all content (`STAGES`, `LEVELS`, `TEMPLATES`, `ROUTER`, `CARDS`)

## A card

```js
card("risk-screening", "intake", "Risk screening (incl. dual use)", {
  level: "L1",                       // "L1" | "L2" | "L3"; leave out while undecided
  summary: "Short description (up to ~150 words).",
  actions: ["First thing to do.", "Second thing to do."],
  templates: ["risk-mapping"]        // ids from TEMPLATES
})
```

- **Card face:** title, level, number of templates.
- **Opened card:** title, description, actions, linked templates, stage, level.
- A card with no `summary` shows as *Draft*.

## Links

- `rai-cards/#risk-screening` opens a card.
- `rai-cards/#stage-intake` jumps to a stage (used by the landing page).

## Workflow

Cards are drafted together in a shared Google Doc. When a card is ready, copy it into `data/cards.js`.
