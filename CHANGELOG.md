# Changelog

## Unreleased

- The card is now written in TypeScript (strict, `noUncheckedIndexedAccess`) and bundled with esbuild. The rendered HTML is identical to 0.5.1 across 100 test scenarios.
- The species table is imported from `data/species.json` at build time instead of being injected through a `window` global.
- Quality tooling: Biome lint and format, card render tests (pluralization, escaping, area badge, no network), version consistency check.
- CI: SHA-pinned actions, least-privilege permissions, CodeQL, dependency review, Dependabot with a 7-day cooldown, tests on Node 22 and 24.
- The bundle in `dist/` is reformatted by Biome (no behavior change).

## 0.5.1

- Fixed the summary line for one problem: "1 thing needs attention." (it said "need").
- Range bars follow the theme's divider color, so they no longer glare on dark dashboards.
- `preview.html` accepts `?theme=dark`, `?view=species` and `?lang=xx`.
- Added a test that checks every species entry (named source, sane ranges, correct units).
- Added issue templates, CONTRIBUTING and this changelog.

## 0.5.0

First public release.

- Card that compares plant sensor readings with the requirements of the chosen species and
  suggests what to do.
- Species: Pothos, Christmas cactus and Flaming Katy, with ranges from Open Plantbook.
- Visual editor, plant photo through the media selector, area of the sensors, history dialog
  on row click.
