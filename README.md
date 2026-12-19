# Take One Screen Recorder

Official website, documentation, screenshots, and Windows downloads for Take One Screen Recorder.
**[Website](https://droleba.github.io/Take-One/)** · **[Download for Windows](https://droleba.github.io/Take-One/download/)** · [User guide](https://droleba.github.io/Take-One/documentation/) · [Releases](https://github.com/droleba/Take-One/releases)


![Take One capture panel on the product homepage](public/social.png)

Take One is a Windows 10 and 11 x64 recorder by Abelord Balagtas. The desktop app can record a monitor or a fixed region, mix microphone and system audio, add a movable camera overlay and annotate screenshots. This repository contains the website only. Windows packages belong in GitHub Releases.

**[Publication guide](docs/PUBLISH.md)** · [Build notes](docs/3.2.1.md) · [Verification](docs/TESTS.md) · [Content sources](docs/SOURCES.md)

## Develop locally

Use Node.js 24 and npm. Run these commands from the repository root.

```sh
npm ci --ignore-scripts
npm run build
npm test
npx playwright install --with-deps chromium
npm run e2e
python -m http.server 4173 --directory dist
```

Open http://localhost:4173/. Rebuild after editing. The generator creates a real index.html for each page, with relative navigation and assets. The browser uses native modules and no framework runtime. The local build deliberately omits public repository links and shows **Download coming soon.** Actions supplies GITHUB_REPOSITORY automatically. To exercise the GitHub integration locally, set that environment variable to OWNER/Take-One before building and testing. The tests intercept GitHub requests with fixtures. Never put a token in a public build.

## Project map

| Path | Responsibility |
| --- | --- |
| src/build.js | Static templates, navigation, site metadata, sitemap and build-time checks |
| src/content.js | Feature inventory, gallery captions, user guides and FAQ data |
| src/site.css | Responsive design, themes, focus styles and reduced motion |
| src/theme.js, src/site.js | Theme preference, menu, modal, touch controls and search |
| src/releases.js | GitHub stable release lookup, verified URL patterns and safe text rendering |
| public/ | App icon, original screenshot captures, decorative wave and social card |
| tests/ | Node validation and Playwright browser tests with axe accessibility checks |
| docs/ | Publication, provenance, build notes and verification |
| .github/workflows/pages.yml | Validation on pull requests and deployment from main |
| dist/ | Generated public output, ignored by Git |

## Routes

Home, Features, Screenshots, Download, Documentation, FAQ, Changelog, About, Privacy policy and Contact each have a dedicated page. Update src/content.js and the page templates together. The guide covers startup, video, screenshots, file storage, permissions and troubleshooting.

## Release and maintenance policy

The latest stable GitHub release supplies the version, date, notes and asset links. Earlier stable entries use GitHub's release list, with a link to the complete archive. Use a vX.Y.Z tag and the filename conventions in the publication guide. The site reads the public API without credentials. GitHub outages and rate limits may temporarily hide downloads. It never guesses an asset URL or promotes a patch as full setup.

Commit dependency changes with the lockfile. Review npm audit and update pinned Actions revisions periodically. The build uses the standard owner.github.io project URL. Custom domains require updating the canonical base in src/build.js. Keep private files, recordings and credentials out of public/ and docs/.

## Rights

No open-source license was authorized for this project. Third-party Inter and Lucide notices ship in the generated notices.txt. Desktop package distribution has separate third-party requirements.
