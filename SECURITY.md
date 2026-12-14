# Security policy

The card runs inside a Home Assistant dashboard, so it can see entity states and the user's session. It makes no network requests of its own. A short species list is bundled as plain data (`data/species.json`); for any other species, ranges are read from the optional Open Plantbook integration running in the same Home Assistant, through Home Assistant's own API.

## Reporting a vulnerability

Please report it privately through GitHub: [**Report a vulnerability**](https://github.com/smart-home-guide-blog/ha-plant-care-card/security/advisories/new) (Security tab -> Advisories). Do not open a public issue for something exploitable.

What to include: the card version (shown in the browser console on load), the Home Assistant version, and the smallest card configuration or entity state that reproduces it.

## What happens next

| Step | Target |
| --- | --- |
| First reply | within 7 days |
| Confirmation (accepted or declined, with reasons) | within 14 days |
| Fix released as a patch version | within 30 days of confirmation |
| Public advisory | when the fix is released, or after 90 days at the latest |

The advisory credits the reporter unless they ask not to be named. Disclosure is coordinated: please keep the details private until the fix is out.

## Supported versions

Only the latest release gets fixes.

## Verifying a release

Releases are built by GitHub Actions from the tagged commit. Each release has a build-provenance attestation and a keyless Sigstore signature (`ha-plant-care-card.js.sigstore.json`) for the card file.
