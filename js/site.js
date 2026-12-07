document.documentElement.classList.add("js");

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "Menu";
    }
  });
}

// Hero checklist: each line ticks in once on load
const proof = document.querySelector(".proof");
if (proof) {
  proof.querySelectorAll("li, .proof-foot").forEach((el, i) => el.style.setProperty("--i", i));
  requestAnimationFrame(() => proof.classList.add("run"));
}

// Footer year
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

// Case studies: highlight the section in view, and show reading progress
const toc = document.querySelector(".toc");
if (toc) {
  const links = [...toc.querySelectorAll("a")];
  const byId = new Map(links.map((a) => [a.hash.slice(1), a]));
  const setActive = (id) => {
    links.forEach((a) => a.removeAttribute("aria-current"));
    const a = byId.get(id);
    if (!a) return;
    a.setAttribute("aria-current", "true");
    if (getComputedStyle(toc).overflowX === "auto") toc.scrollTo({ left: a.offsetLeft - 16 });
  };
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
    { rootMargin: "-25% 0px -65% 0px" }
  );
  document.querySelectorAll(".cs-sec").forEach((s) => io.observe(s));
  setActive(links[0]?.hash.slice(1));
}
const bar = document.querySelector(".read-progress i");
if (bar) {
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}
