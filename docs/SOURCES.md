# Product evidence

The website describes the inspected Take One 3.2.1 Windows build. The source and binary artifacts remain outside the site tree.

| Subject | Evidence from the existing package |
| --- | --- |
| Windows target, per-user installation | installer/TakeOne.iss, app/README.txt, app/package.json |
| Selected area, display selection, toolbar and live controls | main.js, area.js, strip.js, outline.html, recorder.js |
| Camera placement, camera-off migration, sound and capture fallback | recorder.js, bubble.js, main.js and app/README.txt |
| Quality limits and formats | index.html, recorder.js and mp4.js |
| Screenshot tools, shortcuts and gallery | area.js, markup.js, hotkeys.js, gallery.js and gallery-main.js |

The six lossless WebP files are captures of the app running under Electron on an isolated Linux test display. The capture panel, screenshot mode and preferences use the app window, the editor uses the selection window, the region view uses the desktop during recording, and the gallery shows the resulting test captures. The test desktop displayed Take One’s wave.svg. The gallery used a test WebM recording. No personal desktop content was used. App window captures do not show native Windows chrome. The blue decorative website background is separate from the UI. The social image is a browser capture of the homepage.

This project does not promise moving-window capture, cloud storage, automatic updating, pricing, a license, native Windows testing or a release date. Capture settings, microphone permissions and system playback depend on the PC. The public version date is taken only from GitHub. No roadmap is asserted.
