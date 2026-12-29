/* ============================================================
   MAPA DE LA CIUDAD: una sola ciudad que se va uniendo.
   - img/ciudad-separada.webp: barrios a oscuras y sin puentes.
   - img/ciudad-unida.webp: la misma vista, iluminada y con todos los puentes.
   La segunda se revela sobre la primera con una máscara: cada nivel superado
   enciende una parte del barrio y construye un tramo de su puente al centro.
   Dos barrios vecinos terminados quedan unidos también entre sí.
   Las imágenes y estas coordenadas salen de contenidos/herramientas/mapa3d.
   ============================================================ */
const CIUDAD = { /* en orden: Verdad, Principios, Silogismos, Falacias */
  niveles: [[[304, 599], [211, 544], [164, 474]], [[659, 612], [773, 557], [838, 466]], [[754, 310], [672, 273], [575, 251]], [[380, 258], [291, 287], [220, 329]]],
  /* puentes: del barrio al centro, en tres tramos */
  puentes: [[[265, 502], [303, 477], [340, 460], [377, 450]], [[735, 502], [697, 477], [660, 460], [623, 450]], [[644, 291], [626, 298], [606, 312], [585, 333]], [[335, 299], [357, 305], [379, 318], [403, 338]]],
  /* puentes entre barrios vecinos: [barrio, barrio, puntos, escala] */
  enlaces: [[0, 1, [[549, 636], [496, 626], [443, 623], [392, 628]], 1.15], [1, 2, [[798, 339], [812, 352], [827, 372], [840, 401]], 0.8], [2, 3, [[432, 247], [465, 240], [498, 239], [530, 244]], 0.62], [0, 3, [[158, 408], [170, 378], [183, 357], [197, 344]], 0.8]],
  escala: [1, 1, .72, .72], alto: [16, 22, 75, 40],
  cortes: [[0, 0.355, 0.581, 1], [1, 0.651, 0.406, 0], [1, 0.619, 0.35, 0], [1, 0.73, 0.473, 0]],
  orilla: [[[462, 566], [406, 558], [355, 543], [311, 522], [278, 498], [255, 471], [242, 442], [240, 414], [247, 387]], [[751, 382], [760, 412], [758, 444], [742, 475], [714, 505], [673, 531], [620, 551], [560, 564], [495, 568]], [[496, 275], [534, 276], [571, 280], [607, 288], [641, 298], [673, 311], [701, 328], [725, 347], [743, 368]], [[254, 373], [270, 353], [290, 334], [315, 318], [343, 304], [373, 293], [405, 285], [439, 279], [474, 275]]],
  fondo: [[[197, 1762], [-209, 1619], [-489, 1403], [-637, 1165], [-679, 942], [-650, 751], [-577, 594], [-481, 468], [-374, 369]], [[1353, 353], [1474, 461], [1581, 600], [1658, 779], [1676, 1001], [1593, 1258], [1363, 1519], [966, 1721], [456, 1790]], [[490, 90], [587, 92], [683, 100], [781, 114], [880, 135], [981, 164], [1083, 201], [1187, 249], [1291, 310]], [[-312, 323], [-215, 264], [-119, 216], [-24, 178], [70, 148], [162, 125], [253, 109], [343, 97], [433, 91]]],
  sendas: ["M304 599L276 587L251 573L228 558L209 542L193 525L180 508L171 491L164 474","M659 612L696 599L729 584L758 567L783 549L804 529L820 508L831 487L838 466","M754 310L734 299L714 289L693 280L670 272L647 265L623 259L599 254L575 251","M380 258L357 264L335 270L314 278L293 286L273 295L254 305L237 317L220 329"],
  edificios: [[14, 300, 96, 134], [828, 446, 150, 144], [650, 68, 62, 182], [128, 160, 222, 124]], agencia: [452, 164, 56, 184], escuela: [352, 306, 78, 104], faro: [40, 330]
};

