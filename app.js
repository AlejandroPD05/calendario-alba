(() => {
  "use strict";

  const datos = window.CALENDARIO;
  const CLAVE = `calendario.abiertas.${datos.anio}.v1`;
  const MES = 11; // diciembre (0 = enero)

  // Orden de colocación (desordenado, como en un calendario de cartón)
  const ORDEN = [7, 15, 1, 22, 24, 4, 20, 13, 9, 16, 11, 18, 2, 14, 12, 23, 3, 6, 19, 10, 21, 5, 17, 8];
  // Tamaño de cada caja [columnas, filas]; el resto ocupa 1×1
  const TAMANO = {
    24: [2, 2], 1: [2, 1], 11: [2, 1], 17: [2, 1], 3: [2, 1], 22: [2, 1],
    13: [1, 2], 6: [1, 2], 20: [1, 2], 9: [1, 2],
  };
  const COLOR = {
    crema: [7, 4, 22, 16, 13, 18, 2, 23, 10, 5],
    rojo: [1, 9, 11, 14, 6, 19, 21],
    granate: [15, 20, 12, 3, 17, 8],
  };
  const colorDe = (n) => n === 24 ? "oro" : Object.keys(COLOR).find((k) => COLOR[k].includes(n));

  const $ = (id) => document.getElementById(id);
  const rejilla = $("rejilla");
  const dialogo = $("sorpresa");

  // ?hoy=2026-12-10 simula otra fecha, pero solo en tu PC (localhost):
  // publicada, la web usa siempre la fecha real y no se puede hacer trampa.
  const parametros = new URLSearchParams(location.search);
  const enLocal = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  const hoy = (() => {
    const m = enLocal && /^(\d{4})-(\d{2})-(\d{2})$/.exec(parametros.get("hoy") || "");
    const d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  })();

  const fechaDe = (n) => new Date(datos.anio, MES, n);
  const disponible = (n) => hoy >= fechaDe(n);
  const esHoy = (n) => hoy.getTime() === fechaDe(n).getTime();

  const abiertas = (() => {
    try { return new Set(JSON.parse(localStorage.getItem(CLAVE)) || []); }
    catch { return new Set(); }
  })();
  const guardar = () => {
    try { localStorage.setItem(CLAVE, JSON.stringify([...abiertas])); } catch { /* modo privado */ }
  };

  // ── Textos ─────────────────────────────────
  $("portada-ante").textContent = `Diciembre ${datos.anio}`;
  $("placa").textContent = datos.para;
  $("antetitulo").textContent = `Calendario de adviento · ${datos.anio}`;
  $("nombre").textContent = datos.para;
  $("bienvenida").textContent = datos.bienvenida || "";
  $("firma").textContent = datos.de ? `Con cariño, ${datos.de}` : "";

  const pintarEstado = () => {
    const inicio = fechaDe(1);
    if (hoy < inicio) {
      const dias = Math.round((inicio - hoy) / 86400000);
      $("estado").textContent = dias === 1 ? "Mañana se abre la primera caja" : `Faltan ${dias} días para la primera caja`;
    } else {
      $("estado").textContent = `${abiertas.size} de 24 abiertas`;
    }
  };

  // ── Cajas ──────────────────────────────────
  const candado = '<svg class="candado" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';

  const pintarCaja = (b) => {
    const n = +b.dataset.dia;
    const abierta = abiertas.has(n);
    const libre = disponible(n);
    b.classList.toggle("abierta", abierta);
    b.classList.toggle("disponible", libre && !abierta);
    b.classList.toggle("bloqueada", !libre);
    b.classList.toggle("hoy", esHoy(n) && !abierta);
    b.innerHTML =
      (n === 24 ? '<span class="rotulo">El gran día</span>' : "") +
      `<span class="num">${n}</span>` +
      (abierta ? `<span class="icono">${escapar((datos.dias[n] || {}).icono || "✦")}</span>` : libre ? "" : candado);
    b.setAttribute("aria-label",
      abierta ? `Día ${n}, abierta` : libre ? `Día ${n}, ${esHoy(n) ? "hoy" : "disponible"}` : `Día ${n}, se abre el ${n} de diciembre`);
  };

  const crearCaja = (n) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `caja c-${colorDe(n)}`;
    b.dataset.dia = n;
    const [c, r] = TAMANO[n] || [1, 1];
    b.style.setProperty("--c", c);
    b.style.setProperty("--r", r);
    pintarCaja(b);
    b.addEventListener("click", () => pulsar(b, n));
    return b;
  };

  const pulsar = (b, n) => {
    if (!disponible(n)) {
      b.animate(
        [{ translate: "0" }, { translate: "-5px" }, { translate: "5px" }, { translate: "-3px" }, { translate: "3px" }, { translate: "0" }],
        { duration: 420, easing: "ease-in-out" });
      const faltan = Math.round((fechaDe(n) - hoy) / 86400000);
      avisar(faltan === 1 ? "Esta se abre mañana" : `Aún no. Faltan ${faltan} días`);
      return;
    }
    if (abiertas.has(n)) return mostrar(n);

    abiertas.add(n);
    guardar();
    pintarEstado();
    // Giro: a mitad de vuelta cambia a «abierta»
    b.animate(
      [{ transform: "perspective(600px) rotateY(0)" }, { transform: "perspective(600px) rotateY(90deg)" }, { transform: "perspective(600px) rotateY(0)" }],
      { duration: 700, easing: "ease-in-out" });
    setTimeout(() => { pintarCaja(b); chispas(b); }, 350);
    setTimeout(() => mostrar(n), 900);
  };

  const chispas = (b) => {
    const r = b.getBoundingClientRect();
    rafaga(r.left + r.width / 2, r.top + r.height / 2, 16, 100);
  };

  const COLORES_RAFAGA = ["#f1d891", "#ffffff", "#ff5a4e", "#61d47c", "#ffcf5c"];
  const rafaga = (x, y, cuantas, alcance) => {
    for (let i = 0; i < cuantas; i++) {
      const s = document.createElement("span");
      s.className = "chispa";
      s.style.position = "fixed";
      s.style.left = `${x}px`;
      s.style.top = `${y}px`;
      s.style.background = COLORES_RAFAGA[i % COLORES_RAFAGA.length];
      document.body.appendChild(s);
      const ang = (Math.PI * 2 * i) / cuantas + Math.random() * 0.4;
      const dist = alcance * (0.5 + Math.random() * 0.5);
      s.animate(
        [{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
         { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist + 30}px)) scale(0)`, opacity: 0 }],
        { duration: 900 + Math.random() * 400, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => s.remove();
    }
  };

  // ── Entrada: portada → calendario ─────────
  // Se abre la puerta, la cámara entra en la luz dorada y, al difuminarse,
  // el calendario ya está ahí, en su sitio.
  const portada = $("portada");
  const VISTA = "calendario.portadaVista";
  const yaVista = (() => { try { return sessionStorage.getItem(VISTA); } catch { return null; } })();

  const revelar = (velo) => {
    portada.remove();
    document.body.classList.add("listo");
    const pagina = $("pagina");
    const centro = `50% ${innerHeight / 2 - pagina.getBoundingClientRect().top}px`;
    const DIFUMINADO = 1300, curva = "cubic-bezier(.2, .6, .3, 1)";
    pagina.animate(
      [{ filter: "blur(14px)", transform: "scale(1.05)", transformOrigin: centro },
       { filter: "blur(0)", transform: "scale(1)", transformOrigin: centro }],
      { duration: DIFUMINADO, easing: curva });
    document.querySelectorAll(".decor-pagina, .colinas-pie").forEach((el) =>
      el.animate([{ filter: "blur(10px)" }, { filter: "blur(0)" }], { duration: DIFUMINADO, easing: curva }));
    velo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: DIFUMINADO, easing: "ease-out", fill: "forwards" })
      .onfinish = () => velo.remove();
  };

  // ?revisar (solo en tu PC): las 24 tarjetas abiertas de golpe, para repasarlo todo
  const modoRevision = enLocal && parametros.has("revisar");

  if (modoRevision || (yaVista && !parametros.has("portada"))) {
    portada.remove();
    document.body.classList.add("listo");
  } else {
    $("puertona").addEventListener("click", (e) => {
      const puerta = e.currentTarget;
      puerta.disabled = true;
      try { sessionStorage.setItem(VISTA, "1"); } catch { /* da igual */ }

      // 1. La puerta se abre hacia fuera y la luz de dentro se intensifica
      portada.classList.add("abriendo");
      const r = puerta.getBoundingClientRect();
      portada.style.transformOrigin = `${r.left + r.width / 2}px ${r.top + r.height * 0.58}px`;

      // 2. La cámara avanza hacia la luz, cada vez más deprisa (escala = 1 / distancia)
      const marcos = [];
      for (let i = 0; i <= 20; i++) {
        const t = i / 20;
        const distancia = 1 - 0.93 * t * t;
        marcos.push({ transform: `scale(${(1 / distancia).toFixed(3)})` });
      }
      portada.animate(marcos, { duration: 1300, delay: 750, easing: "linear", fill: "forwards" });

      // 3. La luz llena la pantalla y, al difuminarse, deja el calendario
      const velo = document.createElement("div");
      velo.className = "velo-dorado";
      document.body.appendChild(velo);
      velo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 1450, easing: "ease-in", fill: "forwards" })
        .onfinish = () => revelar(velo);
    }, { once: true });
  }

  // ── Tarjeta ────────────────────────────────
  // Segundo botón opcional (enlace2): una copia del primero, justo debajo
  const segundoEnlace = $("sorpresa-enlace").cloneNode();
  segundoEnlace.id = "sorpresa-enlace-2";
  $("sorpresa-enlace").after(segundoEnlace);

  const ponerEnlace = (a, url, texto) => {
    a.hidden = !url;
    if (!url) return;
    a.href = url;
    a.textContent = texto || "Abrir";
  };

  const mostrar = (n) => {
    const dia = datos.dias[n] || { titulo: "Sorpresa" };
    $("sorpresa-dia").textContent = `Día ${n} · ${n} de diciembre`;
    $("sorpresa-titulo").textContent = dia.titulo || "";
    $("sorpresa-mensaje").textContent = dia.mensaje || "";

    const foto = $("sorpresa-foto");
    foto.hidden = true;
    foto.onerror = () => { foto.hidden = true; };
    foto.onload = () => { foto.hidden = false; };
    if (dia.foto) foto.src = dia.foto; else foto.removeAttribute("src");

    ponerEnlace($("sorpresa-enlace"), dia.enlace, dia.textoEnlace);
    ponerEnlace(segundoEnlace, dia.enlace2, dia.textoEnlace2);
    dialogo.showModal();
  };

  $("cerrar").addEventListener("click", () => dialogo.close());
  dialogo.addEventListener("click", (e) => { if (e.target === dialogo) dialogo.close(); });

  // ── Aviso ──────────────────────────────────
  let temporizador;
  const avisar = (texto) => {
    const a = $("aviso");
    a.textContent = texto;
    a.classList.add("visible");
    clearTimeout(temporizador);
    temporizador = setTimeout(() => a.classList.remove("visible"), 2200);
  };

  function escapar(t) {
    return String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  const revisar = () => {
    const el = (tag, clase, texto) => {
      const e = document.createElement(tag);
      if (clase) e.className = clase;
      if (texto) e.textContent = texto;
      return e;
    };
    $("estado").textContent = "Modo revisión: las 24 puertas abiertas. Solo se ve en tu ordenador y no marca nada como abierto.";
    rejilla.hidden = true;
    const lista = el("section", "revision");
    lista.setAttribute("aria-label", "Revisión de los 24 días");
    for (let n = 1; n <= 24; n++) {
      const dia = datos.dias[n];
      const t = el("article", "tarjeta");
      t.append(el("p", "tarjeta-dia", `${(dia && dia.icono) || "✦"}  Día ${n} · ${n} de diciembre`));
      if (!dia) {
        t.append(el("p", "revision-aviso", "⚠ Este día no tiene contenido en contenido.js"));
        lista.append(t);
        continue;
      }
      t.append(el("h2", "tarjeta-titulo", dia.titulo || "(sin título)"));
      if (dia.foto) {
        const img = el("img", "tarjeta-foto");
        img.alt = "";
        img.loading = "lazy";
        img.onerror = () => img.replaceWith(el("p", "revision-aviso", `⚠ No encuentro ${dia.foto}`));
        img.src = dia.foto;
        t.append(img);
      }
      t.append(el("p", "tarjeta-mensaje", dia.mensaje || ""));
      for (const [url, texto] of [[dia.enlace, dia.textoEnlace], [dia.enlace2, dia.textoEnlace2]]) {
        if (!url) continue;
        const a = el("a", "tarjeta-enlace", texto || "Abrir");
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener";
        t.append(a, el("p", "revision-url", url));
      }
      lista.append(t);
    }
    rejilla.after(lista);
  };

  if (modoRevision) revisar();
  else ORDEN.forEach((n) => rejilla.appendChild(crearCaja(n)));
  if (!modoRevision) pintarEstado();
})();
