/* ============================================================
   EL MAPA DEL CAPITÁN · seis pasos sobre realidad y percepción
   Idea central: el iceberg nunca cambia; cambia lo que Martín entiende.
   Sin puntaje: no toca S.pts, ni los códigos DV7, ni los informes.
   Dos formas de uso con el mismo contenido:
   - alumno: vista "e:capitan" (Escuela). Su avance vive en esta pestaña (dv7_cap).
   - Modo Clase: dirección #clase, sin iniciar sesión, para proyectar.
   Los textos se corrigen en CAP_PASOS.
   ============================================================ */
const CAP_PASOS = [
  { t: "Mirar", ic: "👁️",
    q: "¿Qué ve Martín? ¿Qué no alcanza a ver?",
    intro: "Martín es capitán de un gran barco, pero no sabe nada del mar. Adelante aparece un hielo. Él está convencido de que solo flota y de que el barco podrá empujarlo.",
    haz: "Elige una tarjeta y decide si Martín lo ve o no.",
    cats: [["Martín lo ve", "#c58a12"], ["No alcanza a verlo", "#2c6fb0"]],
    items: [
      ["La punta blanca del hielo", 0, "Está sobre el agua, delante de sus ojos."],
      ["El hielo que está bajo el agua", 1, "Desde el barco, el agua lo esconde."],
      ["La forma del hielo sobre el agua", 0, "La ve de lejos y desde un solo lado."],
      ["El tamaño completo del iceberg", 1, "Para saberlo tendría que conocer también lo que está abajo."]],
    fin: "Lo que Martín ve es real, pero no es todo. Ve la <b>realidad percibida</b>, y la confunde con la <b>realidad completa</b>." },
  { t: "Preguntar", ic: "❓",
    q: "¿Qué le preguntarían a Martín para ayudarlo a pensar mejor?",
    intro: "Una buena pregunta puede mostrarle a Martín algo que sus ojos no ven. Pero no todas las preguntas llegan igual de hondo.",
    haz: "Elige una pregunta, decide qué tan profunda es y mira qué cambia en el mapa.",
    cats: [["Superficial", "#d8443a"], ["Semiprofunda", "#c58a12"], ["Profunda", "#1f7a74"]],
    items: [
      ["¿De qué color es el hielo?", 0, "Es blanco. La respuesta es cierta, pero el mapa de Martín queda casi igual."],
      ["¿Cuánto hielo hay bajo el agua?", 1, "La mayor parte. El iceberg no creció: ahora Martín entiende más."],
      ["¿Por qué lo que veo podría no ser todo?", 2, "Martín ya no revisa el hielo: revisa su propia manera de pensar."],
      ["¿Cuántas puntas tiene el hielo?", 0, "Basta con mirar y contar. No explica nada nuevo."],
      ["¿Qué le pasaría al barco si choca con esa parte escondida?", 1, "Hay que relacionar el hielo con el barco: podría romper el casco."],
      ["¿Cómo puedo saber si lo que creo es verdad?", 2, "Sirve para el hielo y para todo lo demás que Martín da por seguro."]],
    fin: "Las preguntas superficiales casi no cambiaron el mapa. Las semiprofundas mostraron lo escondido. Las profundas hicieron que Martín revisara <b>cómo piensa</b>. El iceberg fue siempre el mismo." },
  { t: "La nube", ic: "☁️",
    q: "Una nube tapa el hielo. ¿Dejó de existir el iceberg?",
    intro: "De pronto, una nube baja sobre el mar. Martín mira hacia adelante y ya no ve ningún hielo.",
    haz: "Haz pasar la nube y elige una respuesta.",
    ops: [
      ["Sí: si nadie lo ve, no está.", 0, "Si fuera así, el barco podría pasar por ahí sin problema. ¿Subirías a ese barco?"],
      ["No: cambió lo que Martín ve, no el hielo.", 1, "La nube tapó el hielo, pero no lo borró. Cambió la percepción de Martín; la realidad siguió igual."],
      ["Para Martín no existe, y esa es su verdad.", 0, "Martín puede pensar que no hay hielo, pero ese pensamiento no saca el iceberg del agua."]],
    fin: "Si Martín dice “no hay ningún hielo”, su percepción es <b>falsa</b>: no calza con la realidad. Ojo: Martín se equivoca, <b>no miente</b>. Mentir es decir algo sabiendo que es falso." },
  { t: "Ordenar", ic: "🧭",
    q: "¿Qué es cada pista: hecho, percepción, opinión o creencia?",
    intro: "Martín tiene demasiadas ideas revueltas y no sabe qué hacer. Su cabeza está como el mar: llena de niebla.",
    haz: "Ordena las pistas. Con cada una se despeja un poco la niebla.",
    cats: [["Hecho", "#2e8b57"], ["Percepción", "#c58a12"], ["Opinión", "#d8443a"], ["Creencia", "#7564d6"]],
    items: [
      ["“El barco podrá empujar el hielo.”", 3, "Confía en que será así, pero no lo ha comprobado."],
      ["“Desde aquí, el hielo se ve más chico que el barco.”", 1, "Así lo capta Martín desde donde está. Ve solo una parte."],
      ["“La mayor parte de un iceberg está bajo el agua.”", 0, "Se ha comprobado midiendo icebergs."],
      ["“Este es el barco más lindo del mundo.”", 2, "Es un gusto. No ayuda a decidir qué hacer con el hielo."],
      ["“El barco avanza directo hacia el iceberg.”", 0, "Se comprueba con la brújula y el mapa."],
      ["“Seguro que no nos pasará nada.”", 3, "Decir “seguro” no es haberlo comprobado."],
      ["“Me pareció ver un hielo pequeño entre la niebla.”", 1, "Cuenta lo que Martín captó, no cómo es el hielo completo."],
      ["“Navegar de noche es más entretenido.”", 2, "Es un juicio personal: otro marinero puede pensar distinto."]],
    fin: "La mayor parte de un iceberg está bajo el agua. El barco avanza directo hacia él. <b>Por lo tanto, el barco avanza hacia un hielo mucho más grande de lo que Martín ve.</b> Ordenar lo que pensamos ayuda a comprender la realidad." },
  { t: "Decidir", ic: "⚓",
    q: "¿Qué debe hacer Martín: seguir, frenar o virar?",
    intro: "Ahora Martín entiende mejor lo que tiene delante. Le toca decidir.",
    haz: "Elige una decisión y mira qué pasa. Después puedes probar otra.",
    decs: {
      sigue: ["⬅️ Seguir igual", "El barco golpea la parte que no se veía. Martín estaba muy convencido, pero su convicción no movió el hielo."],
      frena: ["🛑 Frenar", "Gana tiempo para mirar y preguntar. Pero un barco grande tarda en detenerse y sigue apuntando al hielo: frenar ayuda, aunque falta cambiar el rumbo."],
      vira: ["↩️ Virar", "El barco cambia de rumbo y se aleja, también de lo que está bajo el agua. Martín decidió mirando la realidad completa."] },
    tabla: [["Es un hielo pequeño.", "La mayor parte estaba bajo el agua."], ["El barco lo empujará.", "Podía romper el casco."], ["Si no lo veo, no está.", "Seguía ahí, detrás de la nube."]],
    fin: "Martín cambió de idea; el iceberg nunca cambió. Mientras mejor conocemos la realidad, mejor podemos decidir." },
  { t: "Cierre", ic: "💎",
    q: "¿Por qué no todos podemos tener “nuestra verdad”?",
    intro: "Piensa en Martín, en la nube y en el iceberg.",
    haz: "Responde con tus palabras y da una razón. Después compara tu respuesta.",
    fin: "Cada persona puede tener su propia percepción, su opinión o su creencia. Pero la realidad es una sola, y no cambia según quién la mire. Por eso la verdad no se inventa: <b>se busca</b>, con buenas preguntas y con ayuda de otros.",
    hecho: "Martín es un personaje inventado. El Titanic sí existió: en abril de 1912 chocó con un iceberg en el océano Atlántico y murieron cerca de 1.500 personas. Su capitán era Edward Smith." }
];

