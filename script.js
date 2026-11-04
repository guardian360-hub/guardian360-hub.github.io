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

/* ---------- Formulario de cotización → WhatsApp ---------- */
const WHATSAPP = "51984713695";
document.querySelectorAll(".quote-form").forEach(form => {
  const extras = form.querySelectorAll(".q-extra");
  const msg = form.querySelector(".q-msg");
  const show = () => {
    const s = form.querySelector("input[name=servicio]:checked")?.value;
    extras.forEach(x => {
      const on = x.dataset.for === s;
      x.classList.toggle("show", on);
      x.querySelectorAll("[data-req]").forEach(el => el.required = on);
    });
  };
  // Servicio elegido desde el enlace (ej. /cotizar?servicio=empresarial)
  const pre = new URLSearchParams(location.search).get("servicio");
  if (pre) { const r = form.querySelector(`input[name=servicio][value="${pre.charAt(0).toUpperCase() + pre.slice(1).toLowerCase()}"]`); if (r) r.checked = true; }
  form.querySelectorAll("input[name=servicio]").forEach(r => r.addEventListener("change", show));
  show();

  form.addEventListener("submit", e => {
    e.preventDefault();
    form.querySelectorAll(".error").forEach(el => el.classList.remove("error"));
    const bad = [...form.querySelectorAll("input, select, textarea")].filter(el => el.required && !el.checkValidity());
    const tel = form.querySelector("[name=celular]");
    if (tel.value.replace(/\D/g, "").length < 9) bad.push(tel);
    if (bad.length) {
      bad.forEach(el => el.classList.add("error"));
      msg.className = "q-msg err";
      msg.textContent = form.querySelector("[name=acepto]").checked ? "Completa todos los campos obligatorios (*)." : "Completa los campos obligatorios y acepta la Política de Privacidad.";
      bad[0].focus();
      return;
    }
    const v = n => (form.querySelector(`[name="${n}"]`)?.value || "").trim();
    const s = form.querySelector("input[name=servicio]:checked").value;
    const lines = ["Hola Guardian360, quiero cotizar un servicio:", "", "• Servicio: Plan " + s, "• Nombre: " + v("nombre"), "• Celular: " + v("celular")];
    if (v("correo")) lines.push("• Correo: " + v("correo"));
    lines.push("• Ciudad / distrito: " + v("ciudad"));
    form.querySelectorAll(`.q-extra[data-for="${s}"] [name]`).forEach(el => {
      if (el.value.trim()) lines.push("• " + el.dataset.label + ": " + el.value.trim());
    });
    if (v("mensaje")) lines.push("• Mensaje: " + v("mensaje"));
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
    msg.className = "q-msg ok";
    msg.textContent = "¡Listo! Se abrió WhatsApp con tu solicitud. Envía el mensaje y te responderemos pronto.";
  });
});
