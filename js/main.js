// Guy Snir · Pranayama — small, dependency-free behaviour
document.documentElement.classList.add("js");

// Preview another colour style from the address, e.g. ?theme=red-clay
const THEMES = ["terracotta", "red-clay", "rust", "sage-sand", "sage-clay", "terracotta-cocoa", "light-rhythm"];
const previewTheme = new URLSearchParams(location.search).get("theme");
if (THEMES.includes(previewTheme)) document.documentElement.dataset.theme = previewTheme;

// Preview a design for the pranayama section, e.g. ?poem=orbit
const POEM_DESIGNS = ["cycle", "venn", "orbit", "wave"];
const previewPoem = new URLSearchParams(location.search).get("poem");
const poemSection = document.querySelector("[data-poem]");
if (poemSection && POEM_DESIGNS.includes(previewPoem)) poemSection.dataset.poem = previewPoem;

// 1. Phone menu
const header = document.querySelector(".site-header");
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("main-nav");

const setMenu = (open, { focus = false } = {}) => {
  header.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", I18N.ui(open ? "menuClose" : "menuOpen"));
  if (open) nav.querySelector("a").focus();
  else if (focus) toggle.focus();
};
toggle.addEventListener("click", () => setMenu(!header.classList.contains("menu-open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && header.classList.contains("menu-open")) setMenu(false, { focus: true });
});
matchMedia("(min-width: 821px)").addEventListener("change", (m) => { if (m.matches) setMenu(false); });

// 2. Gentle fade-in on scroll
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  revealItems.forEach((el) => io.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("in"));
}

// 3. Card row: previous / next buttons (right-to-left aware)
document.querySelectorAll("[data-row]").forEach((section) => {
  const row = section.querySelector(".card-row");
  const rowNav = section.querySelector(".row-nav");
  const prev = section.querySelector("[data-prev]");
  const next = section.querySelector("[data-next]");
  if (!row || !rowNav || !prev || !next) return;

  const step = () => row.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap);
  // "Forward" is toward the left in Hebrew (right-to-left) and toward the right in English.
  const forward = () => (getComputedStyle(row).direction === "rtl" ? -1 : 1);
  next.addEventListener("click", () => row.scrollBy({ left: forward() * step(), behavior: "smooth" }));
  prev.addEventListener("click", () => row.scrollBy({ left: -forward() * step(), behavior: "smooth" }));

  const update = () => {
    const max = row.scrollWidth - row.clientWidth;
    const pos = Math.abs(row.scrollLeft);
    rowNav.hidden = max <= 2;
    prev.disabled = pos <= 2;
    next.disabled = pos >= max - 2;
  };
  row.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  document.addEventListener("langchange", () => { row.scrollLeft = 0; update(); });
  update();
});

// 4. Footer year
document.getElementById("year").textContent = new Date().getFullYear();
