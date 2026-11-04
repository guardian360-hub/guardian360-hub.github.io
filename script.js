/* =========================================================
   GUARDIAN360 — Funciones del sitio
   ========================================================= */
// Menú en celulares
const menu = document.getElementById("menu");
const burger = document.getElementById("hamburger");
if (menu && burger) {
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
}

// Animación suave al aparecer cada bloque
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
}
