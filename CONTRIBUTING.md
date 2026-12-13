# Contributing

Thanks for helping. 🪴

## Plants live in Open Plantbook

The card carries no plant data. Species ranges come from the
[Open Plantbook](https://open.plantbook.io/) integration in the user's Home Assistant, so a missing or
wrong plant is fixed there, not here: add or correct it on Open Plantbook and every card using it
benefits. What does belong here is how the card reads and shows that data
(`src/plantbook.ts` maps Open Plantbook's fields to ranges, with tests in `tests/plantbook.test.mjs`).

## Change the card

- Edit `src/ha-plant-care-card.ts`, run `npm run verify`, commit the rebuilt `dist/` file. `npm run lint:fix` fixes formatting. Open `preview.html` over a local web server after `npm run build` to see the card with mock data.
  CI fails when `dist/` does not match the source.
- Try it without Home Assistant: serve the repository root with any static server and open
  `preview.html` (add `?theme=dark` to check dark dashboards).
- Keep user-facing text short and plain. The card says what to do, it does not lecture.

## Report a bug

Use the bug report form. The card version, Home Assistant version and your YAML are what we
need most.
