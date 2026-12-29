/* ============================================================
   EL JUEGO DE LOS CÍRCULOS · validez del silogismo
   Idea central: un silogismo es válido si no hay ningún dibujo donde las premisas se cumplan
   y la conclusión no. El alumno mueve los círculos e intenta encontrar ese dibujo.
   Sin puntaje. Alumno y Modo Clase: ver clase.js. Los textos se corrigen aquí arriba.

   piezas: [nombre, color s|m|p, radio (0 = un solo individuo), x, y al empezar]
   relación: ["in", a, b] a dentro de b · ["out", a, b] separados · ["x", a, b] cruzados · null no dice nada
   sol: lugar de cada pieza al revelar. Mesa de 700 × 320.
   ============================================================ */
const CIR_FRASES = [
  { p: [["Todos los perros son animales.", ["in", 0, 1]]], s: [["Perros", "s", 52, 590, 160], ["Animales", "p", 140, 220, 160]], sol: [[220, 200], [220, 160]],
    pi: "Todavía hay perros fuera de los animales. Con “todos”, el círculo entero queda adentro.", ok: "Todos los perros están dentro de los animales. Pero también hay animales que no son perros." },
  { p: [["Rocky es un perro.", ["in", 0, 1]]], s: [["Rocky", "s", 0, 580, 100], ["Perros", "m", 115, 230, 160]], sol: [[215, 190], [230, 160]],
    pi: "Rocky todavía está fuera de los perros.", ok: "Cuando hablamos de un solo individuo, lo dibujamos con un punto." },
  { p: [["Ningún pez es mamífero.", ["out", 0, 1]]], s: [["Peces", "m", 100, 290, 160], ["Mamíferos", "p", 120, 410, 160]], sol: [[150, 160], [500, 160]],
    pi: "Los círculos todavía se tocan: habría peces que son mamíferos.", ok: "“Ningún” separa los círculos: no hay nada que esté en los dos." }
];
const CIR_CASOS = [
  { p: [["Todas las ballenas son mamíferos.", ["in", 0, 1]], ["Todos los mamíferos son animales.", ["in", 1, 2]]], c: ["Todas las ballenas son animales.", ["in", 0, 2]], v: 1,
    s: [["Ballenas", "s", 44, 640, 70], ["Mamíferos", "m", 90, 475, 200], ["Animales", "p", 150, 190, 160]], sol: [[190, 232], [190, 205], [190, 160]],
    ok: "Las ballenas están dentro de los mamíferos, y los mamíferos dentro de los animales. No hay forma de sacarlas sin romper una premisa." },
  { p: [["Todas las bicicletas tienen ruedas.", ["in", 1, 2]], ["Este objeto tiene ruedas.", ["in", 0, 2]]], c: ["Este objeto es una bicicleta.", ["in", 0, 1]], v: 0,
    s: [["Este objeto", "s", 0, 560, 70], ["Bicicletas", "p", 70, 520, 210], ["Cosas con ruedas", "m", 150, 210, 160]], sol: [[255, 100], [175, 215], [210, 160]],
    ok: "El objeto puede tener ruedas y no ser una bicicleta: podría ser un auto." },
  { p: [["Ninguna araña es un insecto.", ["out", 1, 2]], ["Todas las tarántulas son arañas.", ["in", 0, 1]]], c: ["Ninguna tarántula es un insecto.", ["out", 0, 2]], v: 1,
    s: [["Tarántulas", "s", 50, 630, 90], ["Arañas", "m", 110, 330, 170], ["Insectos", "p", 115, 180, 160]], sol: [[500, 200], [500, 165], [180, 160]],
    ok: "Si las arañas están separadas de los insectos, las tarántulas, que están dentro de las arañas, también lo están." },
  { p: [["Todos los gatos saben leer.", ["in", 1, 2]], ["Michi es un gato.", ["in", 0, 1]]], c: ["Michi sabe leer.", ["in", 0, 2]], v: 1,
    s: [["Michi", "s", 0, 620, 70], ["Gatos", "m", 85, 490, 210], ["Saben leer", "p", 148, 200, 160]], sol: [[195, 225], [200, 205], [200, 160]],
    ok: "La conclusión se sigue de las premisas, aunque sea disparatada. Falla otra cosa: la primera premisa es falsa." },
  { p: [["Todos los delfines son animales.", ["in", 0, 2]], ["Todos los mamíferos son animales.", ["in", 1, 2]]], c: ["Todos los delfines son mamíferos.", ["in", 0, 1]], v: 0,
    s: [["Delfines", "s", 46, 620, 80], ["Mamíferos", "p", 78, 480, 220], ["Animales", "m", 152, 200, 160]], sol: [[272, 105], [160, 210], [200, 160]],
    ok: "En la realidad, los delfines sí son mamíferos. Pero estas premisas no lo demuestran: solo dicen que ambos son animales." }
];
/* dibujo de cada opción: s piezas ya ubicadas */
const CIR_FALTA = [
  { a: ["Todos los del taller de ciencias van al museo.", ["in", 1, 2]], c: ["Sofía va al museo.", ["in", 0, 2]], ops: [
    ["Sofía quiere ir al museo.", null, 0, "Querer ir no es lo mismo que ir. Sofía podría quedar afuera."],
    ["Sofía es del taller de ciencias.", ["in", 0, 1], 1, "Sofía está dentro del taller, y el taller entero va al museo. La conclusión se sigue."],
    ["Sofía es amiga de alguien del taller.", null, 0, "Su amistad no la pone dentro del taller. Sofía podría quedar afuera."]],
    s: [["Sofía", "s", 0, 520, 150], ["Taller de ciencias", "m", 92, 200, 200], ["Van al museo", "p", 148, 200, 160]], d: { 1: [["Sofía", "s", 0, 185, 215], ["Taller de ciencias", "m", 92, 200, 200], ["Van al museo", "p", 148, 200, 160]] } },
  { a: ["Todas las orquídeas son flores.", ["in", 0, 1]], c: ["Todas las orquídeas son plantas.", ["in", 0, 2]], ops: [
    ["Todas las plantas son flores.", ["in", 2, 1], 0, "Está al revés. Las plantas quedarían dentro de las flores, y las orquídeas podrían quedar fuera de las plantas."],
    ["Algunas plantas son flores.", ["x", 2, 1], 0, "“Algunas” no alcanza: las orquídeas podrían estar en la parte que queda fuera de las plantas."],
    ["Todas las flores son plantas.", ["in", 1, 2], 1, "Las orquídeas están dentro de las flores, y las flores dentro de las plantas. La conclusión se sigue."]],
    s: [["Orquídeas", "s", 48, 180, 200], ["Flores", "m", 95, 180, 170], ["Plantas", "p", 145, 510, 160]],
    d: { 0: [["Orquídeas", "s", 48, 300, 200], ["Flores", "m", 150, 230, 160], ["Plantas", "p", 65, 165, 190]], 1: [["Orquídeas", "s", 48, 165, 190], ["Flores", "m", 115, 210, 160], ["Plantas", "p", 125, 385, 160]], 2: [["Orquídeas", "s", 48, 230, 225], ["Flores", "m", 92, 230, 200], ["Plantas", "p", 148, 230, 160]] } }
];
const CIR_TROFEO = { p: [["Quien sacó el trofeo salió por la puerta de atrás.", ["in", 1, 2]], ["El testigo salió por la puerta de atrás.", ["in", 0, 2]]], c: ["El testigo sacó el trofeo.", ["in", 0, 1]],
  s: [["Testigo", "s", 0, 170, 235], ["Sacó el trofeo", "p", 76, 180, 215], ["Salió por atrás", "m", 150, 230, 160]], sol: [[300, 120], [180, 215], [230, 160]] };