/* ---- estado (nunca entra en S) ---- */
const CAP_SK = "dv7_cap", capNuevo = q => ({ q, paso: 0, ok: CAP_PASOS.map(() => []), rev: [], nube: false, op: null, dec: null, txt: "" });
let _cap = null, _capClase = null;
const capGuarda = E => { if (E === _cap) try { sessionStorage.setItem(CAP_SK, JSON.stringify(E)); } catch (e) { } };
const capOlvida = () => { _cap = null; try { sessionStorage.removeItem(CAP_SK); } catch (e) { } };
function capAlumno() {
  const q = claveS(S); if (_cap && _cap.q === q) return _cap;
  try { _cap = JSON.parse(sessionStorage.getItem(CAP_SK)); } catch (e) { _cap = null; }
  return _cap = _cap && _cap.q === q ? _cap : capNuevo(q);
}
const capListo = (E, i) => { const p = CAP_PASOS[i]; return p.items ? E.ok[i].length === p.items.length : p.ops ? E.op === 1 : p.decs ? !!E.dec : !!E.rev[i]; };

/* ---- dibujo: hielo facetado, mar, barco y mapa de Martín ---- */
function hielo(borde, cx, cy, tono, seed) {
  const R = _rnd(seed), n = borde.length, a1 = borde.map(([x, y]) => { const k = .5 + R() * .22; return [cx + (x - cx) * k, cy + (y - cy) * k]; });
  const luz = (a, b, c) => { const x = (a[0] + b[0] + c[0]) / 3 - cx, y = (a[1] + b[1] + c[1]) / 3 - cy, d = Math.hypot(x, y) || 1; return Math.max(0, Math.min(1, .5 - (x / d) * .3 - (y / d) * .22 + (R() - .5) * .34)); };
  const col = v => `rgb(${tono[0].map((q, i) => Math.round(q + (tono[1][i] - q) * v)).join()})`, o = [];
  const tri = (...t) => { const c = col(luz(...t)); o.push(`<path d="M${t.map(p => p.map(z => z.toFixed(1)).join(" ")).join("L")}Z" fill="${c}" stroke="${c}"/>`); };
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; tri(borde[i], borde[j], a1[i]); tri(borde[j], a1[j], a1[i]); tri(a1[i], a1[j], [cx, cy]); }
  return o.join("");
}
const CAP_PUNTA = [[212, 182], [226, 150], [246, 132], [262, 98], [286, 66], [304, 92], [322, 104], [340, 134], [366, 152], [386, 182]];
const CAP_HONDO = [[196, 180], [404, 180], [446, 206], [486, 256], [470, 318], [432, 366], [404, 430], [352, 484], [304, 462], [258, 408], [204, 366], [152, 300], [138, 242], [166, 204]];
const capPts = l => l.map(p => p.join()).join(" ");
function capEscena() {
  const R = _rnd(41), est = Array.from({ length: 46 }, () => `<circle cx="${R() * 1000 | 0}" cy="${R() * 96 | 0}" r="${(.5 + R()).toFixed(1)}" fill="#fff" opacity="${(.25 + R() * .6).toFixed(2)}"/>`).join("");
  const burb = Array.from({ length: 26 }, () => `<circle cx="${R() * 1000 | 0}" cy="${220 + R() * 270 | 0}" r="${(1 + R() * 2.4).toFixed(1)}" fill="#bfe6ff" opacity="${(.08 + R() * .22).toFixed(2)}"/>`).join("");
  const ola = (y, a, c, o) => `<path d="M-40 ${y}${Array.from({ length: 28 }, (_, i) => `q10 ${i % 2 ? a : -a} 20 0t20 0`).join("")}V${y + 14}H-40Z" fill="${c}" opacity="${o}"/>`;
  const nub = (x, y, k) => `<g transform="translate(${x},${y}) scale(${k})"><ellipse rx="78" ry="34"/><ellipse cx="62" cy="10" rx="66" ry="28"/><ellipse cx="-64" cy="12" rx="62" ry="26"/><ellipse cx="14" cy="-26" rx="50" ry="30"/><ellipse cx="-34" cy="-16" rx="44" ry="26"/></g>`;
  return `<svg class="cp-svg" viewBox="0 0 1000 500" role="img" aria-label="Un iceberg: una punta pequeña sobre el agua y una parte enorme debajo. A la derecha, Martín lo mira desde su barco."><defs>
    <linearGradient id="cpC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1236"/><stop offset=".55" stop-color="#27447f"/><stop offset=".86" stop-color="#7f8fc0"/><stop offset="1" stop-color="#e9b48c"/></linearGradient>
    <linearGradient id="cpM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c6d92"/><stop offset=".3" stop-color="#114a72"/><stop offset="1" stop-color="#05122e"/></linearGradient>
    <linearGradient id="cpN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f5fb"/><stop offset="1" stop-color="#a9b3cb"/></linearGradient>
    <linearGradient id="cpB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3150"/><stop offset="1" stop-color="#0d1124"/></linearGradient>
    <filter id="cpF" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter><filter id="cpG" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="24"/></filter></defs>
  <rect width="1000" height="182" fill="url(#cpC)"/>${est}<rect y="180" width="1000" height="320" fill="url(#cpM)"/>
  <path d="M60 180L0 500H110L150 180ZM560 180L520 500H640L640 180Z" fill="#9fe0ff" opacity=".06"/>${burb}
  <g class="cp-sombra"><polygon points="${capPts(CAP_HONDO)}" fill="#07193a" opacity=".5" filter="url(#cpF)"/><text x="310" y="330" text-anchor="middle" class="cp-inc">?</text></g>
  <g class="cp-hondo">${hielo(CAP_HONDO, 312, 306, [[14, 62, 112], [128, 206, 236]], 23)}</g>
  <g class="cp-punta">${hielo(CAP_PUNTA, 298, 142, [[126, 158, 198], [255, 255, 255]], 9)}</g>
  <g class="cp-mirada"><path d="M676 102L292 60M676 106L392 178" /></g>
  <g class="cp-barco"><g class="cp-gira">
    <path d="M690 180L672 126H964Q972 156 952 206H716Q698 200 690 180Z" fill="url(#cpB)"/><path d="M694 188Q700 202 716 206H952L958 188Z" fill="#8c2a22"/><path d="M674 133H966" stroke="#f0c35a" stroke-width="2.5"/>
    <path d="M746 126V106H936V126ZM764 106V88H914V106Z" fill="#e9edf6"/><path d="M746 110H936M764 92H914" stroke="#b8c1d6" stroke-width="2"/>
    ${[778, 828, 878].map(x => `<path d="M${x} 88L${x + 5} 42H${x + 29}L${x + 26} 88Z" fill="#c4553a"/><path d="M${x + 4.200} 52L${x + 5} 42H${x + 29}L${x + 28.400} 52Z" fill="#14182c"/>`).join("")}
    ${Array.from({ length: 11 }, (_, i) => `<rect x="${756 + i * 16}" y="113" width="8" height="7" rx="1.500" fill="#ffcf6b"/>`).join("")}${Array.from({ length: 14 }, (_, i) => `<circle cx="${710 + i * 18}" cy="152" r="3.600" fill="#ffd98a"/>`).join("")}
    <g transform="translate(696,126)"><path d="M-8 0V-20Q-8 -27 0 -27Q8 -27 8 -20V0Z" fill="#101a3c"/><path d="M-1 -26V-2" stroke="#f0c35a" stroke-width="1.600" stroke-dasharray="2 3"/><circle cy="-33" r="7" fill="#e8b48c"/><path d="M-9 -37Q-7 -45 1 -45Q9 -44 8 -37Z" fill="#f5f6fa"/><path d="M-12 -36H8" stroke="#101a3c" stroke-width="3"/><path d="M-4 -20L-14 -30" stroke="#101a3c" stroke-width="5" stroke-linecap="round"/><rect x="-20" y="-35" width="12" height="6" rx="2" fill="#2b2f45"/></g></g>
    <g class="cp-golpe"><path d="M690 176l-22-12 12 20-26 2 24 10-14 20 22-10 8 24 6-24 22 8-12-20 22-8-24-4 8-20Z" fill="#ffcf6b" stroke="#d8443a" stroke-width="3"/></g></g>
  ${ola(172, 5, "#2b86a8", .55)}${ola(178, 6, "#124f77", .5)}
  <g class="cp-nube" fill="url(#cpN)" filter="url(#cpF)">${nub(300, 116, 1.420)}${nub(250, 150, 1)}${nub(362, 152, 1)}</g>
  <g class="cp-niebla" filter="url(#cpG)" fill="#c3cbe0">${[[120, 90], [420, 60], [700, 110], [930, 70], [220, 250], [520, 220], [800, 270], [130, 400], [420, 400], [610, 450]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${200 + i * 7}" ry="92"/>`).join("")}</g>
  <g class="cp-perc cp-et"><path d="M412 66Q426 66 426 82V106Q426 118 438 121Q426 124 426 138V160Q426 176 412 176"/><text x="448" y="118">Realidad</text><text x="448" y="142">percibida</text></g>
  <g class="cp-comp cp-et" transform="translate(12,0)"><path d="M124 64Q108 64 108 82V248Q108 264 94 268Q108 272 108 290V466Q108 484 124 484"/><text x="86" y="264" text-anchor="end">Realidad</text><text x="86" y="288" text-anchor="end">completa</text></g>
  <g class="cp-mapa" transform="translate(640,226)"></g></svg>`;
}
/* el mapa del capitán: lo que Martín entiende, no lo que hay */
function capMapa(E) {
  const p = E.paso, q = E.ok[1], abajo = p > 1 || q.includes(1), casco = p > 1 || q.includes(4), duda = p > 1 || q.includes(2) || q.includes(5), nube = p === 2 && E.nube, revuelto = p === 3 && E.ok[3].length < CAP_PASOS[3].items.length;
  const pi = nube ? "No hay ningún hielo." : p === 0 ? "Es un hielo que flota. El barco lo empujará." : p === 1 ? (abajo && duda ? "Lo que veo es solo una parte. Tengo que averiguar más." : abajo ? "Abajo hay mucho más de lo que yo veía." : duda ? "Quizás no lo estoy viendo todo." : "Es un hielo que flota. El barco lo empujará.")
    : p === 2 ? "El hielo sigue ahí. ¿Y si algo lo tapa?" : revuelto ? "Tengo demasiadas ideas a la vez. ¿A cuál le hago caso?" : p === 3 ? "Voy directo a algo mucho más grande de lo que veo."
    : p === 4 ? (E.dec === "sigue" ? "Estaba convencido… y estaba equivocado." : E.dec === "frena" ? "Gané tiempo. Ahora tengo que cambiar el rumbo." : E.dec === "vira" ? "Decidí con la realidad completa." : "Ya entiendo mejor. ¿Qué hago?") : "Yo cambié de idea. El iceberg nunca cambió.";
  const t = 'fill="none" stroke="#5a3a12" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"', garab = (x, y) => `<path d="M${x} ${y}q14-16 22 0t-16 12 20 6 14-20" ${t} opacity=".55"/>`;
  const svg = `<path d="M0 10L40 2 90 9 150 1 220 8 280 2 338 9 332 70 340 140 333 200 339 256 270 250 200 258 130 251 70 258 2 250 8 180 1 110Z" fill="#ecd9a8" stroke="#a8793a" stroke-width="3"/><path d="M112 6V252M226 6V254M6 170H336" stroke="#c9ad6d" stroke-width="1.500"/>
    <text x="170" y="34" text-anchor="middle" class="cp-tit">El mapa de Martín</text><path d="M20 98q10-8 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#2c6fb0" stroke-width="3"/>
    ${nube ? `<path d="M72 92q-22 0-16-18 6-14 22-8 8-20 28-10 20-6 20 14 16 6 6 22Z" fill="#f6ecd0" ${t.replace('fill="none"', "")}/>` : `<path d="M66 96L80 70 92 60 104 72 122 96Z" fill="#fff" stroke="#5a3a12" stroke-width="3" stroke-linejoin="round"/>`}
    ${abajo && !nube ? `<path class="cp-traza" d="M62 104L38 138 50 186 86 232 122 214 150 160 128 104Z" fill="#a9d4e8" stroke="#5a3a12" stroke-width="3" stroke-linejoin="round"/>` : `<text x="94" y="184" text-anchor="middle" class="cp-map-q">${duda && !nube ? "¿?" : ""}</text>`}
    ${revuelto ? garab(170, 60) + garab(230, 140) + garab(180, 200) + garab(60, 150) + garab(262, 214) : ""}
    <path d="M246 96L240 82H304L298 96Z" fill="#5a3a12"/><path d="M262 82V70H276V82M282 82V66H290V82" fill="#8c2a22"/>
    ${casco && p < 4 && !nube ? `<path d="M236 106Q196 132 158 146" ${t} stroke-dasharray="7 8"/><text x="212" y="166" class="cp-ojo">¡Cuidado!</text>` : ""}
    ${p === 5 || p === 4 && E.dec === "vira" ? `<path d="M238 108Q176 112 184 160 192 214 292 216M278 206L294 216 280 228" ${t.replace("#5a3a12", "#1f7a74").replace('"3"', '"5"')}/>` : p === 4 && E.dec === "sigue" ? `<path d="M236 106L150 120M164 108L148 120 166 130" ${t.replace("#5a3a12", "#b3261e").replace('"3"', '"5"')}/>` : ""}`;
  return [svg, pi];
}
function capPinta(raiz, E) {
  const s = raiz.querySelector(".cp-svg"), p = E.paso, q = E.ok[1], todo = CAP_PASOS[3].items.length, on = (c, v) => s.classList.toggle(c, !!v);
  on("v-hondo", p > 1 || q.includes(1) || q.includes(4)); on("v-perc", p > 0 || E.ok[0].includes(0) || E.ok[0].includes(2)); on("v-comp", p > 1 || q.includes(1));
  on("v-nube", p === 2 && E.nube); s.style.setProperty("--nb", p === 3 ? (.96 * (1 - E.ok[3].length / todo)).toFixed(2) : 0);
  s.dataset.dec = p === 4 ? E.dec || "" : p === 5 ? "vira" : ""; on("v-mira", p < 4);
  const [m, pi] = capMapa(E); s.querySelector(".cp-mapa").innerHTML = m; raiz.querySelector(".cp-pi").innerHTML = `<b>Martín piensa:</b> “${esc(pi)}”`;
}

/* ---- panel de cada paso ---- */
function capPanel(raiz, E, clase, cambia) {
  const i = E.paso, p = CAP_PASOS[i], el = raiz.querySelector(".cp-panel"), listo = capListo(E, i);
  let h = `<h3 class="cp-q">${esc(p.q)}</h3>${clase && p.items && E.ok[i].length && !listo ? "" : `<p class="cp-intro">${esc(p.intro)}</p>`}`;
  if (clase) h += (p.decs || i === 5 ? E.rev[i] : listo) ? "" : `<p class="cp-bit">✍️ Primero conversen y escriban en la bitácora.</p>`; else h += `<p class="cp-haz">${esc(p.haz)}</p>`;
  const fb = (ok, t) => `<div class="cp-fb ${ok ? "ok" : "no"}">${t}</div>`, av = E.aviso && E.aviso.i === i ? E.aviso : null;
  if (p.items) {
    const sel = E.sel != null && !E.ok[i].includes(E.sel) ? E.sel : null, quedan = p.items.map((_, k) => k).filter(k => !E.ok[i].includes(k));
    h += `<div class="cp-cartas${i === 3 ? " rev" : ""}${p.items.length > 4 ? " den" : ""}">${quedan.map(k => `<button class="cp-c${k === sel ? " on" : ""}" data-c="${k}" aria-pressed="${k === sel}">${esc(p.items[k][0])}</button>`).join("")}</div>
      <div class="cp-cats" style="--n:${p.cats.length}">${p.cats.map(([n, c], k) => `<div class="cp-cat" style="--c:${c}"><button data-k="${k}" ${sel === null ? "disabled" : ""}>${esc(n)}</button>${E.ok[i].filter(x => p.items[x][1] === k).map(x => `<span class="${av && av.k === x ? "nu" : ""}">${esc(p.items[x][0])}</span>`).join("")}</div>`).join("")}</div>`;
  }
  if (p.ops) h += `<p><button class="btn sm teal" data-nube aria-pressed="${E.nube}">${E.nube ? "🌤️ Despejar la nube" : "☁️ Que pase la nube"}</button></p><div class="cp-cartas uno">${p.ops.map((o, k) => `<button class="cp-c${E.op === k ? (o[1] ? " bien" : " mal") : ""}" data-o="${k}">${esc(o[0])}</button>`).join("")}</div>`;
  if (p.decs) h += `<div class="cp-cartas tres">${Object.entries(p.decs).map(([k, d]) => `<button class="cp-c${E.dec === k ? " on" : ""}" data-d="${k}" aria-pressed="${E.dec === k}">${esc(d[0])}</button>`).join("")}</div>`;
  if (i === 5 && !clase) h += `<textarea class="field" id="cpt" maxlength="700" aria-label="${esc(p.q)}" placeholder="No todos podemos tener “nuestra verdad” porque…">${esc(E.txt)}</textarea>`;
  const dice = `<div class="cp-av" role="status" aria-live="polite">${av ? fb(av.ok, av.t) : ""}</div>`, ver = p.decs || i === 5 ? E.rev[i] : listo;
  const der = !clase || ver && !p.decs && i < 5; /* con la conclusión a la vista, el aviso pasa a la derecha */
  if (der) h += dice;
  if (ver && p.tabla) h += `<table class="cp-t"><tr><th>Lo que Martín creía</th><th>Lo que el iceberg era</th></tr>${p.tabla.map(f => `<tr><td>${esc(f[0])}</td><td>${esc(f[1])}</td></tr>`).join("")}</table>`;
  const fin = ver ? `<div class="cp-fin">💡 ${p.fin}</div>` : "";
  if (clase) raiz.querySelector(".cp-bajo").innerHTML = (der ? "" : dice) + fin; else h += fin; /* proyectado: va bajo el dibujo, para no tener que bajar */
  if (ver && p.hecho) h += `<p class="cp-hecho"><b>El hecho histórico:</b> ${esc(p.hecho)}</p>`;
  if (!clase) h += `<p class="cp-nav">${i ? '<button class="btn sm alt" data-mv="-1">← Volver</button>' : ""} ${i > 3 && !ver ? `<button class="btn sm" data-rev ${i === 4 ? (E.dec ? "" : "disabled") : E.txt.trim().length < 15 ? "disabled" : ""}>${i === 4 ? "Comparar lo que creía con lo real" : "Comparar mi respuesta"}</button>` : ""} ${i < 5 ? (listo && ver ? '<button class="btn sm" data-mv="1">Siguiente paso →</button>' : "") : ver ? '<button class="btn sm" data-cop>Copiar mi respuesta</button> <button class="btn sm alt" data-cero>Empezar de nuevo</button>' : ""}</p>`;
  el.innerHTML = h;
  const nota = (ok, t, k) => { E.aviso = { i, ok, t, k }; suena(ok ? "ok" : "no"); };
  el.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { E.sel = +b.dataset.c; E.aviso = null; cambia("[data-k]:not(:disabled)"); });
  el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
    const k = +b.dataset.k, x = p.items[E.sel], id = E.sel; if (!x) return;
    if (x[1] === k) { E.ok[i].push(id); E.sel = null; nota(true, `<b>${esc(p.cats[k][0])}.</b> ${esc(x[2])}`, id); cambia("[data-c]"); }
    else { nota(false, `No es “${esc(p.cats[k][0].toLowerCase())}”. ${esc(capPista(i, k))}`); cambia(`[data-k="${k}"]`); }
  });
  el.querySelectorAll("[data-nube]").forEach(b => b.onclick = () => { E.nube = !E.nube; E.aviso = null; cambia("[data-nube]"); });
  el.querySelectorAll("[data-o]").forEach(b => b.onclick = () => { E.op = +b.dataset.o; const o = p.ops[E.op]; nota(!!o[1], esc(o[2])); cambia(`[data-o="${E.op}"]`); });
  el.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { E.dec = b.dataset.d; E.aviso = { i, ok: E.dec === "vira", t: esc(p.decs[E.dec][1]) }; suena(E.dec === "sigue" ? "no" : "ok"); cambia(`[data-d="${E.dec}"]`); });
  el.querySelectorAll("[data-mv]").forEach(b => b.onclick = () => { capMueve(E, +b.dataset.mv); cambia("", true); });
  el.querySelectorAll("[data-rev]").forEach(b => b.onclick = () => { capRevela(E); cambia("[data-mv='1']"); });
  const t = el.querySelector("#cpt"); if (t) t.oninput = () => { E.txt = t.value; capGuarda(E); const r = el.querySelector("[data-rev]"); if (r) r.disabled = t.value.trim().length < 15; };
  const c = el.querySelector("[data-cop]"); if (c) c.onclick = () => copiaTexto(`El mapa del capitán\n${p.q}\n${E.txt.trim()}`, "Respuesta copiada");
  const z = el.querySelector("[data-cero]"); if (z) z.onclick = () => { if (!E.txt.trim() || confirm("Se borrará tu respuesta. ¿La copiaste?")) { Object.assign(E, capNuevo(E.q)); cambia("", true); } };
}
const capPista = (i, k) => i === 0 ? "Imagina que estás parado en el barco: ¿el agua te deja verlo?"
  : i === 1 ? ["¿Basta con mirar para responderla?", "¿Se contesta mirando, o pregunta cómo pensamos?", "¿Pregunta por el hielo, o por la manera de pensar de Martín?"][k]
    : ["¿Se puede comprobar?", "¿Dice cómo ve algo Martín, o dice otra cosa?", "¿Depende del gusto de cada uno?", "¿Confía en algo sin haberlo comprobado?"][k] + " Lee de nuevo la pista.";
const capMueve = (E, d) => { E.paso = Math.max(0, Math.min(5, E.paso + d)); E.sel = null; E.aviso = null; };
/* un toque de "Revelar" muestra una sola cosa: así la clase alcanza a conversar cada tarjeta */
function capRevela(E) {
  const i = E.paso, p = CAP_PASOS[i];
  if (p.items) {
    const k = E.sel != null && !E.ok[i].includes(E.sel) ? E.sel : p.items.findIndex((_, x) => !E.ok[i].includes(x)); if (k < 0) return;
    E.ok[i].push(k); E.sel = null; E.aviso = { i, ok: true, k, t: `<b>${esc(p.items[k][0])} → ${esc(p.cats[p.items[k][1]][0])}.</b> ${esc(p.items[k][2])}` };
  } else if (p.ops) { if (!E.nube && E.op !== 1) { E.nube = true; return; } E.op = 1; E.aviso = { i, ok: true, t: esc(p.ops[1][2]) }; }
  else { if (p.decs && !E.dec) { E.dec = "vira"; E.aviso = { i, ok: true, t: esc(p.decs.vira[1]) }; } else E.rev[i] = true; }
}
const capPuede = E => { const i = E.paso; return i === 4 || i === 5 ? !E.rev[i] : !capListo(E, i); };
const capPasosHTML = E => `<div class="cp-pasos" role="tablist" aria-label="Pasos">${CAP_PASOS.map((p, k) => `<button role="tab" data-p="${k}" aria-selected="${k === E.paso}" class="${k === E.paso ? "on" : capListo(E, k) ? "ya" : ""}"><i aria-hidden="true">${p.ic}</i><span>${k + 1}. ${p.t}</span></button>`).join("")}</div>`;
const capDib = () => `<div class="cp-esc">${capEscena()}<p class="cp-pi" aria-live="polite"></p></div>`;

/* ---- alumno ---- */
function capitan(cab, ligaTabs) {
  const E = capAlumno(), main = $("#main");
  main.innerHTML = cab + `<div class="cp cp-al"><div class="cp-top"></div>${capDib()}<div class="cp-panel"></div></div>`; ligaTabs();
  const raiz = main.querySelector(".cp"), cambia = (foco, arriba) => {
    raiz.querySelector(".cp-top").innerHTML = capPasosHTML(E); raiz.querySelectorAll("[data-p]").forEach(b => { const k = +b.dataset.p; b.disabled = k > E.paso && !CAP_PASOS.slice(0, k).every((_, x) => capListo(E, x)); b.onclick = () => { capMueve(E, k - E.paso); cambia(`[data-p="${k}"]`); }; });
    capPinta(raiz, E); capPanel(raiz, E, false, cambia); capGuarda(E);
    if (arriba) raiz.scrollIntoView({ block: "start" }); if (foco) { const f = raiz.querySelector(foco); if (f) f.focus({ preventScroll: true }); }
  };
  cambia();
}

/* ---- Modo Clase: lo maneja el profesor, proyectado ---- */
let _reloj = { min: 2, queda: 120, fin: 0, id: null };
const relojTxt = () => { const s = Math.max(0, Math.ceil(_reloj.queda)); return (s / 60 | 0) + ":" + String(s % 60).padStart(2, "0"); };
function relojPinta() { const e = $("#cpR"); if (!e) return relojPara(); e.textContent = _reloj.queda <= 0 ? "¡Tiempo!" : relojTxt(); e.classList.toggle("poco", _reloj.queda <= 10); const b = $("#cpGo"); b.textContent = _reloj.id ? "⏸" : "▶"; b.setAttribute("aria-label", _reloj.id ? "Pausar el cronómetro" : "Iniciar el cronómetro"); }
function relojPara() { clearInterval(_reloj.id); _reloj.id = null; }
function relojVa() {
  if (_reloj.id) { relojPara(); return relojPinta(); }
  if (_reloj.queda <= 0) _reloj.queda = _reloj.min * 60;
  _reloj.fin = Date.now() + _reloj.queda * 1000;
  _reloj.id = setInterval(() => { _reloj.queda = (_reloj.fin - Date.now()) / 1000; if (_reloj.queda <= 0) { _reloj.queda = 0; relojPara(); suena("fin"); } relojPinta(); }, 200); relojPinta();
}
const relojPon = m => { relojPara(); _reloj.min = m; _reloj.queda = m * 60; relojPinta(); };
const pantallaCompleta = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => toast("Este navegador no permite pantalla completa: usa F11"));
function modoClase() {
  const E = _capClase = _capClase || capNuevo("clase");
  $("#root").innerHTML = `<div class="clase cp"><header class="cl-top"><b class="cl-t">🧊 El mapa del capitán</b><div class="cp-top"></div><button class="cl-b" id="cpFs" title="Pantalla completa (F)">⛶ Agrandar</button><button class="cl-b" id="cpX">Salir</button></header>
    <div class="cl-cuerpo"><div class="cl-izq">${capDib()}<div class="cp-bajo"></div></div><div class="cp-panel"></div></div>
    <footer class="cl-pie"><div class="cl-reloj" role="group" aria-label="Cronómetro"><span id="cpR" role="timer"></span><button class="cl-b" id="cpGo"></button><button class="cl-b" id="cpRe" aria-label="Reiniciar el cronómetro">↺</button>${[1, 2, 3, 5].map(m => `<button class="cl-b min" data-m="${m}">${m} min</button>`).join("")}</div>
      <button class="cl-b" id="cpCe">Empezar de nuevo</button><span class="sp"></span><button class="cl-b" id="cpA">← Anterior</button><button class="btn cl-rev" id="cpV"></button><button class="cl-b" id="cpS">Siguiente →</button></footer></div>`;
  const raiz = $("#root .clase"), cambia = foco => {
    raiz.querySelector(".cp-top").innerHTML = capPasosHTML(E); raiz.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { capMueve(E, +b.dataset.p - E.paso); cambia(); });
    capPinta(raiz, E); capPanel(raiz, E, true, cambia);
    const v = $("#cpV"), n = capPuede(E); v.disabled = !n; v.textContent = n ? "Revelar" : "✓ Revelado"; $("#cpA").disabled = !E.paso; $("#cpS").disabled = E.paso === 5;
    const av = raiz.querySelector(".cp-bajo .cp-fin") || raiz.querySelector(".cp-bajo .cp-fb"), tb = raiz.querySelector(".cp-t"); if (av) av.scrollIntoView({ block: "nearest" }); if (tb) tb.scrollIntoView({ block: "nearest" });
    if (typeof foco === "string" && foco) { const f = raiz.querySelector(foco); if (f) f.focus({ preventScroll: true }); }
  };
  $("#cpV").onclick = () => { capRevela(E); suena("ok"); cambia(); }; $("#cpA").onclick = () => { capMueve(E, -1); cambia(); }; $("#cpS").onclick = () => { capMueve(E, 1); cambia(); };
  $("#cpCe").onclick = () => { Object.assign(E, capNuevo("clase")); relojPon(_reloj.min); cambia(); };
  $("#cpFs").onclick = pantallaCompleta; $("#cpX").onclick = () => { relojPara(); if (document.fullscreenElement) document.exitFullscreen(); location.hash = ""; };
  $("#cpGo").onclick = relojVa; $("#cpRe").onclick = () => relojPon(_reloj.min); raiz.querySelectorAll("[data-m]").forEach(b => b.onclick = () => relojPon(+b.dataset.m));
  relojPinta(); cambia();
}
/* teclado y control remoto de presentaciones: ← → cambian de paso, R revela, F pantalla completa */
document.addEventListener("keydown", e => {
  if (location.hash !== "#clase" || e.ctrlKey || e.metaKey || e.altKey) return;
  const id = { ArrowRight: "cpS", PageDown: "cpS", ArrowLeft: "cpA", PageUp: "cpA", r: "cpV", R: "cpV", f: "cpFs", F: "cpFs" }[e.key], b = id && document.getElementById(id);
  if (b && !b.disabled) { e.preventDefault(); b.click(); }
});
