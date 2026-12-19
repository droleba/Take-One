import { loadReleases } from "./releases.js";
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const root = document.documentElement,
  { base, repo } = root.dataset;
const theme = $("#theme"),
  dark = matchMedia("(prefers-color-scheme: dark)");
function sync() {
  const d =
    (root.dataset.theme || (dark.matches ? "dark" : "light")) === "dark";
  root.dataset.dark = d;
  theme.ariaLabel = d ? "Switch to light theme" : "Switch to dark theme";
}
sync();
dark.addEventListener("change", sync);
theme.onclick = () => {
  root.dataset.theme = root.dataset.dark === "true" ? "light" : "dark";
  sync();
  try {
    localStorage.setItem("appearance", root.dataset.theme);
  } catch {}
};
const menu = $("#menu");
function toggle(open) {
  menu.setAttribute("aria-expanded", open);
  $("#nav").classList.toggle("open", open);
}
menu.onclick = () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  toggle(open);
  if (open) requestAnimationFrame(() => $("nav a").focus());
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#nav").classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
if ($(".filters")) {
  let category = "All";
  const field = $("input");
  function filter() {
    const query = field.value.trim().toLowerCase();
    for (const d of all("details"))
      d.hidden =
        !(category === "All" || category === d.dataset.cat) ||
        !d.textContent.toLowerCase().includes(query);
    $("#empty").hidden = !!$("details:not([hidden])");
  }
  field.oninput = filter;
  for (const b of all(".filters button"))
    b.onclick = () => {
      category = b.textContent;
      for (const a of all(".filters button"))
        a.setAttribute("aria-pressed", a === b);
      filter();
    };
}
const dlg = $("dialog"),
  viewport = $(".viewport"),
  img = $("dialog img");
let slides, index, first;
function zoom(on) {
  viewport.classList.toggle("zoomed", on);
  $("#zoom-in").setAttribute("aria-pressed", on);
  viewport.scrollTo(0, 0);
}
function show(n) {
  index = (n + slides.length) % slides.length;
  const [file, title, desc] = slides[index];
  img.src = base + file + ".webp";
  img.alt = title;
  $("#caption").textContent = title;
  $("#note").textContent = index + 1 + " / " + slides.length + " · " + desc;
  zoom(false);
  if (!dlg.open) dlg.showModal();
}
for (const btn of all("[data-photo]"))
  btn.onclick = async () => {
    try {
      slides ??= await fetch(base + "shots.json").then((r) => r.json());
      show(+btn.dataset.photo);
    } catch {
      alert("Could not load the gallery. Check your connection and try again.");
    }
  };
$("#x").onclick = () => dlg.close();
$("#zoom-in").onclick = img.onclick = () =>
  zoom(!viewport.classList.contains("zoomed"));
$("#chevron-left").onclick = () => show(index - 1);
$("#chevron-right").onclick = () => show(index + 1);
dlg.onkeydown = (e) => {
  if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
    show(index + (e.key === "ArrowLeft" ? -1 : 1));
  }
};
viewport.ontouchstart = (e) =>
  (first = e.touches.length === 1 ? e.touches[0] : null);
viewport.ontouchend = (e) => {
  if (!first || viewport.classList.contains("zoomed")) return;
  const end = e.changedTouches[0],
    dx = end.clientX - first.clientX;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(end.clientY - first.clientY))
    show(index - Math.sign(dx));
  first = null;
};
if (repo && ($("#release") || $("[data-version]"))) loadReleases(repo);
