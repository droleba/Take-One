try {
  const saved = localStorage.getItem("appearance");
  if (["light", "dark"].includes(saved))
    document.documentElement.dataset.theme = saved;
} catch {}
document.documentElement.dataset.dark =
  (document.documentElement.dataset.theme ||
    (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light")) ===
  "dark";
