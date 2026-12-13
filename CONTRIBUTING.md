# Contributing

Thanks for helping. The most useful contribution is a new plant. 🪴

## Add a species

1. Find the plant's care ranges in a source you can name, for example
   [Open Plantbook](https://open.plantbook.io/).
2. Add an entry to [`data/species.json`](data/species.json):

   ```json
"your_plant_key": {
  "name": "Common name (Latin name)",
  "source": "Open Plantbook (latin name)",
  "moisture": { "min": <from source>, "max": <from source>, "unit": "%" },
  "temperature": { "min": <from source>, "max": <from source>, "unit": "°C" },
  "illuminance": { "min": <from source>, "max": <from source>, "unit": "lx" },
  "conductivity": { "min": <from source>, "max": <from source>, "unit": "µS/cm" }
}
```

   Replace every `<from source>` with a number from your source. The block shows the shape only.

3. Leave out a parameter the source does not give. Do not estimate it.
4. Run `npm ci` once, then `npm run verify` (lint, typecheck, build, tests, version check), and commit the rebuilt
   `dist/ha-plant-care-card.js` together with your change.
5. Open `preview.html?view=species` through a static server to see every species at once.

Entries without a `source` are not accepted, and neither are entries marked `placeholder`.
That rule is the whole point of this card.

## Change the card

- Edit `src/ha-plant-care-card.ts`, run `npm run verify`, commit the rebuilt `dist/` file. `npm run lint:fix` fixes formatting. Open `preview.html` over a local web server after `npm run build` to see the card with mock data.
  CI fails when `dist/` does not match the source.
- Try it without Home Assistant: serve the repository root with any static server and open
  `preview.html` (add `?theme=dark` to check dark dashboards).
- Keep user-facing text short and plain. The card says what to do, it does not lecture.

## Report a bug

Use the bug report form. The card version, Home Assistant version and your YAML are what we
need most.
