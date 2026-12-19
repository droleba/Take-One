import fs from "node:fs";
import { shots, features, faq, docs } from "./content.js";
const repo = process.env.GITHUB_REPOSITORY || "";
if (repo && !/^[a-z\d-]+\/Take-One$/i.test(repo))
  throw Error("Check repository name");
const remote = "https://github.com/" + repo;
const root = repo
  ? "https://" +
    repo.split("/")[0].toLowerCase() +
    ".github.io/" +
    repo.split("/")[1] +
    "/"
  : "https://localhost/";
const pages = {
  home: [
    "Home",
    "Record your Windows screen, add your voice and webcam, and annotate screenshots with Take One.",
  ],
  features: [
    "Features",
    "Choose what to record, control the sound and keep your captures organized on your PC.",
  ],
  screenshots: [
    "Screenshots",
    "Explore the capture panel, recording controls and gallery. These images come from Take One 3.2.1 running in an Electron test environment.",
  ],
  download: [
    "Download",
    "Take One Screen Recorder for Windows 10 and 11 · x64",
  ],
  documentation: [
    "Documentation",
    "From your first recording to finding the finished file.",
  ],
  faq: [
    "FAQ",
    "Find answers about recording, devices, installation and saved files.",
  ],
  about: ["About", "A Windows screen recorder by Abelord Balagtas."],
  changelog: [
    "Changelog",
    "Stable versions, improvements, fixes and known issues.",
  ],
  privacy: [
    "Privacy policy",
    "How the website and desktop app handle your information.",
  ],
  contact: [
    "Contact",
    "Report a problem, suggest a feature or ask a question.",
  ],
};
fs.rmSync("dist", { recursive: true, force: true });
fs.cpSync("public", "dist", { recursive: true });
for (const f of ["site.css", "site.js", "releases.js", "theme.js"])
  fs.copyFileSync("src/" + f, "dist/" + f);
fs.copyFileSync(
  "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  "dist/inter.woff2",
);
fs.writeFileSync(
  "dist/notices.txt",
  ["lucide-static", "@fontsource-variable/inter"]
    .map(
      (p) =>
        p + "\n" + fs.readFileSync("node_modules/" + p + "/LICENSE", "utf8"),
    )
    .join("\n"),
);
const icon = (n) =>
  fs
    .readFileSync("node_modules/lucide-static/icons/" + n + ".svg", "utf8")
    .replace("<svg", '<svg aria-hidden="true"');
const windows =
  '<svg viewBox="0 0 21 21" fill="currentColor" aria-hidden="true"><path d="M0 0H10V10H0ZM11 0H21V10H11ZM0 11H10V21H0ZM11 11H21V21H11Z"/></svg>';
const path = (k) => (k === "home" ? "" : k + "/");
const keys = Object.keys(pages);
const list = (arr, fn) => arr.map(fn).join("");
const accordion = (arr) =>
  list(
    arr,
    ([cat, q, a]) =>
      `<details data-cat="${cat}"><summary>${q}${icon("plus")}</summary><p>${a}</p></details>`,
  );
const article = (arr) =>
  list(arr, ([title, body]) => `<h3>${title}</h3><p>${body}</p>`);
const titles = {
  about: "About Take One",
  faq: "Frequently asked questions",
  download: "Download Take One",
  features: "Capture tools",
  screenshots: "Inside Take One",
};
const issue = (text, query = "") =>
  repo
    ? `<a class="link" href="${remote}/issues${query}">${text} ${icon("arrow-up-right")}</a>`
    : "";
const project = repo
  ? `<a class="link" href="${remote}">GitHub ${icon("arrow-up-right")}</a>`
  : "";
