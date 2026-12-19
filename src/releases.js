export function stable(release, repo) {
  return (
    release?.draft === false &&
    release.prerelease === false &&
    typeof release.tag_name === "string" &&
    /^v?\d+\.\d+\.\d+$/.test(release.tag_name) &&
    Number.isFinite(Date.parse(release.published_at)) &&
    release.html_url ===
      "https://github.com/" + repo + "/releases/tag/" + release.tag_name
  );
}
export function assets(r, repo) {
  if (!stable(r, repo) || !Array.isArray(r.assets)) return [];
  const version = r.tag_name.replace(/^v/, "");
  return r.assets.filter((a) => {
    if (
      !a ||
      typeof a.name !== "string" ||
      a.state !== "uploaded" ||
      !Number.isSafeInteger(a.size) ||
      a.size <= 0
    )
      return false;
    const n = a.name.toLowerCase();
    return (
      [
        "takeone-setup-" + version + "-x64.exe",
        "takeone-setup-" + version + "-x64.msi",
        "takeone-windows-x64.zip",
        "takeone-portable-" + version + "-x64.zip",
        "takeone-update-" + version + "-x64.exe",
      ].includes(n) &&
      a.browser_download_url ===
        "https://github.com/" +
          repo +
          "/releases/download/" +
          r.tag_name +
          "/" +
          a.name
    );
  });
}
function add(parent, tag, text, href) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (href) el.href = href;
  parent.append(el);
  return el;
}
async function get(url) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(9000),
    credentials: "omit",
    redirect: "error",
  });
  if (res.status === 404) return null;
  if (!res.ok) throw Error();
  return res.json();
}
export async function loadReleases(repo) {
  const panel = document.querySelector("#release"),
    history = document.querySelector("#history");
  const url = "https://api.github.com/repos/" + repo + "/releases";
  let latest;
  try {
    latest = await get(url + "/latest");
    if (!panel) {
      if (stable(latest, repo))
        document.querySelector("[data-version]").textContent =
          "v" + latest.tag_name.replace(/^v/, "");
      return;
    }
    panel.replaceChildren();
    if (!stable(latest, repo)) {
      add(panel, "p", "Download coming soon.");
    } else {
      const files = assets(latest, repo);
      add(
        panel,
        "p",
        "Latest stable · " +
          latest.tag_name +
          " · " +
          latest.published_at.slice(0, 10),
      );
      if (!files.some((f) => /setup/i.test(f.name)))
        add(panel, "p", "Download coming soon.");
      for (const a of files) {
        const type = /update/i.test(a.name)
          ? "Update only"
          : /zip$/i.test(a.name)
            ? "Portable ZIP"
            : "Download for Windows";
        add(
          panel,
          "a",
          type +
            " · " +
            (type === "Portable ZIP"
              ? "Windows"
              : a.name.split(".").pop().toUpperCase()) +
            " · " +
            (a.size / 1e6).toFixed(1) +
            " MB",
          a.browser_download_url,
        ).className = "btn primary";
        add(
          panel,
          "p",
          a.name + " · " + a.size.toLocaleString("en-US") + " bytes",
        );
        if (/^sha256:[0-9a-f]{64}$/i.test(a.digest))
          add(panel, "code", a.digest);
      }
      add(panel, "h3", "Release notes");
      add(panel, "p", latest.body || "See the release on GitHub.").className =
        "notes";
      add(panel, "a", "View release on GitHub", latest.html_url).className =
        "link";
    }
  } catch {
    if (!panel) return;
    panel.textContent =
      "Release details are unavailable. Check GitHub Releases or try again later.";
  }
  try {
    const versions = ((await get(url + "?per_page=50")) || []).filter(
      (r) => stable(r, repo) && r.tag_name !== latest?.tag_name,
    );
    if (!versions.length) add(history, "p", "No older stable versions listed.");
    for (const r of versions) {
      const d = add(history, "details", "");
      add(d, "summary", r.tag_name + " · " + r.published_at.slice(0, 10));
      add(d, "p", r.body || "See GitHub for release information.").className =
        "notes";
      add(d, "a", "Release files and notes", r.html_url).className = "link";
    }
  } catch {
    history.textContent = "Older versions could not be loaded.";
  }
}
