import { chromium, firefox, webkit } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const prefix = "/Take-One/";
const server = createServer(async (req, res) => {
  try {
    const path = new URL(req.url, "http://localhost").pathname;
    if (!path.startsWith(prefix)) throw Error();
    const file =
      path.slice(prefix.length) + (path.endsWith("/") ? "index.html" : "");
    const data = await readFile("dist/" + file);
    res.setHeader(
      "Content-Type",
      {
        js: "text/javascript",
        css: "text/css",
        html: "text/html",
        webp: "image/webp",
        json: "application/json",
        svg: "image/svg+xml",
        png: "image/png",
        woff2: "font/woff2",
      }[file.split(".").pop()] || "text/plain",
    );
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const root = "http://127.0.0.1:" + server.address().port + prefix;
const repo = process.env.GITHUB_REPOSITORY;
const url = "https://github.com/" + repo + "/releases/";
const name = "TakeOne-Setup-3.2.1-x64.exe";
const asset = url + "download/v3.2.1/" + name;
const release = {
  tag_name: "v3.2.1",
  html_url: url + "tag/v3.2.1",
  draft: false,
  prerelease: false,
  published_at: "2026-01-01T00:00:00Z",
  body: "<img src=x onerror=alert(1)>",
  assets: [
    {
      name,
      browser_download_url: asset,
      size: 179083121,
      state: "uploaded",
      digest: "sha256:" + "a".repeat(64),
    },
  ],
};
const older = { ...release, tag_name: "v3.2.0", html_url: url + "tag/v3.2.0" };
const errors = [];
async function check(engine) {
  const browser = await engine.launch(
    engine === chromium && process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH }
      : {},
  );
  try {
    const context = await browser.newContext({
      colorScheme: "light",
      reducedMotion: "reduce",
      hasTouch: true,
    });
    const p = await context.newPage();
    p.setDefaultTimeout(5500);
    p.on("pageerror", (e) => errors.push(e.message));
    let mode = "good";
    await p.route("https://api.github.com/**", (route) =>
      mode === "fail"
        ? route.abort()
        : route.fulfill({
            json: route.request().url().endsWith("latest")
              ? mode === "good"
                ? release
                : { ...release, assets: [] }
              : [release, older, { ...older, prerelease: true }],
          }),
    );
    const go = async (page) => {
      assert.equal((await p.goto(root + page)).status(), 200);
      await p.evaluate(() => document.fonts.ready);
    };
    for (const width of [1440, 820, 390, 320]) {
      await p.setViewportSize({ width, height: 900 });
      for (const page of [
        "",
        "features/",
        "screenshots/",
        "download/",
        "documentation/",
        "faq/",
        "changelog/",
        "about/",
        "privacy/",
        "contact/",
      ]) {
        await go(page);
        if (repo && ["download/", "changelog/"].includes(page))
          await p.waitForSelector("#history details");
        if (
          !(await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ))
        )
          errors.push([page, width, "overflow"]);
        if (engine === chromium && [1440, 390].includes(width)) {
          const scan = await new AxeBuilder({ page: p })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
            .analyze();
          for (const v of scan.violations)
            errors.push([page, width, v.id, v.nodes.map((n) => n.target)]);
        }
      }
      if (width === 1440) {
        await p.click("nav a");
        assert.equal(p.url(), root);
      } else {
        await p.click("#menu");
        await p.click("nav a");
        assert.equal(p.url(), root);
      }
      await p.waitForSelector("html[data-dark]");
      await p.waitForLoadState();
      if (width === 820) await p.click("#theme");
    }
    await p.waitForSelector("html[data-dark]");
    assert.equal(await p.getAttribute("html", "data-dark"), "true");
    await p.click("#theme");
    await p.reload();
    await p.waitForSelector("html[data-dark]");
    assert.equal(await p.getAttribute("html", "data-dark"), "false");
    await p.evaluate(() => localStorage.clear());
    await p.emulateMedia({ colorScheme: "dark" });
    await p.reload();
    await p.waitForSelector("html[data-dark]");
    assert.equal(await p.getAttribute("html", "data-dark"), "true");
    await go("screenshots/");
    await p.click('[data-photo="0"]');
    await p.waitForSelector("dialog[open]");
    await p.keyboard.press("ArrowRight");
    assert.equal(await p.innerText("#caption"), "Recording controls");
    await p.click("#zoom-in");
    assert(await p.isVisible(".zoomed"));
    await p.click("#zoom-in");
    await p.evaluate(() => {
      let v = document.querySelector(".viewport");
      for (const type of ["touchstart", "touchend"])
        v.dispatchEvent(
          Object.assign(new Event(type), {
            touches: [{ clientX: 220, clientY: 80 }],
            changedTouches: [{ clientX: 50, clientY: 80 }],
          }),
        );
    });
    assert.equal(await p.innerText("#caption"), "Capture settings");
    await p.click("#chevron-left");
    await p.keyboard.press("Escape");
    assert(!(await p.isVisible("dialog")));
    await go("faq/");
    await p.click('.filters button:text-is("Audio")');
    await p.fill("input", "microphone");
    assert.equal(await p.locator("details:visible").count(), 1);
    await p.click("details:visible summary");
    assert(await p.isVisible("details[open]"));
    await go("documentation/");
    await p.click('a[href="#help"]');
    assert(p.url().endsWith("#help"));
    await go("download/");
    if (repo) {
      await p.waitForSelector("#release .primary");
      await p.waitForSelector("html[data-dark]");
      assert.equal(await p.getAttribute("#release .primary", "href"), asset);
      assert.equal(await p.locator("#history details").count(), 1);
      assert.equal(await p.locator("#release img").count(), 0);
      assert((await p.innerText("#release")).includes("179,083,121"));
      for (mode of ["missing", "fail"]) {
        await go("download/");
        await p.waitForFunction(
          () =>
            !document
              .querySelector("#release")
              .textContent.includes("Checking"),
        );
        assert.equal(await p.locator("#release .primary").count(), 0);
        assert(
          (await p.innerText("#release")).includes(
            mode === "missing" ? "coming soon" : "unavailable",
          ),
        );
      }
    } else assert((await p.innerText("#release")).includes("coming soon"));
    console.log(engine.name(), browser.version(), errors.length, "issues");
  } finally {
    await browser.close();
  }
}
try {
  for (const engine of (process.env.ENGINES || "chromium").split(","))
    await check({ chromium, webkit, firefox }[engine]);
  assert.deepEqual(errors, []);
} finally {
  server.close();
}
