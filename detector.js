/* ============================================================
   EL DETECTOR DE CONTRADICCIONES · principio de no contradicción
   Idea central: hay contradicción solo si una frase niega lo que dice la otra,
   al mismo tiempo y en el mismo sentido. Si falta una de las tres, las dos pueden ser verdaderas.
   Sin puntaje. Alumno y Modo Clase: ver clase.js. Los textos se corrigen aquí arriba.
   ============================================================ */
const DET_LUCES = ["Una niega a la otra", "Mismo momento", "Mismo sentido"];
const DET_PREG = ["¿Una frase niega lo que dice la otra?", "¿Hablan del mismo momento?", "¿Lo dicen en el mismo sentido?"];
const DET_PISTA = ["Compáralas: ¿una rechaza justo lo que la otra afirma, o solo dicen cosas distintas?", "Fíjate cuándo pasa cada cosa.", "¿Las dos hablan de lo mismo y del mismo modo?"];
/* [frase A, frase B, [niega, momento, sentido], explicación] */
const DET_CASOS = [
  ["Ayer a las 8 de la noche, Tomás estaba en su casa.", "Ayer a las 8 de la noche, Tomás no estaba en su casa.", [1, 1, 1], "La misma persona, el mismo lugar y la misma hora: no pudo estar y no estar."],
  ["En marzo, Elisa no sabía nadar.", "En diciembre, Elisa sabe nadar.", [1, 0, 1], "Entre marzo y diciembre, Elisa aprendió. Son dos momentos distintos."],
  ["Martina es grande: es la mayor de sus hermanos.", "Martina no es grande: es la más baja del curso.", [1, 1, 0], "“Grande” habla primero de su edad y después de su estatura. La palabra es la misma, pero el sentido cambió."],
  ["A Bruno le gusta el fútbol.", "A Bruno le gusta el básquetbol.", [0, 1, 1], "Son cosas distintas, pero ninguna rechaza a la otra: a Bruno le pueden gustar los dos deportes."],
  ["Hoy, todos los alumnos del 7° trajeron la autorización.", "Hoy, Vicente, que es del 7°, no trajo la autorización.", [1, 1, 1], "Si Vicente es del 7° y no la trajo, entonces no la trajeron todos."],
  ["A Julieta le parece rico el helado de menta.", "A Simón no le parece rico el helado de menta.", [1, 1, 0], "Cada frase habla del gusto de una persona distinta. Se puede opinar distinto sin contradecirse."]
];
/* pares que chocan: [A, B, [[cambio, luz que se apaga (1 momento, 2 sentido, 0 ninguna), explicación], ...]] */
const DET_REPARA = [
  ["La lámpara de la sala está encendida.", "La lámpara de la sala no está encendida.", [
    ["La lámpara de la sala está apagada.", 0, "“Apagada” y “no encendida” dicen lo mismo. El choque sigue."],
    ["Ayer, la lámpara de la sala no estaba encendida.", 1, "Ahora son dos momentos: ayer estaba apagada y hoy está encendida."],
    ["Estoy seguro de que la lámpara no está encendida.", 0, "Decirlo con más seguridad no quita el choque."]]],
  ["Elena es rápida.", "Elena no es rápida.", [
    ["Elena es lenta.", 0, "Cambió la palabra, pero sigue negando que sea rápida."],
    ["Elena nunca ha sido rápida.", 0, "Ahora niega todavía más. El choque sigue."],
    ["Elena es rápida para correr, pero no para nadar.", 2, "Ahora se entiende en qué sentido es rápida y en qué sentido no."]]],
  ["Nadie entró a la sala durante el recreo.", "Camila entró a la sala durante el recreo.", [
    ["Camila entró a la sala después del recreo.", 1, "Entró en otro momento. Las dos frases pueden ser verdaderas."],
    ["Camila entró muy rápido a la sala durante el recreo.", 0, "Aunque haya sido rápido, entró. “Nadie” no deja excepciones."],
    ["Solo Camila entró a la sala durante el recreo.", 0, "Si entró ella, ya no es verdad que no entró nadie."]]]
];
const DET_TESTIGO = [
  "A las 10, el trofeo estaba en la vitrina.",
  "Desde las 10 hasta las 11 estuve solo en el gimnasio.",
  "A las 12, el trofeo ya no estaba en la vitrina.",
  "A las 10:30 conversé con Paula dentro del gimnasio.",
  "La puerta de adelante estaba cerrada.",
  "Salí por la puerta de atrás, que estaba abierta."
];
const DET_CHOQUE = [1, 3], DET_TRAMPAS = { "0,2": [[1, 0, 1], "El trofeo estaba a las 10 y a las 12 ya no: son dos momentos distintos."], "4,5": [[0, 1, 1], "Son dos puertas distintas: una cerrada y otra abierta."] };
const DET_PASOS = [
  { t: "Detectar", ic: "⚡", q: "¿Se contradicen estas dos frases?", intro: "El detector compara dos frases. Se activa solo si no pueden ser verdaderas a la vez.",
    haz: "Responde las tres preguntas y enciende el detector.",
    fin: "Hay contradicción solo cuando se encienden <b>las tres luces</b>: una frase niega lo que dice la otra, al mismo tiempo y en el mismo sentido. Si falta una, las dos pueden ser verdaderas." },
  { t: "Reparar", ic: "🔧", q: "¿Qué cambio elimina la contradicción?", intro: "Estas dos frases chocan. A veces alguien se contradice solo porque no explicó bien cuándo o en qué sentido lo decía.",
    haz: "Elige qué debería decir la segunda frase para que las dos puedan ser verdaderas.",
    fin: "Decirlo con más fuerza o con otras palabras no quita el choque. Lo quita aclarar <b>cuándo</b> o <b>en qué sentido</b> lo decimos." },
  { t: "El testigo", ic: "🕵️", q: "¿Qué dos frases del testigo se contradicen?", intro: "Desapareció el trofeo del colegio. Un testigo cuenta lo que hizo esa mañana, pero algo no calza.",
    haz: "Toca dos frases para ponerlas en el detector.",
    fin: "No pudo estar solo y conversar con Paula a la misma hora: <b>al menos una de las dos frases es falsa</b>. Pero el detector no dice cuál. El testigo pudo mentir o recordar mal: hay que seguir investigando." },
  { t: "¿Cuántas?", ic: "⚖️", q: "¿Cuántas de estas frases son verdaderas?", intro: "Hay una caja cerrada y nadie sabe si la llave está adentro. Piensa en este mismo momento.",
    haz: "Elige una respuesta.", par: ["La llave está en la caja.", "La llave no está en la caja."],
    ops: [["Pueden ser verdaderas las dos.", 0, "Entonces la llave estaría y no estaría ahí al mismo tiempo. Eso rompe el principio de no contradicción."],
      ["Pueden ser falsas las dos.", 0, "Si es falso que está, entonces no está. No hay una tercera posibilidad: es el principio del tercero excluido."],
      ["Exactamente una es verdadera.", 1, "Una es verdadera y la otra es falsa, aunque todavía no sepamos cuál."]],
    fin: "Por la <b>no contradicción</b>, no pueden ser verdaderas las dos. Por el <b>tercero excluido</b>, no pueden ser falsas las dos. Que no sepamos cuál es verdadera no significa que no haya una verdad." },
  { t: "Cierre", ic: "💎", q: "¿Por qué hay que evitar las contradicciones cuando buscamos la verdad?", intro: "Piensa en el testigo y en lo que mostró el detector.",
    haz: "Responde con tus palabras y da un ejemplo. Después compara tu respuesta.",
    fin: "Quien se contradice dice al menos una cosa falsa. Encontrar la contradicción no nos entrega la verdad completa, pero nos muestra <b>dónde seguir buscando</b>. Por eso un buen detective revisa también sus propias palabras." }
];

