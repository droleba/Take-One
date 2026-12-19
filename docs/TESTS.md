# Verification report

## Completed locally

- Clean dependency install with npm ci --ignore-scripts, Node 24 build with and without GitHub repository configuration, and npm audit. Zero known vulnerabilities reported by npm at the time of testing.
- Three Node tests passed. Coverage includes installer filename and origin validation, draft and prerelease rejection, missing files, ten page outputs, internal navigation and fragment targets, metadata, structured data, sitemap and required assets.
- Playwright ran Chromium 156.0.8078.79, Firefox 162.0.1 and WebKit 27.2 on Linux. The ten direct routes loaded at widths 1440, 820, 390 and 320 in each engine. No remaining horizontal overflow in these checks. All three passed desktop and mobile navigation, automatic dark mode, manual theme persistence, gallery opening, arrow keys, zoom, simulated touch swipe, Escape, FAQ filtering and expansion, and documentation navigation.
- Chromium axe scans at 1440 and 390 across the ten pages returned no violations for the selected WCAG 2 A/AA and 2.1 A/AA tags. Automated checks cannot establish complete accessibility conformance.
- A mobile checksum overflow and theme timing issue were fixed and retested. A separate Chromium check opened and decoded all six modal images, checked GitHub and Issues destinations and verified a simulated download event and filename.
- The GitHub build was served under a project subdirectory. Release fixtures covered stable metadata, history, missing assets, request failure, safe rendering of HTML-like text and correct asset selection. The preview server returned a byte-identical homepage to the local unconfigured build.
- The existing installer and portable archive were inspected. The full setup, update and portable checksums are in 3.2.1.md. The original application was not changed.

## Still requires publication or user hardware

This report covers local testing. Check the Actions and Releases tabs for current deployment status. GitHub tests used intercepted responses. Confirm the live URL, API and real downloaded checksums after publishing. Native Windows, physical mobile devices, real Safari and manual screen reader testing were outside this website test run. Firefox needed an isolated local test environment with its content sandbox disabled to run in the container. This setting is not part of the site or the Actions workflow.

## Public website

The [Pages run](https://github.com/droleba/Take-One/actions/runs/50500799302) passed validation and deployed successfully after Pages was enabled. Direct HTTPS requests to ten routes and 18 site assets at https://droleba.github.io/Take-One/ returned HTTP 200. All 28 responses matched the corresponding local production files byte for byte.

The [3.2.1 release job](https://github.com/droleba/Take-One/actions/runs/50501586287) verified SHA-256 before publication. Downloading all three public release packages over HTTPS produced byte counts and SHA-256 hashes identical to the local originals. This check covers distribution integrity, not Windows execution.
