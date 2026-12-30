/* ============================================================
   EL TRUCO ESCONDIDO · falacias
   Idea central: una falacia es una razón que parece buena, pero no sostiene la conclusión.
   El puente une la razón con la conclusión: si es un truco, se rompe.
   Sin puntaje. Alumno y Modo Clase: ver clase.js. Los textos se corrigen aquí arriba.
   ============================================================ */
const TRU_NOM = { persona: ["Ataque personal", "Critica a la persona y no a su idea. También se llama ad hominem."], paja: ["Hombre de paja", "Cambia o exagera lo que el otro dijo para atacarlo más fácil."], general: ["Generalización apresurada", "Saca una regla para todos a partir de muy pocos casos."], dilema: ["Falso dilema", "Hace creer que hay solo dos opciones cuando hay más."], mayoria: ["Apelación a la mayoría", "Dice que algo es verdad porque muchos lo creen."] };
/* personajes ficticios: nombre y avatar (orden de números en avatar.js) */
const TRU_GENTE = [["Antonia", [1, 1, 1, 0, 0, 0, 3, 1, 0, 0, 0, 0, 0, 0, 0]], ["Bruno", [3, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0]], ["Clara", [0, 2, 3, 0, 0, 0, 4, 1, 0, 0, 0, 0, 0, 0, 0]], ["Damián", [2, 2, 2, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0]]];
/* q quién habla · t lo que dice · k truco ("" si es buena razón) · r razón · c conclusión · p pista · e explicación */
const TRU_CONV = [
  { tema: "¿Guardamos los celulares en el recreo?", m: [
    { q: 0, t: "Propongo guardar los celulares en el recreo. El lunes conté a veinte compañeros mirando la pantalla, sin conversar.", k: "", r: "Veinte compañeros miraban la pantalla, sin conversar.", c: "Conviene guardar los celulares en el recreo.", p: "¿Lo que cuenta tiene que ver con su propuesta? ¿Se puede comprobar?", e: "Da un dato que se puede comprobar y que tiene que ver con su propuesta. Otros pueden no estar de acuerdo, pero hay algo que discutir." },
    { q: 1, t: "No le hagan caso a Antonia: ella llega atrasada casi todos los días.", k: "persona", r: "Antonia llega atrasada.", c: "Su propuesta es mala.", p: "¿Está hablando de la propuesta o de Antonia?", e: "Habla de Antonia y no de su propuesta. Aunque llegue atrasada, su idea puede ser buena." },
    { q: 2, t: "Yo uso el celular para avisar a mi casa si me siento mal. Habría que pensar en otra forma de avisar.", k: "", r: "El celular sirve para avisar si uno se siente mal.", c: "Hay que pensar en otra forma de avisar.", p: "¿Lo que dice es un problema real de la propuesta?", e: "Muestra un problema real de la propuesta. Eso ayuda a mejorarla." },
    { q: 3, t: "O sea, Antonia quiere que vivamos sin tecnología, como hace cien años.", k: "paja", r: "Antonia quiere que vivamos sin tecnología.", c: "Su propuesta es absurda.", p: "Vuelve a leer lo que dijo Antonia. ¿Dijo eso?", e: "Antonia habló solo del recreo. Damián cambió su idea por otra más fácil de atacar." },
    { q: 0, t: "No dije eso. Propuse guardarlos en el recreo, no en todas partes.", k: "", r: "Hablé solo del recreo.", c: "No propongo vivir sin tecnología.", p: "¿Está aclarando algo que se puede revisar en la conversación?", e: "Aclara lo que dijo, y cualquiera puede revisarlo más arriba en la conversación." },
    { q: 1, t: "Mi primo guardó el celular una semana y se aburrió. A todos nos va a pasar lo mismo.", k: "general", r: "Mi primo se aburrió.", c: "Todos se van a aburrir.", p: "¿Cuántos casos conoce? ¿De cuántos habla después?", e: "Pasó de un solo caso a “todos”. Lo que le ocurrió a su primo no alcanza para saber qué les pasará a los demás." }] },
  { tema: "¿Paseo al cerro o al museo?", m: [
    { q: 2, t: "O vamos al cerro, o este año no tendremos un buen paseo.", k: "dilema", r: "Solo hay dos opciones: el cerro o un mal paseo.", c: "Hay que ir al cerro.", p: "¿De verdad hay solo dos posibilidades?", e: "Hay más opciones: el museo, otro lugar u otra fecha. Clara las escondió." },
    { q: 3, t: "El pronóstico anuncia lluvia para ese día. En el museo estaríamos bajo techo.", k: "", r: "Se anuncia lluvia y el museo tiene techo.", c: "Ese día conviene más el museo.", p: "¿La lluvia tiene que ver con elegir entre el cerro y el museo?", e: "El pronóstico puede fallar, pero es una razón que tiene que ver con la decisión." },
    { q: 0, t: "Todo el curso dice que no va a llover. Entonces no va a llover.", k: "mayoria", r: "Todo el curso lo dice.", c: "No va a llover.", p: "¿La lluvia depende de cuántos lo digan?", e: "Que muchos lo digan no cambia el clima. Hay que mirar el pronóstico, no contar cuántos lo creen." },
    { q: 1, t: "Acordamos decidir por votación. El museo ganó 18 a 12: vamos al museo.", k: "", r: "Acordamos votar y el museo ganó.", c: "Vamos al museo.", p: "¿Dice que algo es verdad porque muchos lo creen, o que se eligió como habían acordado?", e: "Parece apelar a la mayoría, pero no lo hace. Votar sirve para <b>decidir</b> qué hacer; no sirve para saber si algo es <b>verdad</b>." },
    { q: 3, t: "El único bus sale a las 8. O llegamos antes, o lo perdemos.", k: "", r: "Hay un solo bus y sale a las 8.", c: "O llegamos antes, o lo perdemos.", p: "¿Hay otra posibilidad que esté escondiendo?", e: "Parece un falso dilema, pero aquí de verdad hay solo dos posibilidades, porque ese bus es el único." },
    { q: 2, t: "Mejor que Damián no guarde las entradas: las últimas dos veces las perdió.", k: "", r: "Damián perdió las entradas dos veces.", c: "Es mejor que las guarde otra persona.", p: "Habla de Damián, pero ¿tiene que ver con lo que se está decidiendo?", e: "Habla de una persona, pero no es un ataque personal: lo que cuenta tiene que ver justo con guardar las entradas." }] }
];
const TRU_NOMBRA = [1, 3, 5]; /* trucos de la primera conversación que se nombran y se reparan */
/* [qué quiere decir, [[frase, ¿buena razón?, razón, explicación], ...]] */
const TRU_REPARA = [
  ["Bruno no está de acuerdo con Antonia. ¿Cómo podría decirlo bien?", [
    ["No le hagan caso: además es mandona.", 0, "Antonia es mandona.", "Sigue hablando de Antonia y no de su propuesta."],
    ["No estoy de acuerdo, y todos piensan como yo.", 0, "Todos piensan como yo.", "Cambió un truco por otro: ahora apela a la mayoría."],
    ["No estoy de acuerdo: en el recreo algunos estudiamos con el celular.", 1, "Algunos estudian con el celular en el recreo.", "Ahora habla de la propuesta y da una razón que se puede comprobar."]], "La propuesta tiene un problema."],
  ["Damián encuentra exagerada la propuesta. ¿Cómo podría decirlo bien?", [
    ["Antonia propone guardarlos en todos los recreos. Yo probaría primero un día a la semana, para ver si funciona.", 1, "Conviene probar primero si funciona.", "Repite lo que Antonia dijo de verdad y responde a eso."],
    ["Lo que pasa es que Antonia odia la tecnología.", 0, "Antonia odia la tecnología.", "Antonia nunca dijo eso. Damián sigue cambiando su idea."],
    ["O dejamos los celulares, o el recreo será aburrido.", 0, "Sin celulares, solo queda aburrirse.", "Es un falso dilema: en el recreo hay muchas otras cosas que hacer."]], "Mejor empezar con un día a la semana."],
  ["Bruno cree que el recreo sería aburrido. ¿Cómo podría decirlo bien?", [
    ["Mi primo y mi vecina se aburrieron, así que todos se van a aburrir.", 0, "Dos personas se aburrieron.", "Pasó de un caso a dos, pero siguen siendo muy pocos para hablar de “todos”."],
    ["Mi primo se aburrió. A otros les podría pasar: probemos una semana y preguntémosle a todo el curso.", 1, "A uno le pasó; falta saber de los demás.", "No dice más de lo que sabe, y propone una manera de averiguarlo."],
    ["Estoy segurísimo: todos se van a aburrir.", 0, "Bruno está muy seguro.", "Estar seguro no es una razón. Todavía falta mostrar por qué."]], "Hay que averiguar si nos aburriríamos."]
];
const TRU_PASOS = [
  { t: "Escuchar", ic: "👂", q: "¿Dónde están los tres trucos?", intro: "El curso discute si guardar los celulares en el recreo. Algunos dan buenas razones. Otros usan trucos que parecen razones.",
    haz: "Toca una frase y decide si es una buena razón o un truco.",
    fin: "Un truco puede sonar convincente, pero <b>la razón no sostiene la conclusión</b>: por eso el puente se rompe. A estos trucos los llamamos <b>falacias</b>." },
  { t: "Nombrar", ic: "🏷️", q: "¿Qué truco usó?", intro: "Si sabes cómo se llama un truco, es más fácil reconocerlo la próxima vez.",
    haz: "Lee la frase y elige su nombre.",
    fin: "Fíjate en qué hace cada uno: el <b>ataque personal</b> cambia la idea por la persona, el <b>hombre de paja</b> cambia lo que el otro dijo y la <b>generalización apresurada</b> convierte pocos casos en “todos”." },
  { t: "Dudar", ic: "🕵️", q: "¿Cuáles son trucos y cuáles solo lo parecen?", intro: "Ahora discuten el paseo de curso. Cuidado: algunas frases parecen trucos, pero son buenas razones.",
    haz: "Revisa las seis frases. No te apures: mira si la razón sostiene la conclusión.",
    fin: "No basta con ver la palabra “todos”, un “o… o…” o el nombre de alguien. Hay que preguntarse siempre: <b>¿esta razón sostiene lo que se concluye?</b>" },
  { t: "Reparar", ic: "🔧", q: "¿Cómo se dice con una buena razón?", intro: "Quien usa un truco a veces tiene algo importante que decir, pero lo dice mal.",
    haz: "Elige la frase que cambia el truco por una buena razón.",
    fin: "Para reparar un truco hay que <b>volver al tema</b>, responder a <b>lo que el otro dijo de verdad</b> y no afirmar <b>más de lo que sabemos</b>." },
  { t: "La idea", ic: "⚖️", q: "Bruno usó un truco contra la propuesta. ¿Qué sabemos ahora?", intro: "Descubriste el truco de Bruno. Pero todavía no se decide si conviene guardar los celulares.",
    haz: "Elige una respuesta.",
    ops: [["Que la propuesta de Antonia es buena.", 0, "Que la razón de Bruno falle no demuestra que la propuesta sea buena. Eso se decide mirando las razones de la propuesta."],
      ["Que Bruno está equivocado: la propuesta no tiene problemas.", 0, "Podría haber problemas que Bruno no mencionó. Clara encontró uno: cómo avisar a la casa."],
      ["Que Bruno todavía no da una buena razón.", 1, "Sabemos que esa razón no sirve. Para saber si la propuesta conviene, hay que seguir buscando razones."]],
    fin: "Descubrir una falacia muestra que <b>esa razón</b> no sirve. No demuestra que <b>la idea</b> sea falsa. Un buen detective no se queda en “¡te pillé!”: pide una razón mejor." },
  { t: "Cierre", ic: "💎", q: "¿Por qué un truco puede convencernos, si no prueba nada?", intro: "Piensa en las dos conversaciones y en alguna vez que te haya convencido un truco, o que tú lo hayas usado.",
    haz: "Responde con tus palabras y da un ejemplo, sin nombrar a nadie. Después compara tu respuesta.",
    fin: "Los trucos convencen porque nos dan risa, rabia, apuro o miedo a quedarnos solos, y entonces dejamos de pensar en la razón. El que busca la verdad se detiene y pregunta: <b>¿esto sostiene lo que concluye?</b> Y se lo pregunta primero a sí mismo." }
];