/* c caso, sw interruptores, run lectura correcta, hc casos resueltos · rc reparación, rs opción, hr reparaciones hechas · ts frases del testigo */
const detNuevo = q => ({ q, paso: 0, c: 0, sw: [null, null, null], run: false, hc: 0, rc: 0, rs: null, hr: 0, ts: [], op: null, rev: false, txt: "" });
const detListo = (E, i) => [E.hc >= DET_CASOS.length, E.hr >= DET_REPARA.length, E.ts.join() === DET_CHOQUE.join(), E.op === 2, E.rev][i];
const detParTestigo = E => E.ts.length < 2 ? null : E.ts.join() === DET_CHOQUE.join() ? [[1, 1, 1]] : DET_TRAMPAS[E.ts.join()] || [[0, null, null], "Las dos pueden ser verdaderas a la vez: ninguna niega a la otra."];

/* ---- la máquina ---- */
function detDib() {
  const bob = x => `<g transform="translate(${x},0)"><path d="M-26 262V120H26V262Z" fill="url(#dtO)"/>${Array.from({ length: 9 }, (_, i) => `<path d="M-30 ${134 + i * 14}h60" stroke="#6b3f12" stroke-width="5" stroke-linecap="round"/>`).join("")}<rect x="-8" y="86" width="16" height="36" fill="#9aa3b8"/><circle cy="66" r="30" fill="url(#dtE)"/><circle class="dt-halo" cy="66" r="44" fill="#9fd8ff"/></g>`;
  const rem = [[262, 118], [738, 118], [262, 292], [738, 292]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#7a5208"/><path d="M${x - 4} ${y}h8" stroke="#2b1a02" stroke-width="2"/>`).join("");
  const marcas = Array.from({ length: 13 }, (_, i) => { const a = (-150 + i * 10) * Math.PI / 180, r = i % 3 ? 84 : 78; return `<path d="M${(500 + Math.cos(a) * r).toFixed(1)} ${(206 + Math.sin(a) * r).toFixed(1)}L${(500 + Math.cos(a) * 92).toFixed(1)} ${(206 + Math.sin(a) * 92).toFixed(1)}" stroke="#3a2a10" stroke-width="${i % 3 ? 2 : 4}"/>`; }).join("");
  const rayo = (d, w) => `<path d="${d}" fill="none" stroke="#7fc8ff" stroke-width="${w + 9}" opacity=".35" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linejoin="round"/>`;
  return `<div class="cp-esc dt"><div class="dt-tiras"><p class="dt-a"><b>A</b><span></span></p><p class="dt-b"><b>B</b><span></span></p></div>
  <svg class="dt-svg" viewBox="0 0 1000 340" role="img" aria-label="Máquina con dos bobinas, una aguja y tres luces"><defs>
    <linearGradient id="dtO" x1="0" x2="1"><stop offset="0" stop-color="#8a5a1c"/><stop offset=".35" stop-color="#f0c35a"/><stop offset=".6" stop-color="#c58a2c"/><stop offset="1" stop-color="#5f3a0c"/></linearGradient>
    <linearGradient id="dtP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9953a"/><stop offset=".5" stop-color="#946322"/><stop offset="1" stop-color="#543409"/></linearGradient>
    <radialGradient id="dtE" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#b9c4d8"/><stop offset="1" stop-color="#3f4a66"/></radialGradient>
    <radialGradient id="dtG"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#e2c581"/></radialGradient></defs>
    <path d="M0 312H1000V340H0Z" fill="#141a3c"/><path d="M130 262H870L890 314H110Z" fill="#3a2a16"/><path d="M130 262H870" stroke="#f0c35a" stroke-width="3"/>
    ${bob(165)}${bob(835)}<rect x="240" y="98" width="520" height="214" rx="26" fill="url(#dtP)" stroke="#f0c35a" stroke-width="4"/>${rem}
    <circle cx="500" cy="196" r="112" fill="#5f3a0c"/><circle cx="500" cy="196" r="103" fill="url(#dtG)"/>${marcas}
    <path d="M422 161A91 91 0 0 1 455 127" fill="none" stroke="#2e8b57" stroke-width="9"/><path d="M545 127A91 91 0 0 1 578 161" fill="none" stroke="#b3261e" stroke-width="9"/>
    <text x="500" y="252" text-anchor="middle" class="dt-lec">Listo</text><g class="dt-aguja"><path d="M494 210L500 118 506 210Z" fill="#b3261e"/></g><circle cx="500" cy="208" r="10" fill="#3a2a10"/>
    ${[[318, 0], [682, 1]].map(([x, k]) => `<g transform="translate(${x},180)"><circle r="36" fill="#3a2408"/><circle r="29" class="dt-ojo o${k}"/><ellipse cx="-9" cy="-11" rx="9" ry="6" fill="#fff" opacity=".35"/></g>`).join("")}
    <g class="dt-rayos">${rayo("M190 58L262 44 300 74 362 36 420 78 486 40 548 74 612 34 668 72 738 42 810 60", 5)}${rayo("M192 74L280 88 340 60 430 92 520 62 600 90 690 60 760 88 808 72", 3)}</g></svg>
  <div class="dt-luces">${DET_LUCES.map(t => `<div class="dt-luz"><i></i><span>${t}</span><b></b></div>`).join("")}</div></div>`;
}
function detVista(E) { /* { a, b, l: tres luces (1, 0, null), r: "" | choque | calma | error } */
  const p = E.paso, de = l => l.every(x => x === 1) ? "choque" : "calma";
  if (p === 0) { const c = DET_CASOS[E.c]; return { a: c[0], b: c[1], l: E.sw, r: E.run ? de(E.sw) : E.mal ? "error" : "", mal: E.mal }; }
  if (p === 1) { const c = DET_REPARA[E.rc], o = E.rs === null ? null : c[2][E.rs], l = [1, 1, 1]; if (o && o[1]) l[o[1]] = 0; return { a: c[0], b: o ? o[0] : c[1], l, r: de(l) }; }
  if (p === 2) { const x = detParTestigo(E); return { a: E.ts[0] != null ? DET_TESTIGO[E.ts[0]] : "", b: E.ts[1] != null ? DET_TESTIGO[E.ts[1]] : "", l: x ? x[0] : [null, null, null], r: x ? de(x[0]) : "" }; }
  if (p === 3) return { a: DET_PASOS[3].par[0], b: DET_PASOS[3].par[1], l: [1, 1, 1], r: "choque" };
  return { a: "Es así.", b: "No es así.", l: [1, 1, 1], r: "choque" };
}
function detPinta(raiz, E) {
  const m = raiz.querySelector(".dt"), v = detVista(E); m.dataset.r = v.r;
  [["a", v.a], ["b", v.b]].forEach(([k, t]) => { const x = m.querySelector(`.dt-${k}`); x.classList.toggle("vacia", !t); x.querySelector("span").textContent = t || "Elige una frase"; });
  m.querySelectorAll(".dt-luz").forEach((x, i) => { const s = v.l[i]; x.className = "dt-luz " + (v.mal && v.mal.includes(i) ? "rev" : s === 1 ? "si" : s === 0 ? "no" : ""); x.querySelector("b").textContent = v.mal && v.mal.includes(i) ? "Revisar" : s === 1 ? "Sí" : s === 0 ? "No" : "?"; });
  m.querySelector(".dt-lec").textContent = { choque: "¡Choque!", calma: "Sin choque", error: "Revisa" }[v.r] || "Listo";
}

/* ---- panel de cada paso ---- */
const detDictamen = c => c[2].every(Boolean) ? "Hay contradicción." : "No hay contradicción.";
function detPanel(raiz, E, clase, cambia) {
  const i = E.paso, p = DET_PASOS[i], el = raiz.querySelector(".cp-panel"), ver = detListo(E, i), av = E.aviso && E.aviso.i === i ? E.aviso : null, nota = (ok, t) => { E.aviso = { i, ok, t }; suena(ok ? "ok" : "no"); };
  const cuenta = (n, t, q) => `<span class="dt-n">${q} ${n + 1} de ${t}</span>`, carta = (k, t, c) => `<button class="cp-c${c}" data-o="${k}">${esc(t)}</button>`;
  let h = `<h3 class="cp-q">${esc(p.q)}</h3>`; if (i === 0) h += cuenta(E.c, DET_CASOS.length, "Caso"); if (i === 1) h += cuenta(E.rc, DET_REPARA.length, "Par");
  h += `<p class="cp-intro">${esc(p.intro)}</p>`;
  h += clase ? (ver || (i === 0 && E.run) ? "" : `<p class="cp-bit">✍️ Primero conversen y escriban en la bitácora.</p>`) : `<p class="cp-haz">${esc(p.haz)}</p>`;
  if (i === 0) h += `<div class="dt-pre">${DET_PREG.map((t, k) => `<div class="${E.mal && E.mal.includes(k) ? "rev" : ""}"><span id="dtq${k}">${t}</span><span class="dt-sn" role="group" aria-labelledby="dtq${k}">${[[1, "Sí"], [0, "No"]].map(([v, n]) => `<button data-s="${k}${v}" aria-pressed="${E.sw[k] === v}" class="${E.sw[k] === v ? "on" : ""}" ${E.run ? "disabled" : ""}>${n}</button>`).join("")}</span></div>`).join("")}</div>
    <p>${E.run ? (E.c + 1 < DET_CASOS.length ? '<button class="btn sm" data-sig>Siguiente caso →</button>' : "") : `<button class="btn sm teal" data-on ${E.sw.includes(null) ? "disabled" : ""}>⚡ Encender el detector</button>`}</p>`;
  if (i === 1) { const c = DET_REPARA[E.rc], ok = E.rs !== null && c[2][E.rs][1]; h += `<p class="dt-o"><b>B decía:</b> ${esc(c[1])}</p><div class="cp-cartas uno">${c[2].map((o, k) => carta(k, o[0], E.rs === k ? (o[1] ? " bien" : " mal") : "")).join("")}</div>${ok && E.rc + 1 < DET_REPARA.length ? '<p><button class="btn sm" data-sig>Siguiente par →</button></p>' : ""}`; }
  if (i === 2) h += `<div class="cp-cartas uno">${DET_TESTIGO.map((t, k) => carta(k, `“${t}”`, E.ts.includes(k) ? (ver ? " mal" : " on") : "")).join("")}</div>`;
  if (i === 3) h += `<div class="cp-cartas uno">${p.ops.map((o, k) => carta(k, o[0], E.op === k ? (o[1] ? " bien" : " mal") : "")).join("")}</div>`;
  if (i === 4 && !clase) h += `<textarea class="field" id="cpt" maxlength="700" aria-label="${esc(p.q)}" placeholder="Hay que evitar las contradicciones porque… Por ejemplo,…">${esc(E.txt)}</textarea>`;
  const dice = `<div class="cp-av" role="status" aria-live="polite">${av ? `<div class="cp-fb ${av.ok ? "ok" : "no"}">${av.t}</div>` : ""}</div>`, fin = ver ? `<div class="cp-fin">💡 ${p.fin}</div>` : "", der = !clase || ver;
  if (der) h += dice; if (clase) raiz.querySelector(".cp-bajo").innerHTML = (der ? "" : dice) + fin; else h += fin;
  if (!clase) h += `<p class="cp-nav">${i ? '<button class="btn sm alt" data-mv="-1">← Volver</button>' : ""} ${i < 4 ? (ver ? '<button class="btn sm" data-mv="1">Siguiente paso →</button>' : "") : ver ? '<button class="btn sm" data-cop>Copiar mi respuesta</button> <button class="btn sm alt" data-cero>Empezar de nuevo</button>' : `<button class="btn sm" data-rev ${E.txt.trim().length < 15 ? "disabled" : ""}>Comparar mi respuesta</button>`}</p>`;
  el.innerHTML = h;
  const uno = (s, f) => { const b = el.querySelector(s); if (b) b.onclick = f; };
  el.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { E.sw[+b.dataset.s[0]] = +b.dataset.s[1]; E.mal = null; E.aviso = null; cambia(`[data-s="${b.dataset.s}"]`); });
  uno("[data-on]", () => {
    const c = DET_CASOS[E.c], mal = [0, 1, 2].filter(k => E.sw[k] !== c[2][k]);
    if (mal.length) { E.mal = mal; nota(false, `<b>Lectura dudosa.</b> ${esc(DET_PISTA[mal[0]])}`); cambia(`[data-s="${mal[0]}1"]`); } else { detResuelve(E); suena("ok"); cambia("[data-sig]"); }
  });
  uno("[data-sig]", () => { detSigue(E); cambia(i ? "[data-o]" : "[data-s]"); });
  el.querySelectorAll("[data-o]").forEach(b => b.onclick = () => {
    const k = +b.dataset.o;
    if (i === 1) { if (E.rs !== null && DET_REPARA[E.rc][2][E.rs][1]) return; E.rs = k; const o = DET_REPARA[E.rc][2][k]; if (o[1]) E.hr = Math.max(E.hr, E.rc + 1); nota(!!o[1], esc(o[2])); }
    if (i === 2) {
      if (ver) return; if (E.ts.length > 1) E.ts = []; E.ts = E.ts.includes(k) ? E.ts.filter(x => x !== k) : [...E.ts, k].sort(); E.aviso = null;
      const x = detParTestigo(E); if (x) nota(!x[1], x[1] ? `<b>Sin choque.</b> ${esc(x[1])}` : "<b>¡Las encontraste!</b> Las tres luces están encendidas.");
    }
    if (i === 3) { E.op = k; nota(!!p.ops[k][1], esc(p.ops[k][2])); }
    cambia(`[data-o="${k}"]`);
  });
  el.querySelectorAll("[data-mv]").forEach(b => b.onclick = () => { actMueve(ACT.detector, E, +b.dataset.mv); cambia("", true); });
  uno("[data-rev]", () => { E.rev = true; cambia("[data-cop]"); }); actTexto(ACT.detector, E, el, cambia, p.q);
}
function detResuelve(E) { const c = DET_CASOS[E.c]; E.sw = c[2].slice(); E.mal = null; E.run = true; E.hc = Math.max(E.hc, E.c + 1); E.aviso = { i: 0, ok: true, t: `<b>${detDictamen(c)}</b> ${esc(c[3])}` }; }
function detSigue(E) { E.aviso = null; if (E.paso === 0) { E.c++; E.sw = [null, null, null]; E.run = false; E.mal = null; } else { E.rc++; E.rs = null; } }
/* en clase, "Revelar" muestra una respuesta y el toque siguiente pasa al caso que viene */
function detRevela(E) {
  const i = E.paso;
  if (i === 0) return E.run ? detSigue(E) : detResuelve(E);
  if (i === 1) { const o = DET_REPARA[E.rc][2]; if (E.rs !== null && o[E.rs][1]) return detSigue(E); E.rs = o.findIndex(x => x[1]); E.hr = Math.max(E.hr, E.rc + 1); E.aviso = { i, ok: true, t: esc(o[E.rs][2]) }; }
  if (i === 2) { E.ts = DET_CHOQUE.slice(); E.aviso = null; }
  if (i === 3) { E.op = 2; E.aviso = { i, ok: true, t: esc(DET_PASOS[3].ops[2][2]) }; }
  if (i === 4) E.rev = true;
}
const detPuede = E => { const i = E.paso, r = E.rs !== null && DET_REPARA[E.rc][2][E.rs][1]; return detListo(E, i) && !(i === 0 && E.c + 1 < DET_CASOS.length) && !(i === 1 && E.rc + 1 < DET_REPARA.length) ? false : i === 0 && E.run ? "Siguiente caso" : i === 1 && r ? "Siguiente par" : true; };
ACT.detector = { t: "Detector de contradicciones", ic: "⚡", sk: "dv7_det", pasos: DET_PASOS, nuevo: detNuevo, listo: detListo, dib: detDib, pinta: detPinta, panel: detPanel, revela: detRevela, puede: detPuede };