const CIR_PASOS = [
  { t: "Dibujar", ic: "✏️", q: "¿Cómo se dibuja esta frase?", intro: "Cada círculo reúne todas las cosas de un mismo grupo. Un punto es un solo individuo.",
    haz: "Arrastra las piezas hasta que la frase se cumpla.",
    fin: "<b>Todos</b> pone un círculo dentro del otro. <b>Ningún</b> los separa. Un <b>individuo</b> es un punto dentro o fuera de un círculo." },
  { t: "A prueba", ic: "⭕", q: "¿La conclusión se sigue de las premisas?", intro: "Haz que se cumplan las dos premisas. Después intenta que la conclusión falle, sin romper ninguna premisa.",
    haz: "Mueve las piezas y decide: ¿es válido o inválido?",
    fin: "Es <b>inválido</b> si existe al menos un dibujo donde las premisas se cumplen y la conclusión no. Es <b>válido</b> si ese dibujo es imposible. Un silogismo puede ser válido y tener una premisa falsa." },
  { t: "Falta una", ic: "🧩", q: "¿Qué premisa falta?", intro: "A este silogismo se le perdió una premisa.",
    haz: "Elige la que obliga a aceptar la conclusión. Mira cómo cambia el dibujo.",
    fin: "La premisa que falta debe <b>unir</b> lo que estaba separado. Fíjate en el orden: “todas las flores son plantas” no dice lo mismo que “todas las plantas son flores”." },
  { t: "El caso", ic: "🕵️", q: "¿Qué le respondes a este detective?", intro: "Un detective acusa al testigo del trofeo con este silogismo. Mueve el punto del testigo sin romper las premisas.",
    haz: "Prueba el dibujo y elige tu respuesta.",
    ops: [["“Tienes razón: el testigo sacó el trofeo.”", 0, "Mueve el punto: el testigo pudo salir por atrás sin haber sacado el trofeo."],
      ["“Te equivocas: el testigo es inocente.”", 0, "Eso tampoco lo sabemos. Que el argumento falle no demuestra lo contrario."],
      ["“Con eso no alcanza: otras personas pudieron salir por ahí.”", 1, "Las premisas se cumplen y la conclusión puede fallar. El silogismo es inválido."]],
    fin: "Un argumento inválido <b>no demuestra</b> su conclusión, pero tampoco demuestra que sea falsa. Antes de acusar a alguien hay que buscar mejores pruebas." },
  { t: "Cierre", ic: "💎", q: "¿Para qué sirve revisar si un argumento es válido cuando buscamos la verdad?", intro: "Piensa en Michi, el gato que sabía leer, y en el testigo del trofeo.",
    haz: "Responde con tus palabras y da un ejemplo. Después compara tu respuesta.",
    fin: "Hay que revisar dos cosas: que la conclusión <b>se siga</b> de las premisas y que las premisas <b>sean verdaderas</b>. Si se cumplen las dos, la conclusión es verdadera. Si falla una, todavía no está demostrada." }
];

