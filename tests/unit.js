import { test } from "node:test";
import assert from "node:assert/strict";
import { assets, stable } from "../src/releases.js";
import fs from "node:fs";
const repo = "test/Take-One";
const release = {
  tag_name: "v3.2.1",
  html_url: "https://github.com/" + repo + "/releases/tag/v3.2.1",
  draft: false,
  prerelease: false,
  published_at: "2026-01-02T12:00:00Z",
};
const file = (name) => ({
  state: "uploaded",
  size: 12,
  name,
  browser_download_url:
    "https://github.com/" + repo + "/releases/download/v3.2.1/" + name,
});
test("exclude drafts, prereleases, missing files and invalid origins", () => {
  assert(stable(release, repo));
  for (const override of [
    { draft: true },
    { prerelease: true },
    { tag_name: "invalid" },
    { html_url: "https://example.com/" },
  ])
    assert(!stable({ ...release, ...override }, repo));
  const a = file("TakeOne-Setup-3.2.1-x64.exe");
  assert.deepEqual(
    assets(
      {
        ...release,
        assets: [
          file("source.zip"),
          file("TakeOne-Setup-3.2.0-x64.exe"),
          { ...a, size: 0 },
          { ...a, state: "new" },
          { ...a, browser_download_url: "javascript:alert(1)" },
          null,
        ],
      },
      repo,
    ),
    [],
  );
  assert.deepEqual(assets(release, repo), []);
});
test("setup, MSI, update and portable", () => {
  const files = [
    "TakeOne-Setup-3.2.1-x64.exe",
    "TakeOne-Setup-3.2.1-x64.msi",
    "TakeOne-Windows-x64.zip",
    "TakeOne-Update-3.2.1-x64.exe",
  ].map(file);
  assert.deepEqual(assets({ ...release, assets: files }, repo), files);
});
test("ten pages, internal links, metadata and structured data", () => {
  const pages = fs
    .readdirSync("dist", { recursive: true })
    .filter((x) => x.endsWith("index.html"));
  assert.equal(pages.length, 10);
  for (const path of pages) {
    const html = fs.readFileSync("dist/" + path, "utf8");
    for (const field of [
      "<title>",
      'name="description"',
      'property="og:image"',
      'rel="canonical"',
      "<h1>",
    ])
      assert(html.includes(field));
    assert.equal(
      JSON.parse(html.split('application/ld+json">')[1].split("</script>")[0])
        .name,
      "Take One Screen Recorder",
    );
    for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (url.startsWith("https://")) continue;
      const u = new URL(url, "http://local/" + path.replaceAll("\\", "/"));
      assert(u.origin === "http://local");
      assert(
        fs.existsSync(
          "dist" + u.pathname + (u.pathname.endsWith("/") ? "index.html" : ""),
        ),
        path + " " + url,
      );
      if (u.hash) assert(html.includes('id="' + u.hash.slice(1) + '"'));
    }
  }
  for (const f of [
    "robots.txt",
    "sitemap.xml",
    "icon.png",
    "social.png",
    "inter.woff2",
  ])
    assert(fs.existsSync("dist/" + f));
});