function escenaPlano() {
  const D = CIUDAD, niv = BARRIOS.map(b => b.niveles.map(nivelHecho)), listo = niv.map(n => n.every(Boolean));
  const unidos = listo.filter(Boolean).length;

  /* ---- lo que se revela; lo recién ganado aparece de a poco ---- */
  let vistos = []; try { vistos = JSON.parse(sessionStorage.getItem("dv7_mapa") || "[]"); } catch (e) { }
  const ahora = [], nace = id => { ahora.push(id); return vistos.includes(id) ? "" : ' class="nace"'; };
  const entre = (l, f) => { const t = f * 8, i = Math.min(7, Math.floor(t)), u = t - i; return [l[i][0] + (l[i + 1][0] - l[i][0]) * u, l[i][1] + (l[i + 1][1] - l[i][1]) * u]; };
  const zona = (b, k) => {
    const f0 = Math.min(D.cortes[b][k], D.cortes[b][k + 1]), f1 = Math.max(D.cortes[b][k], D.cortes[b][k + 1]), N = 8, o = [];
    for (let i = 0; i <= N; i++) o.push(entre(D.orilla[b], f0 + (f1 - f0) * i / N));
    for (let i = N; i >= 0; i--) o.push(entre(D.fondo[b], f0 + (f1 - f0) * i / N));
    const p = "M" + o.map(q => q.map(Math.round).join(" ")).join("L") + "Z", h = D.alto[b];
    return [0, .5, 1].map(t => `<path d="${p}" transform="translate(0,${-h * t})"/>`).join("");
  };
  /* un puente ocupa la calzada, las torres (hacia arriba) y su reflejo (hacia abajo) */
  const tramo = (pts, e, col, desde = 0) => { const d = "M" + pts.map(p => p.join(" ")).join("L"); return [30, 16, 0, -14, -28, -42].map(y => `<path d="${d}" transform="translate(0,${y * e})" fill="none" stroke="${col}" stroke-width="${30 * e}" stroke-linejoin="round"/>`).join(""); };
  let luz = "", tapa = "", puentes = "", autos = "";
  const coche = (pts, i) => { const v = pts.map(p => p[0] + " " + (p[1] - 3)); return `<circle class="auto" r="2.3" fill="#fff3c4"><animateMotion dur="${5 + i}s" repeatCount="indefinite" path="M${v.join("L")}"/></circle><circle class="auto" r="2.1" fill="#ff5a4c"><animateMotion dur="${6.5 + i}s" repeatCount="indefinite" path="M${v.slice().reverse().join("L")}"/></circle>`; };
  BARRIOS.forEach((b, i) => {
    tapa += tramo(D.puentes[i], D.escala[i], "#000");
    niv[i].forEach((h, k) => { if (!h) return; luz += `<g${nace("z" + i + k)}>${zona(i, k)}</g>`; });
    const n = niv[i].filter(Boolean).length;
    for (let k = 0; k < n; k++) puentes += `<g${nace("p" + i + k)}>${tramo(D.puentes[i].slice(k, k + 2), D.escala[i], "#fff")}</g>`;
    if (listo[i]) autos += coche(D.puentes[i], i);
  });
  D.enlaces.forEach(([a, b, pts, e], i) => { tapa += tramo(pts, e, "#000"); if (listo[a] && listo[b]) { puentes += `<g${nace("e" + i)}>${tramo(pts, e, "#fff")}</g>`; autos += coche(pts, i + 1.5); } });
  try { sessionStorage.setItem("dv7_mapa", JSON.stringify(ahora)); } catch (e) { }

  /* ---- lugares para entrar ---- */
  const lugar = (attr, nombre, [x, y, w, h]) => `<g class="edif" ${attr} role="button" tabindex="0" aria-label="${esc(nombre)}"><title>${esc(nombre)}</title><rect class="zona" fill="#ffe08a" fill-opacity="0" x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/></g>`;
  const aB = i => `data-b="${BARRIOS[i].id}"`;
  const lugares = BARRIOS.map((b, i) => lugar(aB(i), b.nombre, D.edificios[i])).join("") + lugar('data-v="placa"', "La Agencia: mi avatar", D.agencia) + lugar('data-v="e:inicio"', "Escuela de Detectives", D.escuela);

  /* ---- niveles ---- */
  let actual = null; BARRIOS.some((b, i) => b.niveles.some((n, k) => nivelAbierto(b, k) && !nivelHecho(n) ? (actual = [i, k]) : false));
  let rutas = "", marcas = "", peon = "", bichos = "";
  BARRIOS.forEach((b, i) => {
    rutas += `<path d="${D.sendas[i]}" fill="none" stroke="#060817" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><path class="senda" d="${D.sendas[i]}" fill="none" stroke="#ffe08a" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"/>`;
    b.niveles.forEach((n, k) => {
      const [x, y0] = D.niveles[i][k], y = y0 - 24, h = nivelHecho(n), ab = nivelAbierto(b, k), act = actual && actual[0] === i && actual[1] === k;
      const ir_ = n.piezas.find(id => !hecha(id)) || n.piezas[0];
      marcas += `<g class="marca${ab ? "" : " cerr"}" ${ab ? `data-v="p:${ir_}"` : 'data-lock="1"'} role="button" tabindex="0" aria-label="${esc(b.nombre)}, ${esc(n.titulo)}${h ? ", superado" : ab ? "" : ", cerrado"}"><title>${esc(n.titulo)}${h ? " · superado" : ab ? "" : " · termina el nivel anterior"}</title>
        <ellipse cx="${x}" cy="${y0}" rx="13" ry="6" fill="#04060f" opacity=".6"/>${act ? `<ellipse class="onda" cx="${x}" cy="${y0}" rx="16" ry="8" fill="none" stroke="#ffe08a" stroke-width="2.5" style="transform-origin:${x}px ${y0}px"/>` : ""}
        <g class="pin"><path d="M${x} ${y0}L${x - 12} ${y + 10}h24Z" fill="${h ? "#2e8b57" : ab ? "#c58a12" : "#3b4175"}"/><circle cx="${x}" cy="${y}" r="17" fill="${h ? "#2e8b57" : ab ? "#f0c35a" : "#20264f"}" stroke="${h ? "#a9f5cb" : ab ? "#fff3c4" : "#7d84c4"}" stroke-width="3"/>
        ${ab ? `<text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20" font-weight="800" fill="${h ? "#fff" : "#241700"}">${h ? "✓" : k + 1}</text>` : `<rect x="${x - 7}" y="${y - 2}" width="14" height="11" rx="2" fill="#c3c7ea"/><path d="M${x - 4.5} ${y - 2}v-4a4.5 4.5 0 0 1 9 0v4" fill="none" stroke="#c3c7ea" stroke-width="2.6"/>`}</g></g>`;
      /* el monstruo del nivel, de pie junto a su marca */
      if (!h) { const T = [72, 72, 56, 56][i]; bichos += `<g class="bicho" pointer-events="none" transform="translate(${x + 12},${y0 - T + 9})">${monstruoSVG(ir_, T, ab ? "" : "sombra")}</g>`; }
      if (act) peon = `<g class="peon" pointer-events="none"><path d="M${x} ${y - 20}l-8-11h16Z" fill="#ffe08a"/><circle cx="${x}" cy="${y - 52}" r="25" fill="#1a1f45" stroke="#ffe08a" stroke-width="3.5"/><clipPath id="mAv"><circle cx="${x}" cy="${y - 52}" r="23"/></clipPath><g clip-path="url(#mAv)"><g transform="translate(${x - 23},${y - 78})">${avatarSVG(S.av, 46)}</g></g></g>`;
    });
  });

  /* ---- carteles ---- */
  const cartel = (i, x, y) => {
    const b = BARRIOS[i], ids = piezasDe(b), p = ids.reduce((a, id) => a + sumP(id), 0), m = maxDe(ids), w = 270;
    return `<g class="edif" ${aB(i)}><g class="hv"><rect x="${x}" y="${y}" width="${w}" height="58" rx="12" fill="#0b0f2b" fill-opacity=".88" stroke="${b.color}" stroke-width="3"/>
      <text x="${x + w / 2}" y="${y + 25}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="18.5" fill="#fff">${esc(b.nombre)}</text>
      ${niv[i].map((h, k) => `<rect x="${x + 18 + k * 47}" y="${y + 37}" width="42" height="9" rx="4" fill="${h ? "#f0c35a" : "#2b3268"}"/>`).join("")}
      <text x="${x + w - 16}" y="${y + 47}" text-anchor="end" font-size="17" font-weight="700" fill="#ffe08a">${p} / ${m} pts</text></g></g>`;
  };
  const rotulo = (x, y, t, attr) => { const w = t.length * 9.4 + 22; return `<g class="edif" ${attr}><g class="hv"><rect x="${x - w / 2}" y="${y}" width="${w}" height="26" rx="13" fill="#0b0f2b" fill-opacity=".9" stroke="#f0c35a" stroke-opacity=".8" stroke-width="1.5"/><text x="${x}" y="${y + 18.5}" text-anchor="middle" font-size="16" font-weight="700" fill="#ffe9b0">${t}</text></g></g>`; };
  const [fx, fy] = D.faro;
  const estado = unidos === BARRIOS.length ? "¡La ciudad está unida!" : `Barrios unidos: ${unidos} de ${BARRIOS.length}`;

  return `<svg viewBox="0 0 1000 730" preserveAspectRatio="xMidYMid meet"><defs>
      <linearGradient id="mHaz"><stop offset="0" stop-color="#fff3c4" stop-opacity=".5"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient>
      <linearGradient id="mSombra"><stop offset="0" stop-color="#050816" stop-opacity="0"/><stop offset=".5" stop-color="#050816" stop-opacity=".75"/><stop offset="1" stop-color="#050816" stop-opacity="0"/></linearGradient>
      <filter id="mB1" filterUnits="userSpaceOnUse" x="-40" y="-40" width="1080" height="810"><feGaussianBlur stdDeviation="9"/></filter><filter id="mB2" filterUnits="userSpaceOnUse" x="-40" y="-40" width="1080" height="810"><feGaussianBlur stdDeviation="3"/></filter>
      <mask id="mUne" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="730"><rect width="1000" height="730" fill="#000"/><g fill="#fff" filter="url(#mB1)">${luz}</g><g filter="url(#mB2)">${tapa}</g><g filter="url(#mB2)">${puentes}</g></mask></defs>
    <rect width="1000" height="730" fill="#0c1230"/>
    <image href="img/ciudad-separada.webp" width="1000" height="730"/>
    <image href="img/ciudad-unida.webp" width="1000" height="730"${unidos === BARRIOS.length && !/class="nace"/.test(luz + puentes) ? "" : ' mask="url(#mUne)"'}/>
    <g pointer-events="none">${autos}<g class="haz" style="transform-origin:${fx}px ${fy}px"><path d="M${fx} ${fy}L${fx + 300} ${fy - 34}V${fy + 34}Z" fill="url(#mHaz)"/></g></g>
    ${rutas}${lugares}${bichos}${marcas}${peon}${cartel(0, 12, 660)}${cartel(1, 718, 660)}${cartel(2, 718, 10)}${cartel(3, 12, 10)}
    ${rotulo(480, 134, "La Agencia", 'data-v="placa"')}${rotulo(391, 384, "Escuela", 'data-v="e:inicio"')}
    <rect x="270" width="460" height="80" fill="url(#mSombra)" pointer-events="none"/><text x="500" y="36" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="25" fill="#ffe08a" letter-spacing="2">CIUDAD DE LA VERDAD</text><text x="500" y="62" text-anchor="middle" font-size="17" font-weight="600" fill="#e4e0f5">${estado}</text></svg>`;
}

/* ============================================================
   ZOOM: cambia el viewBox del mapa. Rueda, botones, dos dedos o doble clic; se mueve arrastrando.
   ============================================================ */
function zoomPlano(caja) {
  const svg = caja.querySelector("svg"), W = 1000, H = 730, MAX = 5;
  let prop = 1, min = 1, k = 1, x = 0, y = 0, anim = 0;
  const pinta = () => {
    k = Math.max(min, Math.min(MAX, k)); const w = W / k, h = w / prop;
    x = Math.max(0, Math.min(W - w, x)); y = Math.max(0, Math.min(H - h, y));
    svg.setAttribute("viewBox", [x, y, w, h].map(n => n.toFixed(2)).join(" "));
    caja.classList.toggle("cerca", k > min + .01); svg.style.touchAction = k > min + .01 ? "none" : "pan-y";
    caja.querySelector('[data-z="-"]').disabled = k <= min + .01; caja.querySelector('[data-z="+"]').disabled = k >= MAX - .01;
  };
  const mide = () => { const r = svg.getBoundingClientRect(); if (!r.width) return; prop = r.width / r.height; min = Math.max(1, W / (H * prop)); pinta(); };
  /* deja fijo el punto (px,py) del mapa, que está en la fracción (fx,fy) de la pantalla */
  const acerca = (nk, px, py, fx, fy) => { nk = Math.max(min, Math.min(MAX, nk)); const w = W / nk; k = nk; x = px - fx * w; y = py - fy * w / prop; pinta(); };
  const punto = e => { const r = svg.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height, w = W / k; return [x + fx * w, y + fy * w / prop, fx, fy]; };
  const vuela = (nk, cx, cy) => {
    cancelAnimationFrame(anim); nk = Math.max(min, Math.min(MAX, nk)); const k0 = k, x0 = x + W / k / 2, y0 = y + W / k / prop / 2, t0 = performance.now(), fijo = matchMedia("(prefers-reduced-motion:reduce)").matches || document.hidden;
    const paso = t => { const u = fijo ? 1 : Math.min(1, Math.max(0, (t - t0) / 380)), s = u * u * (3 - 2 * u); k = k0 + (nk - k0) * s; const w = W / k; x = x0 + (cx - x0) * s - w / 2; y = y0 + (cy - y0) * s - w / prop / 2; pinta(); if (u < 1) anim = requestAnimationFrame(paso); };
    paso(t0);
  };
  const centro = () => [x + W / k / 2, y + W / k / prop / 2];
  caja.addEventListener("wheel", e => { if (e.deltaY > 0 && k <= min + .01) return; /* ya está lejos: que baje la página */ e.preventDefault(); cancelAnimationFrame(anim); const [px, py, fx, fy] = punto(e); acerca(k * Math.exp(-Math.max(-60, Math.min(60, e.deltaMode ? e.deltaY * 20 : e.deltaY)) * .004), px, py, fx, fy); }, { passive: false });
  const dedos = new Map(); let movio = false, ini = null, dist = 0;
  svg.addEventListener("pointerdown", e => { if (e.button) return; cancelAnimationFrame(anim); if (!dedos.size) movio = false; dedos.set(e.pointerId, e); ini = [e.clientX, e.clientY]; if (dedos.size === 2) { const [a, b] = [...dedos.values()]; dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); } });
  svg.addEventListener("pointermove", e => {
    const a = dedos.get(e.pointerId); if (!a) return; const esc_ = W / k / svg.getBoundingClientRect().width;
    if (dedos.size === 1) { if (!movio && Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) < 6) return; if (!movio) { movio = true; try { svg.setPointerCapture(e.pointerId); } catch (_) { } caja.classList.add("mueve"); } x -= (e.clientX - a.clientX) * esc_; y -= (e.clientY - a.clientY) * esc_; dedos.set(e.pointerId, e); pinta(); }
    else { movio = true; dedos.set(e.pointerId, e); const [p, q] = [...dedos.values()], d = Math.hypot(p.clientX - q.clientX, p.clientY - q.clientY), m = punto({ clientX: (p.clientX + q.clientX) / 2, clientY: (p.clientY + q.clientY) / 2 }); if (dist) acerca(k * d / dist, ...m); dist = d; }
  });
  const suelta = e => { dedos.delete(e.pointerId); dist = 0; caja.classList.remove("mueve"); };
  ["pointerup", "pointercancel"].forEach(t => svg.addEventListener(t, suelta)); svg.addEventListener("pointerleave", e => { if (!movio) suelta(e); });
  svg.addEventListener("click", e => { if (movio) { e.stopPropagation(); e.preventDefault(); movio = false; } }, true); /* arrastrar no abre niveles */
  svg.addEventListener("dblclick", e => { if (e.target.closest("[data-v],[data-b],[data-lock]")) return; const p = punto(e); vuela(k * 1.8, p[0], p[1]); });
  svg.addEventListener("focusin", e => { if (k <= min + .01 || !e.target.matches(":focus-visible")) return; const c = e.target.getBBox(); vuela(k, c.x + c.width / 2, c.y + c.height / 2); });
  /* nivel que toca ahora: el primero abierto sin terminar */
  let yo = [500, 365]; BARRIOS.some((b, i) => b.niveles.some((n, j) => nivelAbierto(b, j) && !nivelHecho(n) ? (yo = CIUDAD.niveles[i][j]) : false));
  caja.querySelectorAll("[data-z]").forEach(b => b.onclick = () => { const z = b.dataset.z; z === "0" ? vuela(min, 500, 365) : z === "yo" ? vuela(Math.max(3, min), yo[0], yo[1] - 20) : vuela(k * (z === "+" ? 1.5 : 1 / 1.5), ...centro()); });
  mide(); if (min > 1.2) { x = yo[0] - W / k / 2; pinta(); }
  if (window._roPlano) window._roPlano.disconnect(); window._roPlano = new ResizeObserver(mide); window._roPlano.observe(svg);
}