/* n caso de cada paso, h resueltos de cada paso, r respuesta elegida, vio premisas cumplidas alguna vez, pos lugares de las piezas */
const cirNuevo = q => ({ q, paso: 0, n: [0, 0, 0], h: [0, 0, 0], r: null, vio: false, op: null, rev: false, txt: "", pk: "", pos: null });
const CIR_LISTAS = [CIR_FRASES, CIR_CASOS, CIR_FALTA];
const cirListo = (E, i) => i < 3 ? E.h[i] >= CIR_LISTAS[i].length : i === 3 ? E.op === 2 : E.rev;
const cirHecho = E => E.paso < 3 && E.h[E.paso] > E.n[E.paso]; /* el caso que está en la mesa ya se resolvió */
const cirElegida = E => E.paso === 2 && E.r === null && cirHecho(E) ? CIR_FALTA[E.n[2]].ops.findIndex(o => o[2]) : E.r;

/* lo que hay en la mesa: { k, p premisas, c conclusión, s piezas, fijo, sol } */
function cirMesa(E) {
  const i = E.paso, n = E.n[i];
  if (i === 0) return { k: "a" + n, ...CIR_FRASES[n] };
  if (i === 1) return { k: "b" + n, ...CIR_CASOS[n] };
  if (i === 2) { const f = CIR_FALTA[n], o = cirElegida(E), x = o === null ? null : f.ops[o]; return { k: `c${n}${o}`, p: [f.a, x ? [x[0], x[1]] : null], c: f.c, s: x && f.d[o] || f.s, fijo: true }; }
  if (i === 3) return { k: "d", ...CIR_TROFEO };
  return { k: "e", ...CIR_CASOS[3], s: CIR_CASOS[3].s.map((s, j) => [...s.slice(0, 3), ...CIR_CASOS[3].sol[j]]), fijo: true };
}
function cirPos(E, m) {
  if (E.pk !== m.k || !E.pos) { E.pk = m.k; E.pos = (cirHecho(E) || (E.paso === 3 && E.op === 2)) && m.sol ? m.sol.map(p => p.slice()) : m.s.map(s => [s[3], s[4]]); }
  return E.pos;
}
const cirDist = (P, a, b) => Math.hypot(P[a][0] - P[b][0], P[a][1] - P[b][1]);
function cirCumple(m, P, r) {
  if (!r) return true; const [t, a, b] = r, d = cirDist(P, a, b), ra = m.s[a][2], rb = m.s[b][2], den = d + ra <= rb + .5, fue = d >= ra + rb - .5;
  return t === "in" ? den : t === "out" ? fue : !den && !fue;
}
const cirEstado = (m, P) => { const p = m.p.map(x => x ? cirCumple(m, P, x[1]) : null), si = p.every(x => x === true); return { p, si, c: m.c && si ? cirCumple(m, P, m.c[1]) : null }; };

