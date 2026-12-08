/* =========================================================
   Portafolio · interacciones (JavaScript puro, sin librerías)
   1. Menú móvil
   2. Enlace activo del menú según la sección visible
   3. Animación de entrada al hacer scroll
   4. Modal con el resumen de cada proyecto
   5. FAQ: solo una pregunta abierta a la vez
   6. Año automático en el footer
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- 1. Menú móvil ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.setAttribute("aria-label", open ? "Abrir menú" : "Cerrar menú");
    menu.classList.toggle("open", !open);
  });

  // cerrar el menú al elegir una opción
  menu.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      menu.classList.remove("open");
    })
  );

  /* ---------- 2. Enlace activo ---------- */
  const navLinks = [...document.querySelectorAll(".nav-links a")];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  /* ---------- 3. Animación de entrada ---------- */
  const revealTargets = document.querySelectorAll(
    ".hero-text, .hero-photo, .title, .section-lead, .project-card, .service, .about-photos, .about-text, .job, .faq details, .footer-cta"
  );
  revealTargets.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = (i % 3) * 80 + "ms"; // pequeño desfase entre tarjetas
  });

  const revealer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealTargets.forEach((el) => revealer.observe(el));

  /* ---------- 4. Modal de proyecto ---------- */
  const modal = document.getElementById("project-modal");
  const fields = {
    title: modal.querySelector("#m-title mark"),
    desc: modal.querySelector("#m-desc"),
    year: modal.querySelector("#m-year"),
    service: modal.querySelector("#m-service"),
    client: modal.querySelector("#m-client"),
    tools: modal.querySelector("#m-tools"),
    link: modal.querySelector("#m-link"),
    thumb: modal.querySelector("#m-thumb"),
  };
  let lastFocus = null;

  function openProject(card) {
    const d = card.dataset;
    fields.title.textContent = d.title;
    fields.desc.textContent = d.desc;
    fields.year.textContent = d.year;
    fields.service.textContent = d.service;
    fields.client.textContent = d.client;
    fields.tools.textContent = d.tools;
    // enlace al caso en Behance (atributo data-link de cada tarjeta)
    fields.link.href = d.link || "https://www.behance.net/cynthiaarancib";

    // reutiliza los colores de la miniatura de la tarjeta
    const thumb = card.querySelector(".thumb");
    fields.thumb.className = "modal-thumb " + thumb.className;
    fields.thumb.style.cssText = thumb.getAttribute("style") || "";
    fields.thumb.innerHTML = thumb.innerHTML;

    lastFocus = document.activeElement;
    modal.showModal();
  }

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openProject(card));
  });

  modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
  // cerrar al hacer clic fuera del contenido
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
  modal.addEventListener("close", () => lastFocus && lastFocus.focus());

  /* ---------- 5. FAQ tipo acordeón ---------- */
  const faqs = document.querySelectorAll(".faq details");
  faqs.forEach((item) =>
    item.addEventListener("toggle", () => {
      if (item.open) faqs.forEach((other) => other !== item && (other.open = false));
    })
  );

  /* ---------- 6. Año del footer ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
