/* ============================================================
   MAPA DE LA CIUDAD: una sola ciudad que se va uniendo.
   - img/ciudad-separada.webp: barrios a oscuras y sin puentes.
   - img/ciudad-unida.webp: la misma vista, iluminada y con todos los puentes.
   La segunda se revela sobre la primera con una máscara: cada nivel superado
   enciende una parte del barrio y construye un tramo de su puente al centro.
   Dos barrios vecinos terminados quedan unidos también entre sí.
   Las imágenes y estas coordenadas salen de contenidos/herramientas/mapa3d.
   ============================================================ */
const CIUDAD = {
  niveles: [[[280, 589], [194, 527], [159, 452]], [[659, 612], [773, 557], [838, 466]], [[743, 304], [655, 267], [533, 247]]],
  /* puentes: del barrio al centro, en tres tramos */
  puentes: [[[246, 481], [286, 460], [326, 446], [365, 440]], [[735, 502], [697, 477], [660, 460], [623, 450]], [[623, 285], [607, 292], [591, 307], [573, 329]]],
  /* puentes entre barrios vecinos: [barrio, barrio, puntos] */
  enlaces: [[0, 1, [[392, 628], [443, 623], [496, 626], [549, 636]]], [1, 2, [[798, 339], [812, 352], [827, 372], [840, 401]]]],
  escala: [1, 1, .72], alto: [16, 22, 75],
  cortes: [[0, .34, .534, 1], [1, .646, .406, 0], [1, .634, .366, 0]],
  orilla: [[[462, 566], [395, 555], [336, 535], [290, 508], [259, 476], [242, 443], [240, 409], [251, 377], [273, 349]], [[751, 382], [760, 412], [758, 444], [742, 475], [714, 505], [673, 531], [620, 551], [560, 564], [495, 568]], [[447, 278], [491, 275], [535, 276], [578, 281], [619, 291], [658, 305], [692, 322], [721, 344], [743, 368]]],
  fondo: [[[197, 1762], [-275, 1581], [-563, 1308], [-673, 1029], [-660, 788], [-578, 596], [-462, 448], [-331, 337], [-197, 254]], [[1353, 353], [1474, 461], [1581, 600], [1658, 779], [1676, 1001], [1593, 1258], [1363, 1519], [966, 1721], [456, 1790]], [[365, 95], [477, 90], [589, 92], [702, 102], [815, 121], [931, 149], [1049, 188], [1170, 240], [1291, 310]]],
  sendas: ["M280 589L254 574L226 555L203 535L185 514L172 493L163 471L159 452", "M659 612L690 601L725 586L755 568L782 549L803 529L820 508L831 486L838 466", "M743 304L720 291L696 281L671 271L645 264L618 257L590 252L562 249L533 247"],
  edificios: [[66, 270, 74, 124], [828, 446, 150, 144], [650, 68, 62, 182]], agencia: [452, 164, 56, 184], escuela: [352, 306, 78, 104], faro: [74, 295]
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
  D.enlaces.forEach(([a, b, pts], i) => { const e = i ? .8 : 1.15; tapa += tramo(pts, e, "#000"); if (listo[a] && listo[b]) { puentes += `<g${nace("e" + i)}>${tramo(pts, e, "#fff")}</g>`; autos += coche(pts, i + 1.5); } });
  try { sessionStorage.setItem("dv7_mapa", JSON.stringify(ahora)); } catch (e) { }

  /* ---- lugares para entrar ---- */
  const lugar = (attr, nombre, [x, y, w, h]) => `<g class="edif" ${attr} role="button" tabindex="0" aria-label="${esc(nombre)}"><title>${esc(nombre)}</title><rect class="zona" fill="#ffe08a" fill-opacity="0" x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/></g>`;
  const aB = i => `data-b="${BARRIOS[i].id}"`;
  const lugares = BARRIOS.map((b, i) => lugar(aB(i), b.nombre, D.edificios[i])).join("") + lugar('data-v="placa"', "La Agencia: mi placa", D.agencia) + lugar('data-v="e:inicio"', "Escuela de Detectives", D.escuela);

  /* ---- niveles ---- */
  let actual = null; BARRIOS.some((b, i) => b.niveles.some((n, k) => nivelAbierto(b, k) && !nivelHecho(n) ? (actual = [i, k]) : false));
  let rutas = "", marcas = "", peon = "";
  BARRIOS.forEach((b, i) => {
    rutas += `<path d="${D.sendas[i]}" fill="none" stroke="#060817" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><path class="senda" d="${D.sendas[i]}" fill="none" stroke="#ffe08a" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"/>`;
    b.niveles.forEach((n, k) => {
      const [x, y0] = D.niveles[i][k], y = y0 - 24, h = nivelHecho(n), ab = nivelAbierto(b, k), act = actual && actual[0] === i && actual[1] === k;
      const ir_ = n.piezas.find(id => !hecha(id)) || n.piezas[0];
      marcas += `<g class="marca${ab ? "" : " cerr"}" ${ab ? `data-v="p:${ir_}"` : 'data-lock="1"'} role="button" tabindex="0" aria-label="${esc(b.nombre)}, ${esc(n.titulo)}${h ? ", superado" : ab ? "" : ", cerrado"}"><title>${esc(n.titulo)}${h ? " · superado" : ab ? "" : " · termina el nivel anterior"}</title>
        <ellipse cx="${x}" cy="${y0}" rx="13" ry="6" fill="#04060f" opacity=".6"/>${act ? `<ellipse class="onda" cx="${x}" cy="${y0}" rx="16" ry="8" fill="none" stroke="#ffe08a" stroke-width="2.5" style="transform-origin:${x}px ${y0}px"/>` : ""}
        <g class="pin"><path d="M${x} ${y0}L${x - 12} ${y + 10}h24Z" fill="${h ? "#2e8b57" : ab ? "#c58a12" : "#3b4175"}"/><circle cx="${x}" cy="${y}" r="17" fill="${h ? "#2e8b57" : ab ? "#f0c35a" : "#20264f"}" stroke="${h ? "#a9f5cb" : ab ? "#fff3c4" : "#7d84c4"}" stroke-width="3"/>
        ${ab ? `<text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20" font-weight="800" fill="${h ? "#fff" : "#241700"}">${h ? "✓" : k + 1}</text>` : `<rect x="${x - 7}" y="${y - 2}" width="14" height="11" rx="2" fill="#c3c7ea"/><path d="M${x - 4.5} ${y - 2}v-4a4.5 4.5 0 0 1 9 0v4" fill="none" stroke="#c3c7ea" stroke-width="2.6"/>`}</g></g>`;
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
  const estado = unidos === 3 ? "¡La ciudad está unida!" : `Barrios unidos: ${unidos} de 3`;

  return `<svg viewBox="0 0 1000 730" preserveAspectRatio="xMidYMid meet"><defs>
      <linearGradient id="mHaz"><stop offset="0" stop-color="#fff3c4" stop-opacity=".5"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient>
      <linearGradient id="mSombra" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#050816" stop-opacity=".8"/><stop offset="1" stop-color="#050816" stop-opacity="0"/></linearGradient>
      <filter id="mB1" filterUnits="userSpaceOnUse" x="-40" y="-40" width="1080" height="810"><feGaussianBlur stdDeviation="9"/></filter><filter id="mB2" filterUnits="userSpaceOnUse" x="-40" y="-40" width="1080" height="810"><feGaussianBlur stdDeviation="3"/></filter>
      <mask id="mUne" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="730"><rect width="1000" height="730" fill="#000"/><g fill="#fff" filter="url(#mB1)">${luz}</g><g filter="url(#mB2)">${tapa}</g><g filter="url(#mB2)">${puentes}</g></mask></defs>
    <rect width="1000" height="730" fill="#0c1230"/>
    <image href="img/ciudad-separada.webp" width="1000" height="730"/>
    <image href="img/ciudad-unida.webp" width="1000" height="730"${unidos === 3 && !/class="nace"/.test(luz + puentes) ? "" : ' mask="url(#mUne)"'}/>
    <g pointer-events="none">${autos}<g class="haz" style="transform-origin:${fx}px ${fy}px"><path d="M${fx} ${fy}L${fx + 300} ${fy - 34}V${fy + 34}Z" fill="url(#mHaz)"/></g></g>
    ${rutas}${lugares}${marcas}${peon}${cartel(0, 12, 660)}${cartel(1, 718, 660)}${cartel(2, 718, 10)}
    ${rotulo(480, 134, "La Agencia", 'data-v="placa"')}${rotulo(391, 284, "Escuela", 'data-v="e:inicio"')}
    <rect width="430" height="84" fill="url(#mSombra)" pointer-events="none"/><text x="24" y="38" font-family="Georgia,serif" font-weight="700" font-size="25" fill="#ffe08a" letter-spacing="3">CIUDAD DE LA VERDAD</text><text x="24" y="65" font-size="17" font-weight="600" fill="#e4e0f5">${estado}</text></svg>`;
}
