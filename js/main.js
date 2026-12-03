(() => {
  "use strict";

  const CFG = window.DAYLIGHT_CONFIG || {};
  const PROYECTOS = window.DAYLIGHT_PROYECTOS || [];
  const CLIENTES = window.DAYLIGHT_CLIENTES || [];
  const TESTIMONIOS = window.DAYLIGHT_TESTIMONIOS || [];

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const CATEGORIAS = { web: "Web", movil: "Móvil", sistemas: "Sistemas", ia: "IA" };

  /* ---------- Enlaces de contacto ---------- */
  const waUrl = (texto = CFG.whatsappMensaje) =>
    `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(texto)}`;
  const mailUrl = (asunto = "Cotización de proyecto", cuerpo = "") =>
    `mailto:${CFG.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

  function fillContact() {
    $$("[data-wa-link]").forEach((a) => (a.href = waUrl()));
    $$("[data-mail-link]").forEach((a) => (a.href = mailUrl()));
    $$("[data-mail-text]").forEach((el) => (el.textContent = CFG.correo));
    $$("[data-tel-text]").forEach((el) => (el.textContent = CFG.telefonoVisible));
    $$("[data-tel]").forEach((a) => {
      a.textContent = CFG.telefonoVisible;
      a.href = `tel:+${CFG.whatsapp}`;
    });
    $$("[data-ubicacion]").forEach((el) => (el.textContent = CFG.ubicacion));
    $$("[data-sitio]").forEach((el) => (el.textContent = CFG.sitio));
    $$("[data-horario]").forEach((el) => (el.textContent = CFG.horario));
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  }

  /* ---------- Navegación ---------- */
  function initNav() {
    const header = $(".site-header");
    const toggle = $(".nav__toggle");
    const menu = $("#menu");

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      menu.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", (e) => e.target.closest("a") && setOpen(false));
    document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));

    const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 8);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Resalta la sección visible
    const links = $$('.nav__menu a[href^="#"]:not(.btn)');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((l) => l.classList.toggle("is-current", l.getAttribute("href") === `#${en.target.id}`));
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const sec = $(l.getAttribute("href"));
      if (sec) io.observe(sec);
    });
  }

  /* ---------- Animaciones de entrada y contadores ---------- */
  function initReveal() {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12 }
    );
    $$(".reveal").forEach((el) => io.observe(el));
  }

  function initCounters() {
    const els = $$("[data-count]");
    const run = (el) => {
      const target = Number(el.dataset.count);
      if (prefersReduced) return (el.textContent = target);
      const t0 = performance.now();
      const dur = 1400;
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          run(en.target);
          io.unobserve(en.target);
        }
      })
    );
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Proyectos ---------- */
  const coverHTML = (p) =>
    p.imagen
      ? `<img src="${esc(p.imagen)}" alt="" loading="lazy" />`
      : `<div class="cover-art"><div class="petals"></div><span class="cover-art__label">${esc(CATEGORIAS[p.categoria] || "Proyecto")}</span></div>`;

  function renderProjects(filter = "todos") {
    const grid = $("#projects-grid");
    const list = PROYECTOS.map((p, i) => ({ ...p, i })).filter((p) => filter === "todos" || p.categoria === filter);
    grid.innerHTML = list.length
      ? list
          .map(
            (p, k) => `
        <button class="project" type="button" data-index="${p.i}" style="animation-delay:${k * 60}ms" aria-label="Ver detalle: ${esc(p.titulo)}">
          <div class="project__cover">
            ${coverHTML(p)}
            <span class="project__badge">${esc(CATEGORIAS[p.categoria] || p.categoria)}</span>
          </div>
          <div class="project__body">
            <p class="project__client">${esc(p.cliente)}</p>
            <h3>${esc(p.titulo)}</h3>
            <p>${esc(p.resumen)}</p>
            <ul class="tags">${(p.tecnologias || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            <p class="project__result"><span>${esc(p.resultado || "")}</span><span aria-hidden="true">→</span></p>
          </div>
        </button>`
          )
          .join("")
      : `<p>Aún no hay proyectos en esta categoría.</p>`;
  }

  function initProjects() {
    renderProjects();
    $$(".chip").forEach((chip) =>
      chip.addEventListener("click", () => {
        $$(".chip").forEach((c) => {
          c.classList.toggle("is-active", c === chip);
          c.setAttribute("aria-pressed", String(c === chip));
        });
        renderProjects(chip.dataset.filter);
      })
    );

    const modal = $("#project-modal");
    $("#projects-grid").addEventListener("click", (e) => {
      const card = e.target.closest(".project");
      if (!card) return;
      const p = PROYECTOS[Number(card.dataset.index)];
      $("#modal-cover").innerHTML = coverHTML(p);
      $("#modal-client").textContent = p.cliente;
      $("#modal-title").textContent = p.titulo;
      $("#modal-detail").textContent = p.detalle || p.resumen;
      $("#modal-result").textContent = p.resultado ? `Resultado: ${p.resultado}` : "";
      $("#modal-tags").innerHTML = (p.tecnologias || []).map((t) => `<li>${esc(t)}</li>`).join("");
      const link = $("#modal-link");
      link.hidden = !p.enlace;
      if (p.enlace) link.href = p.enlace;
      modal.showModal();
    });
    $(".modal__close").addEventListener("click", () => modal.close());
    $("[data-close-modal]").addEventListener("click", () => modal.close());
    modal.addEventListener("click", (e) => e.target === modal && modal.close());
  }

  /* ---------- Clientes y testimonios ---------- */
  const initials = (n) =>
    n
      .split(/\s+/)
      .filter((w) => w.length > 2) // omite "de", "la", "y"…
      .slice(0, 3)
      .map((w) => w[0].toUpperCase())
      .join("");

  function initClients() {
    const item = (c, hidden) => `
      <li class="client"${hidden ? ' aria-hidden="true"' : ""}>
        <span class="client__logo">${c.logo ? `<img src="${esc(c.logo)}" alt="" />` : esc(initials(c.nombre))}</span>
        <div><strong>${esc(c.nombre)}</strong><span>${esc(c.sector)}</span></div>
      </li>`;
    // Con pocos clientes se muestran fijos; con 5 o más, en carrusel continuo (lista duplicada)
    const animado = CLIENTES.length >= 5 && !prefersReduced;
    $(".marquee").classList.toggle("is-static", !animado);
    $("#clients-track").innerHTML =
      CLIENTES.map((c) => item(c)).join("") + (animado ? CLIENTES.map((c) => item(c, true)).join("") : "");

    $("#testimonials").hidden = TESTIMONIOS.length === 0;
    $("#testimonials").innerHTML = TESTIMONIOS.map(
      (t) => `
      <figure class="quote reveal">
        <blockquote>${esc(t.texto)}</blockquote>
        <figcaption><strong>${esc(t.autor)}</strong><span>${esc(t.puesto)}</span></figcaption>
      </figure>`
    ).join("");
  }

  /* ---------- Formulario de contacto ---------- */
  function initForm() {
    const form = $("#contact-form");
    const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

    const validate = () => {
      let firstBad = null;
      $$("[required]", form).forEach((input) => {
        const v = input.value.trim();
        const ok = input.type === "email" ? emailOk(v) : v.length > 1;
        input.closest(".field").classList.toggle("is-invalid", !ok);
        input.setAttribute("aria-invalid", String(!ok));
        if (!ok && !firstBad) firstBad = input;
      });
      if (firstBad) firstBad.focus();
      return !firstBad;
    };

    form.addEventListener("input", (e) => {
      const f = e.target.closest(".field.is-invalid");
      if (f) f.classList.remove("is-invalid");
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate()) return;
      const d = Object.fromEntries(new FormData(form));
      const via = e.submitter?.dataset.via || "correo";
      const texto =
        `Hola, soy ${d.nombre}${d.empresa ? ` de ${d.empresa}` : ""}.\n` +
        `Tipo de proyecto: ${d.tipo}\n\n${d.mensaje}\n\nMi correo: ${d.correo}`;
      if (via === "whatsapp") {
        window.open(waUrl(texto), "_blank", "noopener");
      } else {
        location.href = mailUrl(`Cotización: ${d.tipo} — ${d.nombre}`, texto);
      }
    });
  }

  /* ---------- Chat en vivo ---------- */
  function loadTawk() {
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://embed.tawk.to/${encodeURIComponent(CFG.tawkPropertyId)}/${encodeURIComponent(CFG.tawkWidgetId)}`;
    s.charset = "UTF-8";
    s.setAttribute("crossorigin", "*");
    document.head.appendChild(s);
    document.body.classList.add("tawk-on");
    $$("[data-open-chat]").forEach((b) =>
      b.addEventListener("click", () => window.Tawk_API.maximize && window.Tawk_API.maximize())
    );
  }

  function initBuiltInChat() {
    const panel = $("#chat");
    const body = $("#chat-body");
    const quick = $("#chat-quick");
    const form = $("#chat-form");
    const input = $("#chat-input");
    const fabBtn = $(".fab__btn--chat");
    const historial = [];
    let started = false;

    const add = (html, who = "bot") => {
      const el = document.createElement("div");
      el.className = `msg msg--${who}`;
      el.innerHTML = html;
      body.appendChild(el);
      body.scrollTop = body.scrollHeight;
      return el;
    };

    const botSay = (html, delay = 650) =>
      new Promise((res) => {
        const typing = add("<i></i><i></i><i></i>");
        typing.classList.add("msg--typing");
        setTimeout(() => {
          typing.remove();
          add(html);
          res();
        }, prefersReduced ? 0 : delay);
      });

    const RESPUESTAS = {
      "Quiero cotizar": "¡Excelente! Cuéntanos en pocas palabras qué necesitas (tipo de sistema, para qué lo usarías y si tienes fecha objetivo).",
      "¿Qué servicios ofrecen?": "Desarrollamos sitios y apps web, apps móviles, sistemas empresariales (POS, inventarios, facturación, CRM) y automatizaciones con IA. ¿Cuál te interesa?",
      "¿Cuánto tarda un proyecto?": "Un sitio web toma de 2 a 4 semanas; un sistema a la medida, de 6 a 12 semanas según su alcance. Cada 2 semanas ves avances funcionando.",
      "Hablar con un asesor": "Con gusto. Escribe tu duda y te conecto con un asesor por WhatsApp para que te responda en tiempo real.",
    };

    const renderQuick = (items) => {
      quick.innerHTML = items.map((q) => `<button type="button">${esc(q)}</button>`).join("");
    };

    const offerHandoff = () => {
      const resumen = historial.map((m) => `• ${m}`).join("\n");
      const texto = `Hola Daylight S.C., vengo del chat de su sitio web:\n${resumen}`;
      add(
        `Un asesor puede continuar contigo ahora mismo:<br>` +
          `<a href="${esc(waUrl(texto))}" target="_blank" rel="noopener">Continuar en WhatsApp →</a><br>` +
          `<a href="${esc(mailUrl("Mensaje desde el chat del sitio", texto))}">Prefiero correo →</a>`
      );
    };

    const handleUser = async (texto) => {
      texto = texto.trim();
      if (!texto) return;
      add(esc(texto), "user");
      historial.push(texto);
      quick.innerHTML = "";
      if (RESPUESTAS[texto]) {
        await botSay(RESPUESTAS[texto]);
        if (texto === "¿Qué servicios ofrecen?" || texto === "¿Cuánto tarda un proyecto?") {
          renderQuick(["Quiero cotizar", "Hablar con un asesor"]);
        }
        return;
      }
      await botSay("¡Gracias! Ya tenemos tu mensaje.");
      offerHandoff();
    };

    const open = async () => {
      panel.hidden = false;
      fabBtn.setAttribute("aria-expanded", "true");
      input.focus();
      if (!started) {
        started = true;
        await botSay("¡Hola! 👋 Somos Daylight S.C. ¿En qué te podemos ayudar hoy?", 400);
        renderQuick(Object.keys(RESPUESTAS));
      }
    };
    const close = () => {
      panel.hidden = true;
      fabBtn.setAttribute("aria-expanded", "false");
      fabBtn.focus();
    };

    $$("[data-open-chat]").forEach((b) =>
      b.addEventListener("click", () => (panel.hidden ? open() : b === fabBtn ? close() : input.focus()))
    );
    $(".chat__close").addEventListener("click", close);
    document.addEventListener("keydown", (e) => e.key === "Escape" && !panel.hidden && close());
    quick.addEventListener("click", (e) => e.target.matches("button") && handleUser(e.target.textContent));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      handleUser(input.value);
      input.value = "";
    });
  }

  /* ---------- Inicio ---------- */
  fillContact();
  initNav();
  initProjects();
  initClients();
  initForm();
  initReveal();
  initCounters();
  if (CFG.tawkPropertyId && CFG.tawkWidgetId) loadTawk();
  else initBuiltInChat();
})();