/* sel frase elegida · j frases ya resueltas de cada conversación · nb/ns/hn nombrar · rp/rs/hr reparar */
const truNuevo = q => ({ q, paso: 0, sel: null, j: [[], []], nb: 0, ns: null, hn: 0, rp: 0, rs: null, hr: 0, op: null, rev: false, txt: "" });
const truConv = E => E.paso === 2 ? 1 : 0;
const truTrucos = n => TRU_CONV[n].m.map((x, i) => x.k ? i : -1).filter(i => i >= 0);
const truBien = E => E.paso === 1 ? E.ns === TRU_CONV[0].m[TRU_NOMBRA[E.nb]].k : E.rs !== null && !!TRU_REPARA[E.rp][1][E.rs][1];
const truListo = (E, i) => [truTrucos(0).every(k => E.j[0].includes(k)), E.hn >= TRU_NOMBRA.length, E.j[1].length >= TRU_CONV[1].m.length, E.hr >= TRU_REPARA.length, E.op === 2, E.rev][i];

/* ---- la escena: los que conversan y el puente entre razón y conclusión ---- */
function truDib() {
  const tablas = (a, b, y) => Array.from({ length: b - a }, (_, i) => { const x = 318 + (a + i) * 28; return `<rect x="${x}" y="${(y + 26 * Math.sin((x - 304) / 392 * Math.PI)).toFixed(1)}" width="22" height="11" rx="2" fill="url(#trM)" stroke="#3a2408"/>`; }).join("");
  const mitad = (a, b, c) => `<g class="tr-mitad ${c}">${c === "iz" ? '<path d="M300 92Q400 124 500 124M300 60Q400 98 500 100" class="tr-cu"/>' : '<path d="M700 92Q600 124 500 124M700 60Q600 98 500 100" class="tr-cu"/>'}${Array.from({ length: b - a }, (_, i) => { const x = 329 + (a + i) * 28, s = Math.sin((x - 304) / 392 * Math.PI); return `<path d="M${x} ${(62 + 37 * s).toFixed(1)}V${(96 + 26 * s).toFixed(1)}" stroke="#a98544" stroke-width="2"/>`; }).join("")}${tablas(a, b, 94)}</g>`;
  const antorcha = x => `<g transform="translate(${x},0)"><circle cy="34" r="46" fill="url(#trL)"/><path d="M-5 46H5L3 94H-3Z" fill="#6b3f12"/><path class="tr-fuego" d="M0 6C12 22 13 30 9 40 6 48-6 48-9 40-13 30-6 24 0 6Z" fill="#ffb347"/><path d="M0 24C6 32 6 38 3 43 1 46-4 45-5 41-6 35-2 32 0 24Z" fill="#fff1b8"/></g>`;
  return `<div class="cp-esc tr-esc"><div class="tr-sala">${TRU_GENTE.map(([n, a], i) => `<figure data-g="${i}">${avatarSVG(a, 120, "56 26 92 104")}<figcaption>${n}</figcaption></figure>`).join("")}</div>
  <p class="tr-dice" aria-live="polite"></p>
  <div class="tr-pl"><p class="tr-r"><small>Razón</small><span></span></p><p class="tr-c"><small>Conclusión</small><span></span></p></div>
  <svg class="tr-svg" viewBox="0 0 1000 250" role="img" aria-label="Puente colgante entre la razón y la conclusión"><defs>
    <linearGradient id="trF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2358"/><stop offset="1" stop-color="#05071a"/></linearGradient>
    <linearGradient id="trR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a628c"/><stop offset=".25" stop-color="#343b66"/><stop offset="1" stop-color="#0c1030"/></linearGradient>
    <linearGradient id="trM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a552"/><stop offset="1" stop-color="#7a4d17"/></linearGradient>
    <linearGradient id="trO" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".5" stop-color="#e0aa3a"/><stop offset="1" stop-color="#7a4d0c"/></linearGradient>
    <radialGradient id="trL"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient></defs>
    <path d="M0 0H1000V250H0Z" fill="url(#trF)"/><path d="M330 250L380 170 430 214 500 150 566 210 620 176 676 250Z" fill="#121845" opacity=".8"/>
    <path d="M0 92H296L306 108 288 142 300 178 276 214 284 250H0Z" fill="url(#trR)"/><path d="M1000 92H704L694 108 712 142 700 178 724 214 716 250H1000Z" fill="url(#trR)"/>
    <path d="M0 93H296M1000 93H704" stroke="#9aa6d6" stroke-width="3"/><path d="M60 122L110 156 96 200M190 110L226 150 204 190M930 124L884 160 900 206M800 112L770 150 792 196" fill="none" stroke="#0c1030" stroke-width="4" opacity=".55"/>
    ${mitad(0, 7, "iz")}${mitad(7, 13, "de")}
    <path d="M294 96V50M706 96V50" stroke="#6b3f12" stroke-width="13" stroke-linecap="round"/>${antorcha(240)}${antorcha(760)}
    <path class="tr-luz" d="M300 90Q500 150 700 90" fill="none" stroke="#ffe08a" stroke-width="7" stroke-linecap="round" pathLength="100"/>
    <g class="tr-mas"><g transform="translate(500,150)"><path d="M-48-42C-20-32 20-32 48-42 54 6 34 44 0 54-34 44-54 6-48-42Z" fill="url(#trO)" stroke="#4a2c06" stroke-width="3"/><path d="M-34-12C-26-22-14-20-9-9-18-4-28-4-34-12ZM34-12C26-22 14-20 9-9 18-4 28-4 34-12Z" fill="#1b1033"/><path d="M-24 16C-10 26 12 26 26 12 20 38-14 40-24 16Z" fill="#1b1033"/><path d="M-36-24Q-22-32-10-22M36-28Q22-36 10-24" fill="none" stroke="#4a2c06" stroke-width="4" stroke-linecap="round"/></g></g>
    <g class="tr-duda"><circle cx="500" cy="70" r="33" fill="#0c1030" stroke="#f0c35a" stroke-width="3"/><text x="500" y="85" text-anchor="middle">?</text></g></svg></div>`;
}
function truVista(E) { /* { q quién, t frase, r razón, c conclusión, s: "" | firme | roto } */
  const p = E.paso, de = (x, ver) => ({ q: x.q, t: x.t, r: ver ? x.r : "", c: ver ? x.c : "", s: ver ? (x.k ? "roto" : "firme") : "" }), C = TRU_CONV[0].m;
  if (p === 0 || p === 2) { const n = truConv(E); return E.sel === null ? { q: null, t: "", tema: TRU_CONV[n].tema, r: "", c: "", s: "" } : de(TRU_CONV[n].m[E.sel], E.j[n].includes(E.sel)); }
  if (p === 1) return de(C[TRU_NOMBRA[E.nb]], true);
  if (p === 3) { const x = TRU_REPARA[E.rp], o = E.rs === null ? null : x[1][E.rs], m = C[TRU_NOMBRA[E.rp]]; return o ? { q: m.q, t: o[0], r: o[2], c: o[1] ? x[2] : m.c, s: o[1] ? "firme" : "roto" } : de(m, true); }
  if (p === 4) return de(C[1], true);
  return { q: null, t: "", tema: "¿Esta razón sostiene lo que se concluye?", r: "Suena bien, da risa o todos lo dicen.", c: "Entonces es verdad.", s: "roto" };
}
function truPinta(raiz, E) {
  const m = raiz.querySelector(".tr-esc"), v = truVista(E); if (m.dataset.s !== v.s) m.dataset.s = v.s;
  m.querySelectorAll("[data-g]").forEach(f => { f.className = v.q === null ? "" : +f.dataset.g === v.q ? "on" : "off"; });
  m.querySelector(".tr-dice").innerHTML = v.t ? `<b>${TRU_GENTE[v.q][0]}:</b> “${esc(v.t)}”` : `<b>${esc(v.tema)}</b>`;
  [["r", v.r], ["c", v.c]].forEach(([k, t]) => { const x = m.querySelector(`.tr-${k}`); x.classList.toggle("vacia", !t); x.querySelector("span").textContent = t || "¿Cuál es?"; });
}

