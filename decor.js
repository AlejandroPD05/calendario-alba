// Decoración navideña: nieve, guirnaldas de luces, ramas de pino, corona y colinas nevadas.
(() => {
  "use strict";

  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let semilla = 11;
  const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
  const f = (n) => n.toFixed(1);

  // ── Guirnalda de luces ─────────────────────
  const LUCES = ["#ff5a4e", "#ffcf5c", "#61d47c", "#fff1c9", "#ff7ab8"];

  const guirnalda = (el) => {
    const W = el.clientWidth || innerWidth;
    const caida = W < 600 ? 20 : 28;
    const tramos = Math.max(2, Math.round(W / (W < 600 ? 120 : 170)));
    const paso = W / tramos;
    const y0 = 6;
    let cable = `M0 ${y0}`;
    let bombillas = "";
    let k = 0;
    for (let i = 0; i < tramos; i++) {
      const x0 = i * paso, x1 = x0 + paso, cx = x0 + paso / 2, cy = y0 + caida * 2;
      cable += ` Q${f(cx)} ${f(cy)} ${f(x1)} ${y0}`;
      for (const t of [0.18, 0.5, 0.82]) {
        const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t ** 2 * x1;
        const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t ** 2 * y0;
        const pendiente = 2 * (1 - t) * (cy - y0) + 2 * t * (y0 - cy);
        const giro = Math.atan2(pendiente, paso) * 57 * 0.6;
        const color = LUCES[k++ % LUCES.length];
        bombillas += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(giro)})">
          <rect x="-2.6" y="-1" width="5.2" height="5" rx="1" fill="#7d6a43"/>
          <ellipse class="bombilla" cx="0" cy="10" rx="4.6" ry="7.2" fill="${color}" style="color:${color};animation-delay:${f(azar() * 2.4)}s"/>
          <ellipse cx="-1.4" cy="7.5" rx="1.2" ry="2.2" fill="#fff" opacity=".55"/>
        </g>`;
      }
    }
    el.innerHTML = `<svg width="${W}" height="${caida + 40}" viewBox="0 0 ${W} ${caida + 40}" aria-hidden="true">
      <path d="${cable}" fill="none" stroke="#0b1712" stroke-width="1.8"/>${bombillas}</svg>`;
  };

  // ── Rama de pino con bolas y acebo ─────────
  const VERDES = ["#1f5a3a", "#2a6e47", "#17432c", "#327a50", "#235f3e"];

  const rama = () => {
    semilla = 23;
    let agujas = "";
    let nieve = "";
    const ramas = [
      { x: -10, y: 20, ang: 18, largo: 250, curva: 18 },
      { x: -10, y: 70, ang: 38, largo: 190, curva: 14 },
      { x: 30, y: -10, ang: 62, largo: 170, curva: -12 },
      { x: -10, y: 120, ang: 58, largo: 120, curva: 10 },
    ];
    let tallos = "";
    for (const r of ramas) {
      const a = (r.ang * Math.PI) / 180;
      const dx = Math.cos(a), dy = Math.sin(a), px = -dy, py = dx;
      const punto = (t) => [
        r.x + dx * r.largo * t + px * Math.sin(t * Math.PI) * r.curva,
        r.y + dy * r.largo * t + py * Math.sin(t * Math.PI) * r.curva,
      ];
      const [mx, my] = punto(0.5), [ex, ey] = punto(1);
      tallos += `<path d="M${r.x} ${r.y} Q${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}" stroke="#4a3322" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      const pasos = Math.round(r.largo / 4);
      for (let i = 2; i <= pasos; i++) {
        const t = i / pasos;
        const [x, y] = punto(t);
        const l = (1 - t * 0.55) * (15 + azar() * 7);
        for (const lado of [-1, 1]) {
          const b = a + lado * (0.85 + azar() * 0.35);
          const color = VERDES[Math.floor(azar() * VERDES.length)];
          agujas += `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x + Math.cos(b) * l)}" y2="${f(y + Math.sin(b) * l)}" stroke="${color}"/>`;
        }
        if (azar() < 0.16) {
          nieve += `<circle cx="${f(x + px * -6)}" cy="${f(y + py * -6)}" r="${f(1.5 + azar() * 2.4)}" fill="#fff" opacity=".9"/>`;
        }
      }
    }

    const bola = (x, y, hilo, r, c1, c2, id) => `
      <defs><radialGradient id="${id}" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".25" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs>
      <line x1="${x}" y1="${y - hilo}" x2="${x}" y2="${y - r}" stroke="#d8b25c" stroke-width="1"/>
      <rect x="${x - 3.5}" y="${y - r - 4}" width="7" height="5" rx="1" fill="#d8b25c"/>
      <circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`;

    const acebo = `
      <path d="M40 40 q18 -14 40 -6 q-6 6 -2 12 q-8 0 -10 8 q-6 -6 -12 -2 q0 -8 -16 -12z" fill="#2f7a3f" stroke="#1d5a2b" stroke-width="1"/>
      <path d="M40 40 q4 22 -6 42 q-4 -6 -10 -4 q2 -8 -4 -12 q8 -2 6 -10 q-6 0 -4 -6z" fill="#3a8a48" stroke="#1d5a2b" stroke-width="1"/>
      <circle cx="40" cy="40" r="6" fill="#c8102e"/><circle cx="49" cy="44" r="5.5" fill="#d61f36"/><circle cx="42" cy="50" r="5" fill="#b00d27"/>
      <circle cx="38" cy="38" r="1.6" fill="#fff" opacity=".7"/>`;

    return `<svg viewBox="0 0 260 230" aria-hidden="true">
      <g stroke-width="2.2" stroke-linecap="round">${tallos}${agujas}</g>${nieve}
      ${bola(150, 128, 30, 13, "#e23a3a", "#7e0d16", "bola-roja")}
      ${bola(205, 98, 22, 10, "#f3cf6b", "#9a6a1c", "bola-oro")}
      ${bola(96, 168, 26, 11, "#3c8cd0", "#123a6a", "bola-azul")}
      ${acebo}</svg>`;
  };

  // ── Corona para la puerta ──────────────────
  const corona = () => {
    semilla = 5;
    let hojas = "";
    for (let i = 0; i < 36; i++) {
      const ang = (i / 36) * 360;
      const r = 22 + (i % 2) * 4;
      const color = VERDES[i % VERDES.length];
      hojas += `<ellipse cx="0" cy="-${r}" rx="5" ry="10" fill="${color}" transform="rotate(${f(ang + azar() * 8)})"/>`;
    }
    let bayas = "";
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.3;
      bayas += `<circle cx="${f(Math.cos(a) * 24)}" cy="${f(Math.sin(a) * 24)}" r="3" fill="#d61f36"/>`;
    }
    return `<svg viewBox="-40 -40 80 86" aria-hidden="true">${hojas}${bayas}
      <path d="M0 26 l-14 -8 q-4 8 0 14z M0 26 l14 -8 q4 8 0 14z" fill="#c8102e"/>
      <path d="M-2 26 l-8 16 h5 l5 -10 l5 10 h5 l-8 -16z" fill="#a50d24"/>
      <circle cx="0" cy="26" r="4" fill="#e23a3a"/></svg>`;
  };

  // ── Colinas nevadas con abetos ─────────────
  const abeto = (x, y, s, conEstrella) => {
    let g = `<rect x="${x - 3 * s}" y="${y - 4 * s}" width="${6 * s}" height="${10 * s}" fill="#3b2a1d"/>`;
    for (let i = 0; i < 3; i++) {
      const base = y - 4 * s - i * 16 * s;
      const ancho = (26 - i * 6) * s;
      const alto = 26 * s;
      g += `<path d="M${x - ancho} ${base} L${x} ${base - alto} L${x + ancho} ${base} Z" fill="${i % 2 ? "#174a33" : "#123d2a"}"/>`;
      g += `<path d="M${x - ancho * 0.55} ${base - alto * 0.45} L${x} ${base - alto} L${x + ancho * 0.55} ${base - alto * 0.45} Q${x} ${base - alto * 0.3} ${x - ancho * 0.55} ${base - alto * 0.45}Z" fill="#f4f8fb"/>`;
    }
    if (conEstrella) {
      const ty = y - 4 * s - 2 * 16 * s - 26 * s - 6;
      g += `<path class="estrella" d="M${x} ${ty - 8} l2.4 5.6 6 .5 -4.6 3.9 1.4 5.9 -5.2 -3.2 -5.2 3.2 1.4 -5.9 -4.6 -3.9 6 -.5z" fill="#ffd36b"/>`;
    }
    return g;
  };

  // Se dibujan al tamaño real del contenedor: nada se estira ni se recorta
  const colinas = (el) => {
    const W = el.clientWidth || innerWidth;
    const H = el.clientHeight || 160;
    if (!W || !H) return "";
    const ola = (x, base, a1, f1, d1, a2, f2) =>
      H * (base + a1 * Math.sin((x / W) * 6.283 * f1 + d1) + a2 * Math.sin((x / W) * 6.283 * f2 + d1 * 2));
    const fondo = (x) => ola(x, 0.42, 0.07, 1.1, 0.5, 0.03, 2.7);
    const medio = (x) => ola(x, 0.62, 0.06, 0.9, 2, 0.025, 3.1);
    const frente = (x) => ola(x, 0.86, 0.03, 1.3, 4, 0.015, 3.7);
    const colina = (fn, color) => {
      let d = `M0 ${f(fn(0))}`;
      for (let i = 1; i <= 48; i++) { const x = (W * i) / 48; d += ` L${f(x)} ${f(fn(x))}`; }
      return `<path d="${d} V${H} H0Z" fill="${color}"/>`;
    };
    const ALTO_ABETO = 68; // altura del abeto con s = 1
    const plantar = (fracciones, fn, altoMax, estrellaEn) => fracciones.map((p, i) => {
      const x = W * p, y = fn(x);
      const alto = Math.min(altoMax * (0.8 + ((i * 37) % 10) / 25), y - 14);
      return alto > 12 ? abeto(x, y + 2, alto / ALTO_ABETO, i === estrellaEn) : "";
    }).join("");
    const estrecho = W < 600;
    const atras = estrecho ? [0.08, 0.3, 0.7, 0.92] : [0.05, 0.11, 0.26, 0.41, 0.6, 0.73, 0.86, 0.95];
    const delante = estrecho ? [0.18, 0.82] : [0.17, 0.36, 0.66, 0.8];
    return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">
      ${colina(fondo, "#cfdde6")}${plantar(atras, fondo, H * 0.3, -1)}
      ${colina(medio, "#eef4f8")}${plantar(delante, medio, H * 0.46, 1)}
      ${colina(frente, "#fbfdff")}
    </svg>`;
  };

  // Capa de nieve que sigue el arco de la puerta (caja 300×460, arco 50% / 34%)
  const nieveArco = () => {
    semilla = 41;
    const cx = 150, cy = 460 * 0.34, rx = 150, ry = 460 * 0.34;
    const exterior = [], interior = [];
    for (let g = 172; g >= 8; g -= 4) {
      const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
      const bulto = 3 + azar() * 4;
      const goteo = [62, 104, 128].some((v) => Math.abs(g - v) < 5) ? 10 : 0;
      const grosor = 3 + 22 * s ** 2 + azar() * 4 + goteo;
      exterior.push([cx + (rx + bulto) * c, cy - (ry + bulto) * s]);
      interior.push([cx + (rx + 2 - grosor) * c, cy - (ry + 2 - grosor) * s]);
    }
    const puntos = [...exterior, ...interior.reverse()].map(([x, y]) => `${f(x)} ${f(y)}`);
    return `<path d="M${puntos.join(" L")}Z" fill="#fbfdff" stroke="#fbfdff" stroke-width="4" stroke-linejoin="round"/>`;
  };

  // ── Montaje ────────────────────────────────
  const pintarGuirnaldas = () => document.querySelectorAll("[data-guirnalda]").forEach(guirnalda);
  pintarGuirnaldas();
  const svgRama = rama();
  document.querySelectorAll("[data-rama]").forEach((el) => { el.innerHTML = svgRama; });
  document.querySelectorAll("[data-corona]").forEach((el) => { el.innerHTML = corona(); });
  const pintarColinas = () => document.querySelectorAll("[data-colinas]").forEach((el) => { el.innerHTML = colinas(el); });
  pintarColinas();
  document.querySelectorAll("[data-nieve-arco]").forEach((el) => { el.innerHTML = nieveArco(); });

  let espera;
  addEventListener("resize", () => {
    clearTimeout(espera);
    espera = setTimeout(() => { pintarGuirnaldas(); pintarColinas(); }, 150);
  });

  // ── Nieve ──────────────────────────────────
  const lienzo = document.getElementById("nieve");
  const ctx = lienzo.getContext("2d");
  let W = 0, H = 0;
  const copos = [];
  const velocidad = quieto ? 0.35 : 1;

  const nuevoCopo = (enCualquierSitio) => {
    const r = Math.random() ** 2 * 2.6 + 0.7;
    return {
      x: Math.random() * W,
      y: enCualquierSitio ? Math.random() * H : -6,
      r,
      v: 0.25 + r * 0.32,
      fase: Math.random() * 6.28,
      a: 0.45 + Math.random() * 0.5,
    };
  };

  const medir = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    lienzo.width = W * dpr;
    lienzo.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(260, Math.round((W * H) / 6500));
    while (copos.length < n) copos.push(nuevoCopo(true));
    copos.length = n;
  };

  let anterior = 0;
  const dibujar = (ahora) => {
    const dt = Math.min(3, (ahora - anterior) / 16.7 || 1);
    anterior = ahora;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#fff";
    for (const c of copos) {
      c.y += c.v * dt * velocidad;
      c.fase += 0.012 * dt;
      c.x += Math.sin(c.fase) * 0.35 * dt * velocidad;
      if (c.y > H + 6) Object.assign(c, nuevoCopo(false));
      if (c.x > W + 6) c.x = -6; else if (c.x < -6) c.x = W + 6;
      ctx.globalAlpha = c.a;
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, 6.283);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!document.hidden) requestAnimationFrame(dibujar);
  };

  medir();
  addEventListener("resize", medir);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) { anterior = performance.now(); requestAnimationFrame(dibujar); }
  });
  requestAnimationFrame(dibujar);
})();