/* ---- mesa ---- */
const CIR_W = 700, CIR_H = 320, CIR_COL = { s: "#ff8a7c", m: "#ffd23f", p: "#5ee0d6" };
const cirDib = () => `<div class="cp-esc cr"><ol class="cr-fr"></ol><svg class="cr-svg" viewBox="0 0 ${CIR_W} ${CIR_H}" role="group" aria-label="Mesa con círculos que se pueden mover"><defs><pattern id="crG" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#5b78c8" stroke-opacity=".22"/></pattern><radialGradient id="crF"><stop offset="0" stop-color="#1c2f68"/><stop offset="1" stop-color="#0a1130"/></radialGradient></defs><rect width="700" height="320" fill="url(#crF)"/><rect width="700" height="320" fill="url(#crG)"/><g class="cr-pz"></g><g class="cr-tx" aria-hidden="true"></g></svg></div>`;
const cirLimita = (m, P, j) => { const r = Math.max(m.s[j][2], 14); P[j][0] = Math.max(r, Math.min(CIR_W - r, P[j][0])); P[j][1] = Math.max(r, Math.min(CIR_H - r, P[j][1])); };
/* al soltar, un borde que casi calza termina de calzar */
function cirAjusta(m, P, j) {
  for (let v = 0; v < 4; v++) m.s.forEach((o, k) => {
    if (k === j) return; const rj = m.s[j][2], rk = o[2], d = cirDist(P, j, k) || .01, ch = Math.min(rj, rk), gr = Math.max(rj, rk); let q = 0; /* q > 0 acerca, q < 0 aleja */
    if (!ch) { const e = d - gr; if (Math.abs(e) < 13) q = e > 0 ? e - 14 : e + 14; }
    else { const e = d + ch - gr, f = rj + rk - d; if (e > 0 && e < 15) q = e + 2; else if (f > 0 && f < 15) q = -f - 2; }
    if (q) { P[j][0] += (P[k][0] - P[j][0]) / d * q; P[j][1] += (P[k][1] - P[j][1]) / d * q; cirLimita(m, P, j); }
  });
}
function cirLugar(raiz, E) { /* mueve lo que ya está dibujado y actualiza las luces */
  const m = cirMesa(E), P = cirPos(E, m), e = cirEstado(m, P), ca = raiz.querySelector(".cr");
  raiz.querySelectorAll(".cr [data-j]").forEach(g => { const j = +g.dataset.j; g.style.transform = `translate(${P[j][0].toFixed(1)}px,${P[j][1].toFixed(1)}px)`; });
  const luz = (li, s, t) => { li.dataset.e = s; li.querySelector("em").textContent = t; };
  ca.querySelectorAll(".cr-fr li").forEach((li, k) => { const s = k < m.p.length ? e.p[k] : e.c; k < m.p.length ? luz(li, s === null ? "" : s ? "si" : "no", s === null ? "Falta" : s ? "✓ Se cumple" : "Todavía no") : luz(li, s === null ? "" : s ? "si" : "mal", s === null ? "—" : s ? "✓ Se cumple" : "✗ Falla"); });
  ca.dataset.r = e.si && e.c === false ? "falla" : e.si ? "bien" : "";
}
function cirPinta(raiz, E) {
  const m = cirMesa(E), ca = raiz.querySelector(".cr"), P = cirPos(E, m);
  if (ca.dataset.k !== m.k) {
    ca.dataset.k = m.k; ca.classList.toggle("fijo", !!m.fijo);
    ca.querySelector(".cr-fr").innerHTML = m.p.map((x, k) => `<li><b>${m.c ? k + 1 : "•"}</b><span>${x ? esc(x[0]) : "¿…?"}</span><em></em></li>`).join("") + (m.c ? `<li class="con"><b>→</b><span>Por lo tanto, ${esc(m.c[0].replace(/^(Tod|Ning|Est|El )/, x => x.toLowerCase()))}</span><em></em></li>` : "");
    const ord = m.s.map((_, j) => j).sort((a, b) => m.s[b][2] - m.s[a][2]);
    ca.querySelector(".cr-pz").innerHTML = ord.map(j => { const [n, c, r] = m.s[j]; return `<g data-j="${j}" class="pz" style="--c:${CIR_COL[c]}" ${m.fijo ? "" : `tabindex="0" role="button" aria-label="${esc(n)}. Muévelo con las flechas."`}>${r ? `<circle r="${r}"/>` : '<circle class="agarre" r="30"/><circle class="punto" r="11"/>'}</g>`; }).join("");
    ca.querySelector(".cr-tx").innerHTML = ord.map(j => { const [n, , r] = m.s[j]; return `<g data-j="${j}"><text ${r ? `y="${r < 60 ? 6 : -r + 32}" text-anchor="middle" style="font-size:${Math.min(20, (r < 60 ? 2.9 : 2.35) * r / n.length * 1.05).toFixed(1)}px"` : 'x="18" y="6" style="font-size:18px"'}>${esc(n)}</text></g>`; }).join("");
    if (!m.fijo) ca.querySelectorAll(".pz").forEach(g => cirMano(raiz, E, g));
  }
  cirLugar(raiz, E);
}
/* mano: arrastrar con mouse o dedo, o flechas del teclado. Un círculo lleva consigo lo que tiene adentro */
function cirMano(raiz, E, g) {
  const j = +g.dataset.j, svg = raiz.querySelector(".cr-svg"); let a = null;
  const pt = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
  const carga = (m, P) => m.s.map((_, k) => k).filter(k => k !== j && m.s[k][2] < m.s[j][2] && cirCumple(m, P, ["in", k, j]));
  const lleva = (m, P, x, y, c) => { const o = P[j].slice(); P[j][0] = x; P[j][1] = y; cirLimita(m, P, j); c.forEach(k => { P[k][0] += P[j][0] - o[0]; P[k][1] += P[j][1] - o[1]; }); };
  const suelta = (m, P, c) => { const o = P[j].slice(); cirAjusta(m, P, j); c.forEach(k => { P[k][0] += P[j][0] - o[0]; P[k][1] += P[j][1] - o[1]; }); cirSuelta(E, m, P); raiz._cambia(); };
  g.onpointerdown = e => { if (e.button) return; const m = cirMesa(E), P = cirPos(E, m), [x, y] = pt(e); a = { id: e.pointerId, m, P, dx: P[j][0] - x, dy: P[j][1] - y, c: carga(m, P), mv: false }; g.setPointerCapture(e.pointerId); raiz.querySelector(".cr").classList.add("mano"); };
  g.onpointermove = e => { if (!a || e.pointerId !== a.id) return; const [x, y] = pt(e); a.mv = true; lleva(a.m, a.P, x + a.dx, y + a.dy, a.c); cirLugar(raiz, E); };
  g.onpointerup = g.onpointercancel = e => { if (!a || e.pointerId !== a.id) return; const b = a; a = null; raiz.querySelector(".cr").classList.remove("mano"); if (b.mv) suelta(b.m, b.P, b.c); };
  g.onkeydown = e => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation();
    const m = cirMesa(E), P = cirPos(E, m), c = carga(m, P); lleva(m, P, P[j][0] + d[0] * 20, P[j][1] + d[1] * 20, c); cirSuelta(E, m, P); raiz._cambia();
  };
}
/* qué se dice al soltar una pieza */
function cirSuelta(E, m, P) {
  const i = E.paso, e = cirEstado(m, P), di = (ok, t) => { E.aviso = { i, ok, t }; };
  if (i === 0) { if (cirHecho(E)) return; if (e.si) { E.h[0] = E.n[0] + 1; di(true, `<b>Así se dibuja.</b> ${esc(m.ok)}`); suena("ok"); } else di(false, esc(m.pi)); }
  if (i === 1) {
    if (cirHecho(E)) return; if (e.si) E.vio = true;
    if (!e.si) E.aviso = E.vio ? { i, ok: false, t: "Se rompió una premisa. Ese dibujo no sirve como prueba." } : null;
    else if (e.c) di(true, "<b>Las dos premisas se cumplen.</b> ¿Puedes hacer que la conclusión falle?"); else di(true, "<b>Mira:</b> las premisas se cumplen y la conclusión falla. ¿Qué demuestra este dibujo?");
  }
}