for (const [key, [label, desc]] of Object.entries(pages)) {
  const home = key === "home",
    base = home ? "./" : "../";
  const link = (to, body = pages[to][0], style = "") =>
    `<a class="${style}" href="${base + path(to)}" ${key === to ? 'aria-current="page"' : ""}>${body}</a>`;
  const brand = link(
    "home",
    `<img src="${base}icon.png" width="36" height="36" alt="">Take One`,
    "brand",
  );
  const dl = link("download", windows + "Download for Windows", "btn primary");
  const view = (to, text) => link(to, text + icon("arrow-right"), "link");
  const photo = (i, cls = "") =>
    `<button class="photo ${cls}" data-photo="${i}" aria-label="Enlarge ${shots[i][1]}"><img src="${base}${shots[i][0]}.webp" alt="${shots[i][1]}" ${cls === "heroShot" ? 'fetchpriority="high"' : 'loading="lazy"'}><span>${icon("expand")}</span></button>`;
  const cards = (full) =>
    `<div class="grid">${list(features.slice(0, full ? 9 : 3), ([ic, title, short, long, i], j) => `<article class="card"><span class="tile">${icon(ic)}</span><h${full ? 2 : 3}>${title}</h${full ? 2 : 3}><p>${short}</p>${full ? `<p>${long}</p><button class="link" data-photo="${i}">View ${shots[i][1].toLowerCase()} ${icon("expand")}</button>` : ""}</article>`)}</div>`;
  const gallery = (ids) =>
    `<div class="grid">${list(ids, (i) => `<article>${photo(i, "shot")}<h${home ? 3 : 2}>${shots[i][1]}</h${home ? 3 : 2}><p>${shots[i][2]}</p></article>`)}</div>`;
  const history = `<section><h2>${key === "download" ? "Previous versions" : "Published releases"}</h2><div id="history"></div>${repo ? `<a class="link" href="${remote}/releases">All GitHub releases ${icon("arrow-up-right")}</a>` : ""}</section>`;
  const unavailable = "<p>Download coming soon.</p>";
  const releases = `<div id="release" aria-live="polite">${repo ? "Checking GitHub Releases…" : unavailable}</div>`;
  const body = {
    home: `<section class="hero"><div class="wrap split"><div class="pitch"><div class="badge">${windows} Windows 10 &amp; 11</div><h1>Take One<br><em>Screen Recorder</em></h1><p>Record your screen, add a webcam overlay, and annotate screenshots. Save your captures on your PC.</p><div class="row">${dl}${link("features", "Explore features " + icon("arrow-right"), "btn")}</div><div class="meta">${icon("shield-check")} No account required <b>·</b> <span data-version>v3.2.1</span> <b>·</b> 64-bit</div></div><div class="showcase">${photo(0, "heroShot")}</div></div></section>
 <section class="wrap block"><div class="heading"><h2>Capture your way</h2>${view("features", "All features")}</div>${cards(false)}</section>
 <section class="tint"><div class="wrap block"><div class="heading"><h2>Inside Take One</h2>${view("screenshots", "All screenshots")}</div>${gallery([1, 4, 5])}</div></section>
 <section class="wrap block questions"><div><h2>Common questions</h2>${view("faq", "Browse all FAQs")}</div><div>${accordion(faq.slice(0, 4))}</div></section>
 <section class="tint"><div class="wrap block heading"><h2>Ready for your first take?</h2>${dl}</div></section>`,
    features: cards(true),
    screenshots: gallery([0, 1, 2, 3, 4, 5]),
    faq: `<div class="narrow"><label class="search">${icon("search")}<input type="search" placeholder="Search questions and answers" aria-label="Search frequently asked questions"></label><div class="row filters">${list(["All", ...new Set(faq.map((f) => f[0]))], (v) => `<button aria-pressed="${v === "All"}">${v}</button>`)}</div>${accordion(faq)}<p id="empty" role="status" hidden>No matching answers. Try another term or category.</p></div>`,
    documentation: `<div class="guide"><aside>${list(docs, ([id, t]) => `<a href="#${id}">${t}</a>`)}${link("download")}${link("contact")}</aside><div class="prose">${list(docs, ([id, t, items], i) => `<section id="${id}"><h2>${t}</h2>${article(items)}${i < 4 ? photo([0, 1, 4, 5][i], "shot") : ""}</section>`)}</div></div>`,
    download: `<div class="narrow prose"><section class="card"><img src="../icon.png" width="60" height="60" alt=""><h2>Take One Screen Recorder</h2>${releases}<p>Documented build 3.2.1 · Full setup 179.1 MB · Unsigned</p><details><summary>Verify the 3.2.1 setup file ${icon("plus")}</summary><p>Run this command in PowerShell from the download folder. Compare the resulting SHA-256 with the value below before running setup.</p><code>Get-FileHash .\\TakeOne-Setup-3.2.1-x64.exe -Algorithm SHA256</code><code>b6543782e12a6ee60ea9efd8ee56ce319ec7f6ab1489b9a2d5dca926522ae787</code></details></section>
 <section><h2>System requirements</h2><p>Windows 10 or 11 on an x64 PC. Allow disk space for recordings and temporary MP4 conversion files. A microphone and a camera are optional.</p></section>
 <section><h2>Installation</h2><ol><li>Choose the full setup file for a new installation. For updates, finish recording and quit Take One from the tray.</li><li>Verify the file and follow the setup prompts. If using the portable ZIP, extract the entire folder and run TakeOne.exe.</li><li>Launch Take One and hover over the tab at the right edge of your screen.</li></ol>${view("documentation", "Read the setup guide")}</section>${history}${view("changelog", "See changelog")}</div>`,
    changelog: `<div class="narrow prose">${releases}${history}<section><h2>3.2.1 · Build notes</h2>${article(
      [
        [
          "Webcam fix",
          "Switching off the webcam keeps it off across recordings and restarts. This update also resets the camera to Off once.",
        ],
        [
          "Recording behavior",
          "Turning on the webcam mid-recording enables it for the current take only. Set it before capture to keep it on for future takes.",
        ],
        [
          "Known limits",
          "The build is unsigned. Compatibility mode uses a lower frame rate and cannot record system playback.",
        ],
      ],
    )}${view("download", "Windows downloads")}</section></div>`,
    about: `<div class="prose narrow"><section><h2>From a quick screenshot to a walkthrough</h2><p>Take One brings screen recording and screenshot editing into a compact Windows toolbar. You can frame a detail, explain it with your voice, then find the finished file in a local gallery.</p><p>Abelord Balagtas developed Take One using Electron. The Windows package includes FFmpeg for MP4 conversion. The website documents version 3.2.1.</p><div class="row">${project}${view("contact", "Contact the developer")}${view("changelog", "Version history")}</div></section></div>`,
    privacy: `<div class="narrow prose"><section><h2>On this website</h2><p>This site stores your chosen theme in your browser. Clear site data to remove it. There are no analytics scripts, advertising trackers or contact forms.</p><p>GitHub Pages serves the published site. The homepage, downloads and changelog request public release metadata from GitHub. GitHub can receive connection details such as your IP address. Its <a class="link" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">privacy statement</a> covers hosting, downloads and public issues.</p></section><section><h2>In the desktop app</h2><p>Take One saves preferences and recordings locally. It uses the selected display and any enabled camera, microphone and system audio. The webcam and microphone may stay active while paused. Stop recording to release them.</p><p>The capture workflow does not upload recordings. Your Windows backup or sync settings may copy files elsewhere. Clipboard history can retain copied screenshots. Windows voice typing may use online speech recognition.</p><p>Delete captures from the gallery and empty the Recycle Bin to remove the local originals. Uninstalling leaves captures in Videos → Take One.</p>${view("contact", "Privacy questions")}</section></div>`,
    contact: `<div class="narrow prose"><section><h2>Contact Abelord Balagtas</h2><p>${repo ? "Use GitHub Issues for public support. Sign in to GitHub to submit a report." : "Public support opens with the GitHub repository. No private email address has been provided."} Never post passwords, private recordings or other sensitive information.</p>${article([["Report a bug", "Include your Windows and Take One versions, capture mode, steps to reproduce and exact error message."]])}${issue("Report a bug", "/new?title=Bug%3A%20")}<h3>Request a feature</h3><p>Describe what you need to do and which part of your workflow could be improved.</p>${issue("Request a feature", "/new?title=Feature%3A%20")}<h3>Other questions</h3><div class="row">${issue("Open a discussion in Issues", "/new")}${view("faq", "Browse FAQs")}</div></section></div>`,
  }[key];
  const title = home
    ? "Take One Screen Recorder | Windows Screen Recording Software"
    : label + " | Take One Screen Recorder";
  const url = root + path(key);
  const dialog = `<dialog aria-label="Screenshot viewer"><div class="heading"><strong id="caption"></strong><div class="row">${list(["zoom-in", "chevron-left", "chevron-right", "x"], (n, i) => `<button id="${n}" aria-label="${["Toggle zoom", "Previous screenshot", "Next screenshot", "Close viewer"][i]}">${icon(n)}</button>`)}</div></div><div class="viewport"><img alt=""></div><p id="note" aria-live="polite"></p></dialog>`;
  fs.mkdirSync("dist/" + path(key), { recursive: true });
  fs.writeFileSync(
    "dist/" + path(key) + "index.html",
    `<!doctype html><html lang="en" data-repo="${repo}" data-base="${base}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'self'; connect-src 'self' https://api.github.com; object-src 'none'; base-uri 'none'; form-action 'none'"><title>${title}</title><meta name="description" content="${desc}"><link rel="icon" href="${base}icon.png"><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${root}social.png"><meta name="twitter:card" content="summary_large_image">
 <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Take One Screen Recorder", applicationCategory: "MultimediaApplication", operatingSystem: "Windows 10/11 x64", url: root, author: { "@type": "Person", name: "Abelord Balagtas" } })}</script>
 <script src="${base}theme.js"></script><link rel="stylesheet" href="${base}site.css"><script type="module" src="${base}site.js"></script></head><body><a class="skip" href="#main">Skip to content</a>
 <header><div class="wrap top">${brand}<nav id="nav" aria-label="Main">${list(keys.slice(0, 7), (k) => link(k))}${project}</nav><div class="actions"><button id="theme" aria-label="Switch theme">${icon("moon")}${icon("sun")}</button>${link("download", icon("download") + "Download", "btn primary")}<button id="menu" aria-expanded="false" aria-controls="nav" aria-label="Menu">${icon("menu")}</button></div></div></header>
 <main id="main">${home ? body : `<div class="intro"><div class="wrap"><h1>${titles[key] || label}</h1><p>${desc}</p></div></div><div class="wrap block">${body}</div>`}</main>
 <footer><div class="wrap"><div class="row">${brand}${list(keys.slice(1), (k) => link(k))}${project}</div><p>Developed by Abelord Balagtas · <a href="${base}notices.txt">Third-party notices</a></p></div></footer>${dialog}</body></html>`,
  );
}
fs.writeFileSync(
  "dist/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    list(keys, (k) => "<url><loc>" + root + path(k) + "</loc></url>") +
    "</urlset>",
);
fs.writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + root + "sitemap.xml\n",
);
fs.writeFileSync("dist/shots.json", JSON.stringify(shots));
