# Contributing

Thanks for helping. 🪴

## Plants come from Open Plantbook

The card has a short built-in list in `data/species.json` and an optional second source, the
[Open Plantbook](https://open.plantbook.io/) integration in the user's Home Assistant. A wrong or
missing plant is best fixed on Open Plantbook, so every card using it benefits. To build one in,
copy its record by value and name it: `pid` is the Open Plantbook name, `source` is
`Open Plantbook (<pid>)`, and an entry needs at least one range with the right unit
(`tests/species.test.mjs` checks all of it). No number enters the list without a record behind it.
`src/plantbook.ts` maps Open Plantbook's fields to ranges, with tests in `tests/plantbook.test.mjs`.

## Change the card

- Edit `src/ha-plant-care-card.ts`, run `npm run verify`, commit the rebuilt `dist/` file. `npm run lint:fix` fixes formatting. Open `preview.html` over a local web server after `npm run build` to see the card with mock data.
  CI fails when `dist/` does not match the source.
- Try it without Home Assistant: serve the repository root with any static server and open
  `preview.html` (add `?theme=dark` to check dark dashboards).
- Keep user-facing text short and plain. The card says what to do, it does not lecture.

## Report a bug

Use the bug report form. The card version, Home Assistant version and your YAML are what we
need most.