/* ---- panel de cada paso ---- */
const truDice = x => `<b>${x.k ? "Es un truco" : "Es una buena razón"}.</b> ${x.e}`;
function truPanel(raiz, E, clase, cambia) {
  const i = E.paso, p = TRU_PASOS[i], el = raiz.querySelector(".cp-panel"), ver = truListo(E, i), av = E.aviso && E.aviso.i === i ? E.aviso : null, nota = (ok, t) => { E.aviso = { i, ok, t }; suena(ok ? "ok" : "no"); };
  const carta = (k, t, c, x = "") => `<button class="cp-c${c}" data-o="${k}">${esc(t)}${x}</button>`, n = truConv(E), conv = i === 0 || i === 2, M = TRU_CONV[n].m, J = E.j[n], ha = J.filter(k => M[k].k).length;
  const dice = `<div class="cp-av" role="status" aria-live="polite">${av ? `<div class="cp-fb ${av.ok ? "ok" : "no"}">${av.t}</div>` : ""}</div>`, fin = ver ? `<div class="cp-fin">💡 ${p.fin}</div>` : "";
  let h = `<h3 class="cp-q">${esc(p.q)}</h3>`;
  if (conv) h += `<span class="dt-n">${i ? `Frases revisadas: ${J.length} de ${M.length}` : `Trucos encontrados: ${ha} de ${truTrucos(0).length}`}</span>`;
  if (i === 1) h += `<span class="dt-n">Truco ${E.nb + 1} de ${TRU_NOMBRA.length}</span>`; if (i === 3) h += `<span class="dt-n">Frase ${E.rp + 1} de ${TRU_REPARA.length}</span>`;
  if (!clase || !conv || !J.length) h += `<p class="cp-intro">${esc(p.intro)}</p>`;
  h += clase ? (ver || (conv && J.length) ? "" : `<p class="cp-bit">✍️ Primero conversen y escriban en la bitácora.</p>`) : `<p class="cp-haz">${esc(p.haz)}</p>`;
  if (conv) {
    const ju = '<div class="tr-ju"><button class="btn sm teal" data-j="0">✓ Es una buena razón</button><button class="btn sm" data-j="1">🎭 Es un truco</button></div>';
    h += `<div class="tr-chat">${M.map((x, k) => { const y = J.includes(k), on = E.sel === k; return `<div><button class="${on ? "on " : ""}${y ? (x.k ? "tru" : "raz") : ""}" data-o="${k}" aria-pressed="${on}"><b>${TRU_GENTE[x.q][0]}</b><span>${esc(x.t)}</span>${y ? `<em>${x.k ? "🎭 " + (i ? TRU_NOM[x.k][0] : "Truco") : "✓ Buena razón"}</em>` : ""}</button>${on ? (y ? "" : ju) + (clase ? "" : dice) : ""}</div>`; }).join("")}</div>`;
  }
  if (i === 1) h += `<div class="cp-cartas uno">${Object.entries(TRU_NOM).map(([k, x]) => carta(k, x[0], E.ns === k ? (truBien(E) ? " bien" : " mal") : "", `<small>${esc(x[1])}</small>`)).join("")}</div>${truBien(E) && E.nb + 1 < TRU_NOMBRA.length ? '<p><button class="btn sm" data-sig>Siguiente truco →</button></p>' : ""}`;
  if (i === 3) h += `<p class="dt-o"><b>${esc(TRU_REPARA[E.rp][0])}</b></p><div class="cp-cartas uno">${TRU_REPARA[E.rp][1].map((o, k) => carta(k, o[0], E.rs === k ? (o[1] ? " bien" : " mal") : "")).join("")}</div>${truBien(E) && E.rp + 1 < TRU_REPARA.length ? '<p><button class="btn sm" data-sig>Siguiente frase →</button></p>' : ""}`;
  if (i === 4) h += `<div class="cp-cartas uno">${p.ops.map((o, k) => carta(k, o[0], E.op === k ? (o[1] ? " bien" : " mal") : "")).join("")}</div>`;
  if (i === 5 && !clase) h += `<textarea class="field" id="cpt" maxlength="700" aria-label="${esc(p.q)}" placeholder="Un truco puede convencernos porque… Por ejemplo,…">${esc(E.txt)}</textarea>`;
  if (clase) raiz.querySelector(".cp-bajo").innerHTML = dice + fin; else h += (conv ? "" : dice) + fin;
  const ult = TRU_PASOS.length - 1;
  if (!clase) h += `<p class="cp-nav">${i ? '<button class="btn sm alt" data-mv="-1">← Volver</button>' : ""} ${i < ult ? (ver ? '<button class="btn sm" data-mv="1">Siguiente paso →</button>' : "") : ver ? '<button class="btn sm" data-cop>Copiar mi respuesta</button> <button class="btn sm alt" data-cero>Empezar de nuevo</button>' : `<button class="btn sm" data-rev ${E.txt.trim().length < 15 ? "disabled" : ""}>Comparar mi respuesta</button>`}</p>`;
  el.innerHTML = h;
  const uno = (s, f) => { const b = el.querySelector(s); if (b) b.onclick = f; };
  el.querySelectorAll("[data-o]").forEach(b => b.onclick = () => {
    const o = b.dataset.o, k = +o;
    if (conv) { E.sel = k; E.aviso = J.includes(k) ? { i, ok: true, t: truDice(M[k]) } : null; }
    if (i === 1) { if (truBien(E)) return; E.ns = o; const x = M[TRU_NOMBRA[E.nb]], ok = truBien(E); if (ok) E.hn = Math.max(E.hn, E.nb + 1); nota(ok, ok ? `<b>${TRU_NOM[o][0]}.</b> ${x.e}` : `<b>Ese no es.</b> ${esc(x.p)}`); }
    if (i === 3) { if (truBien(E)) return; E.rs = k; const x = TRU_REPARA[E.rp][1][k]; if (x[1]) E.hr = Math.max(E.hr, E.rp + 1); nota(!!x[1], esc(x[3])); }
    if (i === 4) { E.op = k; nota(!!p.ops[k][1], esc(p.ops[k][2])); }
    cambia(`[data-o="${o}"]`);
  });
  el.querySelectorAll("[data-j]").forEach(b => b.onclick = () => {
    const x = M[E.sel], ok = !!x.k === (b.dataset.j === "1"); if (ok) J.push(E.sel);
    nota(ok, ok ? truDice(x) : `<b>Mira de nuevo.</b> ${esc(x.p)}`); cambia(ok ? `[data-o="${E.sel}"]` : `[data-j="${b.dataset.j}"]`);
  });
  uno("[data-sig]", () => { truSigue(E); cambia("[data-o]"); });
  el.querySelectorAll("[data-mv]").forEach(b => b.onclick = () => { actMueve(ACT.truco, E, +b.dataset.mv); cambia("", true); });
  uno("[data-rev]", () => { E.rev = true; cambia("[data-cop]"); }); actTexto(ACT.truco, E, el, cambia, p.q);
}
function truSigue(E) { E.aviso = null; if (E.paso === 1) { E.nb++; E.ns = null; } else { E.rp++; E.rs = null; } }
const truFalta = E => { const n = truConv(E), t = n ? TRU_CONV[1].m.map((_, k) => k) : truTrucos(0); return E.sel !== null && t.includes(E.sel) && !E.j[n].includes(E.sel) ? E.sel : t.find(k => !E.j[n].includes(k)); };
/* en clase, "Revelar" muestra una respuesta (la frase elegida o la que sigue) y el toque siguiente avanza */
function truRevela(E) {
  const i = E.paso, n = truConv(E);
  if (i === 0 || i === 2) { const k = truFalta(E); E.sel = k; E.j[n].push(k); E.aviso = { i, ok: true, t: truDice(TRU_CONV[n].m[k]) }; }
  if (i === 1) { if (truBien(E)) return truSigue(E); const x = TRU_CONV[0].m[TRU_NOMBRA[E.nb]]; E.ns = x.k; E.hn = Math.max(E.hn, E.nb + 1); E.aviso = { i, ok: true, t: `<b>${TRU_NOM[x.k][0]}.</b> ${x.e}` }; }
  if (i === 3) { if (truBien(E)) return truSigue(E); const o = TRU_REPARA[E.rp][1]; E.rs = o.findIndex(x => x[1]); E.hr = Math.max(E.hr, E.rp + 1); E.aviso = { i, ok: true, t: esc(o[E.rs][3]) }; }
  if (i === 4) { E.op = 2; E.aviso = { i, ok: true, t: esc(TRU_PASOS[4].ops[2][2]) }; }
  if (i === 5) E.rev = true;
}
const truPuede = E => { const i = E.paso; if (i === 1) return !truBien(E) || (E.nb + 1 < TRU_NOMBRA.length && "Siguiente truco"); if (i === 3) return !truBien(E) || (E.rp + 1 < TRU_REPARA.length && "Siguiente frase"); return !truListo(E, i); };
ACT.truco = { t: "El truco escondido", ic: "🌉", sk: "dv7_tru", pasos: TRU_PASOS, nuevo: truNuevo, listo: truListo, dib: truDib, pinta: truPinta, panel: truPanel, revela: truRevela, puede: truPuede };