/* ---- panel de cada paso ---- */
function cirPanel(raiz, E, clase, cambia) {
  raiz._cambia = cambia;
  const i = E.paso, p = CIR_PASOS[i], el = raiz.querySelector(".cp-panel"), ver = cirListo(E, i), hecho = cirHecho(E), av = E.aviso && E.aviso.i === i ? E.aviso : null, nota = (ok, t) => { E.aviso = { i, ok, t }; suena(ok ? "ok" : "no"); };
  const L = CIR_LISTAS[i], n = E.n[i], nom = ["Frase", "Silogismo", "Silogismo"][i], sel = cirElegida(E), carta = (k, t, c) => `<button class="cp-c${c}" data-o="${k}">${esc(t)}</button>`;
  let h = `<h3 class="cp-q">${esc(p.q)}</h3>${L ? `<span class="dt-n">${nom} ${n + 1} de ${L.length}</span>` : ""}<p class="cp-intro">${esc(p.intro)}</p>`;
  h += clase ? (ver || hecho ? "" : `<p class="cp-bit">✍️ Primero conversen y escriban en la bitácora.</p>`) : `<p class="cp-haz">${esc(p.haz)}</p>`;
  if (i === 1) { const v = CIR_CASOS[n].v; h += `<div class="cr-vi">${[[1, "Válido", "La conclusión no puede fallar"], [0, "Inválido", "La conclusión puede fallar"]].map(([k, t, s]) => `<button class="cp-c${hecho && v === k ? " bien" : ""}" data-v="${k}" ${hecho || !E.vio ? "disabled" : ""}><b>${t}</b><small>${s}</small></button>`).join("")}</div>${!E.vio && !hecho ? '<p class="dt-o">Primero logra que se cumplan las dos premisas.</p>' : ""}`; }
  if (i === 2) h += `<div class="cp-cartas uno">${CIR_FALTA[n].ops.map((o, k) => carta(k, o[0], sel === k ? (o[2] ? " bien" : " mal") : "")).join("")}</div>`;
  if (i === 3) h += `<div class="cp-cartas uno">${p.ops.map((o, k) => carta(k, o[0], E.op === k ? (o[1] ? " bien" : " mal") : "")).join("")}</div>`;
  if (L && hecho && n + 1 < L.length) h += `<p><button class="btn sm" data-sig>${i ? "Siguiente silogismo" : "Siguiente frase"} →</button></p>`;
  if (i === 4 && !clase) h += `<textarea class="field" id="cpt" maxlength="700" aria-label="${esc(p.q)}" placeholder="Sirve para… Por ejemplo,…">${esc(E.txt)}</textarea>`;
  const dice = `<div class="cp-av" role="status" aria-live="polite">${av ? `<div class="cp-fb ${av.ok ? "ok" : "no"}">${av.t}</div>` : ""}</div>`, fin = ver ? `<div class="cp-fin">💡 ${p.fin}</div>` : "", der = !clase || ver;
  if (der) h += dice; if (clase) raiz.querySelector(".cp-bajo").innerHTML = (der ? "" : dice) + fin; else h += fin;
  if (!clase) h += `<p class="cp-nav">${i ? '<button class="btn sm alt" data-mv="-1">← Volver</button>' : ""} ${i < 4 ? (ver ? '<button class="btn sm" data-mv="1">Siguiente paso →</button>' : "") : ver ? '<button class="btn sm" data-cop>Copiar mi respuesta</button> <button class="btn sm alt" data-cero>Empezar de nuevo</button>' : `<button class="btn sm" data-rev ${E.txt.trim().length < 15 ? "disabled" : ""}>Comparar mi respuesta</button>`}</p>`;
  el.innerHTML = h;
  const uno = (s, f) => { const b = el.querySelector(s); if (b) b.onclick = f; };
  uno("[data-sig]", () => { cirSigue(E); cambia(i === 2 ? "[data-o]" : ".pz"); });
  el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => {
    const k = +b.dataset.v, c = CIR_CASOS[n], e = cirEstado(cirMesa(E), E.pos), contra = e.si && e.c === false;
    if (k === c.v && (k || contra)) { E.h[1] = Math.max(E.h[1], n + 1); nota(true, `<b>${k ? "Es válido." : "Es inválido."}</b> ${esc(c.ok)}`); return cambia("[data-sig]"); }
    nota(false, k ? "<b>¿Seguro?</b> Mueve las piezas sin romper las premisas. ¿No hay ningún dibujo donde falle la conclusión?" : c.v ? "<b>Muéstralo en la mesa.</b> Busca un dibujo donde las premisas se cumplan y la conclusión falle. ¿Se puede?" : "<b>Buena sospecha.</b> Ahora muéstralo en la mesa: las dos premisas se cumplen y la conclusión falla.");
    cambia(`[data-v="${k}"]`);
  });
  el.querySelectorAll("[data-o]").forEach(b => b.onclick = () => {
    const k = +b.dataset.o;
    if (i === 2) { if (hecho) return; E.r = k; const o = CIR_FALTA[n].ops[k]; if (o[2]) E.h[2] = Math.max(E.h[2], n + 1); nota(!!o[2], esc(o[3])); }
    if (i === 3) { if (ver) return; E.op = k; nota(!!p.ops[k][1], esc(p.ops[k][2])); }
    cambia(`[data-o="${k}"]`);
  });
  el.querySelectorAll("[data-mv]").forEach(b => b.onclick = () => { E.r = null; actMueve(ACT.circulos, E, +b.dataset.mv); cambia("", true); });
  uno("[data-rev]", () => { E.rev = true; cambia("[data-cop]"); }); actTexto(ACT.circulos, E, el, cambia, p.q);
}
function cirSigue(E) { E.n[E.paso]++; E.r = null; E.vio = false; E.aviso = null; }
/* en clase, "Revelar" mueve las piezas al dibujo que resuelve el caso; el toque siguiente pasa al que viene */
function cirRevela(E) {
  const i = E.paso, n = E.n[i];
  if (i < 3 && cirHecho(E)) return cirSigue(E);
  if (i < 3) E.h[i] = Math.max(E.h[i], n + 1);
  if (i < 2) E.pos = CIR_LISTAS[i][n].sol.map(p => p.slice());
  if (i === 0) E.aviso = { i, ok: true, t: `<b>Así se dibuja.</b> ${esc(CIR_FRASES[n].ok)}` };
  if (i === 1) { const c = CIR_CASOS[n]; E.aviso = { i, ok: true, t: `<b>${c.v ? "Es válido." : "Es inválido."}</b> ${esc(c.ok)}` }; }
  if (i === 2) { const o = CIR_FALTA[n].ops; E.r = o.findIndex(x => x[2]); E.aviso = { i, ok: true, t: esc(o[E.r][3]) }; }
  if (i === 3) { E.op = 2; E.pos = CIR_TROFEO.sol.map(p => p.slice()); E.aviso = { i, ok: true, t: esc(CIR_PASOS[3].ops[2][2]) }; }
  if (i === 4) E.rev = true;
}
const cirPuede = E => { const i = E.paso; if (i > 2) return !cirListo(E, i); if (!cirHecho(E)) return true; return E.n[i] + 1 < CIR_LISTAS[i].length ? (i ? "Siguiente silogismo" : "Siguiente frase") : false; };
ACT.circulos = { t: "El juego de los círculos", ic: "⭕", sk: "dv7_cir", pasos: CIR_PASOS, nuevo: cirNuevo, listo: cirListo, dib: cirDib, pinta: cirPinta, panel: cirPanel, revela: cirRevela, puede: cirPuede };
