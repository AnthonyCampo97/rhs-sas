/* ==========================================================================
   RHS SAS · comportamiento del sitio
   Menú móvil, contadores y eventos para Google Tag Manager.
   ========================================================================== */
(function () {
  "use strict";

  var d = document;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.dataLayer = window.dataLayer || [];

  /* ---------- Modo local ----------
     En el dominio publicado las páginas se abren sin extensión (/contacto).
     Al abrir el sitio con doble clic o con Live Server esas rutas no existen,
     por lo que aquí se agrega ".html" a los enlaces internos solo en modo local. */
  var enLocal = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if (enLocal) {
    d.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (/^(https?:|mailto:|tel:|\/\/|\/|#)/.test(h)) { return; }
      var i = h.indexOf("#");
      var ruta = i === -1 ? h : h.slice(0, i);
      var ancla = i === -1 ? "" : h.slice(i);
      if (ruta === "") { return; }
      if (ruta === "." || ruta === "./") { ruta = "./index.html"; }
      else if (!/\.[a-z0-9]+$/i.test(ruta)) { ruta += ".html"; }
      a.setAttribute("href", ruta + ancla);
    });
  }

  function track(evento, datos) {
    var carga = { event: evento };
    if (datos) { for (var k in datos) { carga[k] = datos[k]; } }
    window.dataLayer.push(carga);
  }

  /* ---------- Menú móvil y submenú ---------- */
  var toggle = d.querySelector(".nav-toggle");
  var menu = d.getElementById("menu");

  function cerrarMenu() {
    if (!menu) { return; }
    menu.classList.remove("open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
    }
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var abierto = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(abierto));
      toggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });
  }

  d.querySelectorAll(".sub-toggle").forEach(function (boton) {
    boton.addEventListener("click", function () {
      var item = boton.parentElement;
      var abierto = item.classList.toggle("open");
      boton.setAttribute("aria-expanded", String(abierto));
    });
  });

  d.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      cerrarMenu();
      d.querySelectorAll(".has-sub.open").forEach(function (li) {
        li.classList.remove("open");
        li.querySelector(".sub-toggle").setAttribute("aria-expanded", "false");
      });
    }
  });

  // Cerrar el menú al seguir un enlace ancla dentro de la misma página
  if (menu) {
    menu.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (a && a.getAttribute("href") && a.getAttribute("href").indexOf("#") !== -1) { cerrarMenu(); }
    });
  }

  /* ---------- Bienvenida de portada: una vez por sesión ---------- */
  var bienvenida = d.getElementById("welcome-modal");
  if (bienvenida && typeof bienvenida.showModal === "function") {
    var claveBienvenida = "rhsWelcomeSeen";
    var bienvenidaVista = false;
    try { bienvenidaVista = window.sessionStorage.getItem(claveBienvenida) === "1"; } catch (e) {}
    if (!bienvenidaVista) {
      window.setTimeout(function () {
        try { window.sessionStorage.setItem(claveBienvenida, "1"); } catch (e) {}
        bienvenida.showModal();
      }, 500);
    }
    bienvenida.querySelectorAll("[data-welcome-close], [data-welcome-action]").forEach(function (control) {
      control.addEventListener("click", function () {
        if (bienvenida.open) { bienvenida.close(); }
      });
    });
    bienvenida.addEventListener("click", function (e) {
      if (e.target === bienvenida && bienvenida.open) { bienvenida.close(); }
    });
  }

  /* ---------- Cinta de logos de clientes ---------- */
  var clientStrip = d.querySelector(".client-strip");
  var clientStripToggle = clientStrip && clientStrip.querySelector(".client-strip__toggle");
  if (clientStrip && clientStripToggle) {
    clientStrip.classList.add("has-controls");
    clientStripToggle.addEventListener("click", function () {
      var pausada = clientStrip.classList.toggle("is-paused");
      clientStripToggle.setAttribute("aria-pressed", String(pausada));
      clientStripToggle.setAttribute("aria-label", pausada ? "Reanudar desplazamiento" : "Pausar desplazamiento");
    });
  }

  /* ---------- Contadores de cifras ---------- */
  var contadores = d.querySelectorAll("[data-count]");

  function animar(el) {
    var meta = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(meta)) { return; }
    if (reduceMotion) { el.textContent = meta.toLocaleString("es-CO"); return; }
    var inicio = null;
    var duracion = 1400;
    function paso(t) {
      if (inicio === null) { inicio = t; }
      var p = Math.min((t - inicio) / duracion, 1);
      var suave = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(meta * suave).toLocaleString("es-CO");
      if (p < 1) { window.requestAnimationFrame(paso); }
    }
    window.requestAnimationFrame(paso);
  }

  if (contadores.length && "IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { animar(en.target); obs.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    contadores.forEach(function (el) { obs.observe(el); });
  }

  /* ---------- Eventos para Google Tag Manager ---------- */
  d.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a) { return; }
    var href = a.getAttribute("href") || "";
    if (href.indexOf("tel:") === 0) {
      track("click_telefono", { ubicacion: a.getAttribute("data-pos") || "enlace" });
    } else if (href.indexOf("wa.me") !== -1) {
      track("click_whatsapp", { ubicacion: a.getAttribute("data-pos") || "enlace" });
    } else if (href.indexOf("mailto:") === 0) {
      track("click_email", { ubicacion: a.getAttribute("data-pos") || "enlace" });
    } else if (a.hasAttribute("data-cta")) {
      track("click_cotizar", { ubicacion: a.getAttribute("data-cta") });
    }
  });
})();
