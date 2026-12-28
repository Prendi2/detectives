/* ============================================================
   ESCUELA DE DETECTIVES · modo entrenamiento (sin puntaje)
   ============================================================ */
const ESC_SECC = [
  ["verdad", "🔎 Verdad, opinión y creencia"], ["principios", "🧩 Los tres principios"], ["silogismos", "⚖️ Silogismos"], ["falacias", "🎭 Falacias"], ["practica", "🏋️ Práctica libre"], ["dialogo", "💬 Mesa de diálogo"]
];

const MAPAS = {
  verdad: {
    vb: [640, 330], color: "#1f7a74",
    intro: "Toca cada concepto del mapa. Los hilos muestran cómo se relacionan: la realidad se percibe, se cree, se opina… y la verdad se comprueba.",
    nodos: [
      { id: "real", x: 240, y: 20, t: "La realidad", c: "#1f7a74", def: "Lo que existe y pasa, lo piense alguien o no.", ej: "El 7° azul ganó 3 a 2: el marcador existe aunque nadie lo mire.", co: "“Ganamos por mucho” no es la realidad: es una forma de verla. El marcador no cambia con lo que sentimos.", pr: "¿Esto pasó de verdad, o solo alguien lo vio o lo piensa así?" },
      { id: "perc", x: 20, y: 130, t: "Percepción", c: "#c58a12", def: "Lo que alguien ve o entiende de la realidad. Puede ser distinto de la realidad.", ej: "Simón vio una pelota cerca de la ventana y creyó que la había quebrado.", co: "Una percepción no es la realidad completa: Simón estaba lejos y vio solo una parte.", pr: "¿Desde dónde miró? ¿Pudo ver todo?" },
      { id: "cree", x: 240, y: 130, t: "Creencia", c: "#5a4bb0", def: "Alguien confía en que algo es así, pero todavía no lo ha comprobado.", ej: "“Mañana vamos a ganar otra vez.” Todavía no pasa: solo se puede creer.", co: "Si hay un video que lo comprueba, ya no es solo una creencia: es una verdad comprobada.", pr: "¿Alguien lo comprobó o solo confía en que es así?" },
      { id: "opin", x: 460, y: 130, t: "Opinión", c: "#b3261e", def: "Un gusto o un juicio personal. No se comprueba como un hecho, pero puede tener mejores o peores razones. Siempre se respeta a la persona.", ej: "“Fue el partido más entretenido del año.”", co: "“El partido terminó 3 a 2” no es una opinión: se comprueba. Y “está mal humillar a un compañero” tampoco es un simple gusto: hay razones para afirmarlo.", pr: "¿Se puede comprobar con evidencia, o depende del gusto de cada uno?" },
      { id: "verd", x: 240, y: 240, t: "Verdad", c: "#2e8b57", def: "Una afirmación que dice lo que realmente es. Para saber si lo es, buscamos pruebas.", ej: "“La ventana está quebrada”: cualquiera puede ir a verla.", co: "Que 10.000 personas repitan algo no lo vuelve verdad. La verdad no se vota ni se inventa: se descubre, y puede existir antes de que alguien la compruebe.", pr: "¿Qué prueba o evidencia lo muestra?" }
    ],
    lazos: [["real", "perc"], ["perc", "cree"], ["real", "verd"], ["cree", "verd"], ["real", "opin"]]
  },
  principios: {
    vb: [640, 300], color: "#b3261e",
    intro: "Los tres principios son las reglas básicas para razonar. Toca cada uno y fíjate en el ejemplo y en el contraejemplo (cuando parece que se rompe, pero no).",
    nodos: [
      { id: "lg", x: 240, y: 20, t: "Pensar con lógica", c: "#1d2233", def: "Antes de discutir quién tiene la razón, hay que cuidar que lo que decimos no se rompa a sí mismo. Estos tres principios son la base.", ej: "Si alguien dice dos cosas que chocan, algo de lo que dice no puede ser verdadero.", co: "La lógica no dice qué es verdad: dice cuándo un razonamiento se rompe.", pr: "¿Lo que dijo esta persona se sostiene a sí mismo?" },
      { id: "id", x: 20, y: 150, t: "Identidad", c: "#1f7a74", def: "Cada cosa es lo que es y no otra. A es A.", ej: "Un lápiz es un lápiz mientras hablamos de él. Si Tomás llegó segundo, llegó segundo.", co: "Decir “hoy el segundo lugar es el primer lugar” cambia lo que es la cosa para quedarse con el premio: rompe la identidad.", pr: "¿Le están cambiando el nombre a la cosa para que parezca otra?" },
      { id: "nc", x: 240, y: 150, t: "No contradicción", c: "#b3261e", def: "Algo no puede ser y no ser, al mismo tiempo y en el mismo sentido.", ej: "No puedes tener el celular apagado y sacar fotos con él a la misma hora.", co: "“El año pasado no me gustaba el ajedrez y ahora sí” NO es contradicción: son dos momentos distintos.", pr: "¿Es el mismo momento y el mismo sentido?" },
      { id: "te", x: 460, y: 150, t: "Tercero excluido", c: "#c58a12", def: "Algo es o no es: no hay una tercera posibilidad.", ej: "O regaste la planta o no la regaste. No puedes decir “ni lo uno ni lo otro”.", co: "Cuando hay grados (frío, tibio, caliente) no se aplica así: el principio trata de afirmar o negar el mismo hecho, no de medidas.", pr: "¿Se puede responder sí o no sobre el hecho?" }
    ],
    lazos: [["lg", "id"], ["lg", "nc"], ["lg", "te"]]
  },
  falacias: {
    vb: [640, 300], color: "#5a4bb0",
    intro: "Estas son las fichas de los trucos más comunes: las falacias. Cada una tiene su modus operandi, un ejemplo y un contraejemplo (algo parecido que NO es una falacia).",
    nodos: [
      { id: "ah", x: 20, y: 20, t: "Ataque personal", c: "#b3261e", def: "Se ataca a la persona en vez de discutir su argumento.", ej: "—Propongo reciclar. —No le hagan caso a Tomás: ni ordena su mochila.", co: "“Tomás, el dato que usaste está equivocado” NO es ataque personal: critica el argumento, no a la persona.", pr: "¿Cambia que la propuesta sea buena por lo que sea la persona?" },
      { id: "ga", x: 235, y: 20, t: "Generalización apresurada", c: "#c58a12", def: "Se concluye “todos” a partir de muy pocos casos.", ej: "Conocí a dos chicos de otro colegio y fueron groseros: todos son groseros.", co: "Medir la estatura de 500 personas elegidas al azar y sacar un promedio NO es apresurado: la muestra es grande.", pr: "¿Cuántos casos se miraron y cuántos se concluyen?" },
      { id: "fd", x: 450, y: 20, t: "Falso dilema", c: "#1f7a74", def: "Se presentan solo dos opciones cuando en realidad hay más.", ej: "O estudias toda la tarde o eres un flojo.", co: "“O llegas antes de las 8 o pierdes la prueba” NO es falso dilema si de verdad esas son las únicas opciones.", pr: "¿De verdad no hay otra opción? Ojo: “llueve o no llueve” no es falso dilema, porque una parte niega exactamente la otra (tercero excluido)." },
      { id: "am", x: 125, y: 160, t: "Apelación a la mayoría", c: "#5a4bb0", def: "Se dice que algo es verdad o bueno porque muchos lo creen o lo hacen.", ej: "Todo el curso usa esa app, así que tiene que ser la mejor.", co: "Votar el lugar de la salida de curso es razonable: ahí decide la mayoría. No pretende probar qué es verdad.", pr: "¿Muchos lo creen… o hay evidencia?" },
      { id: "hp", x: 340, y: 160, t: "Hombre de paja", c: "#2e8b57", def: "Se deforma lo que dijo el otro para atacarlo más fácil.", ej: "—Deberíamos tener menos tarea. —Entonces quieres que nunca estudiemos.", co: "Resumir fielmente lo que dijo el otro y luego responderle NO es hombre de paja.", pr: "¿Eso fue lo que realmente dijo la otra persona?" }
    ],
    lazos: [], ancho: 180, alto: 70
  }
};

function mapaSVG(m) {
  const w = m.ancho || 160, h = m.alto || 56;
  const byId = Object.fromEntries(m.nodos.map(n => [n.id, n]));
  const lz = m.lazos.map(([a, b]) => `<line x1="${byId[a].x + w / 2}" y1="${byId[a].y + h / 2}" x2="${byId[b].x + w / 2}" y2="${byId[b].y + h / 2}" stroke="#b9ad8a" stroke-width="3" stroke-dasharray="6 5"/>`).join("");
  const nd = m.nodos.map(n => `<g class="nd" data-id="${n.id}" role="button" tabindex="0" aria-label="${esc(n.t)}"><rect x="${n.x}" y="${n.y}" width="${w}" height="${h}" rx="12" fill="${n.c}" stroke="#fff" stroke-width="3"/><text x="${n.x + w / 2}" y="${n.y + h / 2 + 5}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${n.t.length > 18 ? 13 : 16}" fill="#fff">${esc(n.t)}</text></g>`).join("");
  return `<svg viewBox="0 0 ${m.vb[0]} ${m.vb[1]}">${lz}${nd}</svg>`;
}
function ligaMapa(m, el) {
  const panel = el.querySelector(".det");
  el.querySelectorAll(".nd").forEach(g => { activa(g); g.onclick = () => {
    const n = m.nodos.find(x => x.id === g.dataset.id);
    panel.style.borderColor = n.c;
    panel.innerHTML = `<h3 style="margin-top:0;color:${n.c}">${esc(n.t)}</h3><p><b>${esc(n.def)}</b></p><div class="e"><b>✓ Ejemplo:</b> ${esc(n.ej)}</div><div class="c"><b>✗ Contraejemplo:</b> ${esc(n.co)}</div><div class="q"><b>🔍 Pregúntate:</b> ${esc(n.pr)}</div>`;
    if (panel.getBoundingClientRect().bottom > innerHeight) panel.scrollIntoView({ block: "nearest" });
  }; });
}

function escuela(sec) {
  const tabs = `<div class="tabs"><button class="${sec === "inicio" ? "on" : ""}" data-s="inicio">Inicio</button>${ESC_SECC.map(([id, n]) => `<button class="${sec === id ? "on" : ""}" data-s="${id}">${n}</button>`).join("")}</div>`;
  const cab = `<div class="kicker">Entrenamiento · sin puntaje</div><h2>🏫 Escuela de Detectives</h2>` + tabs;
  const main = $("#main");
  const ligaTabs = () => main.querySelectorAll(".tabs button").forEach(b => b.onclick = () => ir("e:" + b.dataset.s));
  if (sec === "inicio") {
    main.innerHTML = cab + `<p class="lead muted">Aquí repasas la materia sin que cuente para la nota. Puedes volver cuantas veces quieras antes de resolver las misiones.</p>
    <div class="grid g2 mt">${ESC_SECC.map(([id, n]) => `<div class="card" data-s="${id}" style="cursor:pointer" role="button" tabindex="0"><h3>${n}</h3><p class="muted" style="margin:0">${{ verdad: "Mapa interactivo con ejemplos y contraejemplos.", principios: "Identidad, no contradicción y tercero excluido, con sus “casi errores”.", silogismos: "Anatomía de un silogismo, laboratorio con diagramas y cuadro validez/verdad.", falacias: "Fichas de los 5 trucos más comunes y cómo reconocerlos.", practica: "Casos nuevos, distintos de los de las misiones. Mide también qué tan bien sabes lo que sabes.", dialogo: "Preguntas abiertas: toma posición, da razones y responde una objeción." }[id]}</p></div>`).join("")}</div>`;
    main.querySelectorAll("[data-s]").forEach(b => { b.onclick = () => ir("e:" + b.dataset.s); if (b.tagName !== "BUTTON") activa(b); });
    return;
  }
  if (MAPAS[sec]) {
    const m = MAPAS[sec];
    main.innerHTML = cab + `<p class="muted">${esc(m.intro)}</p><div class="mapa">${mapaSVG(m)}</div><div class="det" aria-live="polite"><p class="muted" style="margin:0">👆 Toca un recuadro del mapa para ver su definición, un ejemplo y un contraejemplo.</p></div>`
      + (sec === "verdad" ? `<div class="card mt"><h3>Para recordar</h3><p style="margin:0">Una <b>verdad</b> se comprueba; una <b>opinión</b> se comparte; una <b>creencia</b> se pone a prueba; una <b>percepción</b> puede estar incompleta. Y “mi verdad” no existe: lo que cambia entre personas son las percepciones y las opiniones.</p></div>` : "")
      + `<p class="mt"><button class="btn" data-s="practica">Practicar sin puntos →</button></p>`;
    ligaMapa(m, main); ligaTabs(); main.querySelectorAll("p [data-s]").forEach(b => b.onclick = () => ir("e:practica"));
    return;
  }
  if (sec === "silogismos") return silogismos(cab, ligaTabs);
  if (sec === "practica") return practica(cab, ligaTabs);
  if (sec === "dialogo") return dialogo(cab, ligaTabs);
  ir("e:inicio");
}

/* ---- silogismos: anatomía, laboratorio y cuadro validez/verdad ---- */
function silogismos(cab, ligaTabs) {
  const main = $("#main");
  const partes = [
    { t: "Premisa mayor", h: `Todos los <span class="tM">mamíferos</span> <span class="tP">tienen pelo</span>.`, d: "Es la regla general: habla de un grupo (M, el término medio) y dice algo de él (P)." },
    { t: "Premisa menor", h: `Todos los <span class="tS">gatos</span> son <span class="tM">mamíferos</span>.`, d: "Conecta un caso más pequeño (S) con el grupo grande (M)." },
    { t: "Conclusión", h: `Todos los <span class="tS">gatos</span> <span class="tP">tienen pelo</span>.`, d: "Lo que se sigue de las dos premisas. Une S con P; el término medio (M) desaparece." }
  ];
  main.innerHTML = cab + `<p class="muted">Un silogismo tiene <b>dos premisas</b> y una <b>conclusión</b>. Toca cada línea para ver qué papel cumple.</p>
  <div class="card"><div id="an">${partes.map((p, i) => `<div class="sil" data-i="${i}" role="button" tabindex="0">${p.h}</div>`).join("")}</div><div class="det" id="and" style="margin-top:8px"><p class="muted" style="margin:0">👆 Toca una línea.</p></div>
  <p style="margin:10px 0 0;font-size:.95rem"><span class="tS">S</span> = sujeto (gatos) · <span class="tM">M</span> = término medio (mamíferos) · <span class="tP">P</span> = predicado (tienen pelo)</p></div>
  <div class="card mt" id="lab"></div>
  <h3 class="mt">Validez y verdad: son cosas distintas</h3>
  <p class="muted">Un argumento es <b>válido</b> si la conclusión se sigue de las premisas. Una frase es <b>verdadera</b> si dice lo que realmente es. Mira los cuatro casos:</p>
  <div class="m4">
    <div class="card" style="border-top:6px solid var(--ok)"><span class="pill" style="background:var(--oksoft);color:#1d6b40">Válido y con premisas verdaderas</span><p class="serif" style="margin:8px 0 0">Todos los perros son animales. Rocky es un perro. Luego Rocky es un animal.</p><p class="muted" style="margin:6px 0 0">✓ Un buen argumento: se sigue y es verdadero.</p></div>
    <div class="card" style="border-top:6px solid var(--gold)"><span class="pill">Válido, pero con una premisa falsa</span><p class="serif" style="margin:8px 0 0">Todos los peces vuelan. Un salmón es un pez. Luego el salmón vuela.</p><p class="muted" style="margin:6px 0 0">La forma es válida, pero no convence: la primera premisa es falsa.</p></div>
    <div class="card" style="border-top:6px solid var(--red)"><span class="pill" style="background:var(--redsoft);color:var(--red)">Inválido (aunque la conclusión pudiera ser cierta)</span><p class="serif" style="margin:8px 0 0">Todos los gatos son animales. Pelusa es un animal. Luego Pelusa es un gato.</p><p class="muted" style="margin:6px 0 0">Pelusa podría ser un gato, pero el argumento no lo prueba: también podría ser un perro.</p></div>
    <div class="card" style="border-top:6px solid var(--red)"><span class="pill" style="background:var(--redsoft);color:var(--red)">Inválido y con conclusión falsa</span><p class="serif" style="margin:8px 0 0">Todos los perros son mamíferos. Mi vecina Rosa es mamífera. Luego mi vecina Rosa es un perro.</p><p class="muted" style="margin:6px 0 0">Rosa es una persona: ser mamífero no prueba ser perro.</p></div>
  </div>
  <p class="mt"><button class="btn" id="pr">Practicar sin puntos →</button></p>`;
  main.querySelectorAll(".sil").forEach(e => { activa(e); e.onclick = () => {
    main.querySelectorAll(".sil").forEach(x => x.classList.remove("on")); e.classList.add("on");
    const p = partes[+e.dataset.i]; $("#and").innerHTML = `<h3 style="margin:0 0 4px">${p.t}</h3><p style="margin:0">${p.d}</p>`;
  }; });
  laboratorio($("#lab"));
  ligaTabs(); $("#pr").onclick = () => ir("e:practica");
}

function laboratorio(L) {
  /* cada término se escribe con su artículo ("los peces") para poder armar bien "Todos los…" / "Todas las…" */
  const EJ = {
    valida: [["los salmones", "los peces", "los animales"], ["las rosas", "las flores", "las plantas"], ["los gatos", "los robots", "las máquinas"]],
    invalida: [["los perros", "los mamíferos", "los gatos"], ["los tiburones", "los animales que nadan", "los delfines"], ["las manzanas", "las frutas", "las manzanas verdes"]]
  };
  let forma = "valida", ej = 0, [s, m, p] = EJ.valida[0];
  const sin = t => t.replace(/^(los|las)\s+/i, "");
  const todos = t => { const x = /^(los|las)\s+/i.exec(t); return !x ? "Todos los " + t : (/^las/i.test(t) ? "Todas " : "Todos ") + t.charAt(0).toLowerCase() + t.slice(1); };
  const frase = (a, b) => `${todos(a)} son ${sin(b)}.`;
  const tx = (x, y, l, t, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${t.length > 15 ? 10 : 13}" font-weight="700" fill="${c}">${l}: ${esc(t.length > 22 ? t.slice(0, 21) + "…" : t)}</text>`;
  const circ = () => forma === "valida"
    ? `<svg viewBox="0 0 260 200" width="100%" role="img" aria-label="S dentro de M, y M dentro de P"><ellipse cx="130" cy="100" rx="120" ry="92" fill="#d3ece9" stroke="#1f7a74" stroke-width="2"/><ellipse cx="130" cy="118" rx="98" ry="64" fill="#f7e7c4" stroke="#c58a12" stroke-width="2"/><ellipse cx="130" cy="136" rx="70" ry="30" fill="#f6d9d5" stroke="#b3261e" stroke-width="2"/>${tx(130, 38, "P", sin(p), "#1f7a74")}${tx(130, 84, "M", sin(m), "#8a5a00")}${tx(130, 140, "S", sin(s), "#b3261e")}</svg>`
    : `<svg viewBox="0 0 260 200" width="100%" role="img" aria-label="S y P dentro de M, sin que se sepa si se tocan"><ellipse cx="130" cy="100" rx="126" ry="94" fill="#f7e7c4" stroke="#c58a12" stroke-width="2"/><ellipse cx="130" cy="82" rx="84" ry="24" fill="#d3ece9" stroke="#1f7a74" stroke-width="2"/><ellipse cx="130" cy="146" rx="84" ry="24" fill="#f6d9d5" stroke="#b3261e" stroke-width="2"/>${tx(130, 38, "M", sin(m), "#8a5a00")}${tx(130, 86, "P", sin(p), "#1f7a74")}${tx(130, 150, "S", sin(s), "#b3261e")}<text x="130" y="118" text-anchor="middle" font-size="11" font-weight="800" fill="#1d2233">¿ ?</text></svg>`;
  const pinta = foco => {
    const prem = forma === "valida" ? [frase(m, p), frase(s, m)] : [frase(p, m), frase(s, m)];
    L.innerHTML = `<h3 style="margin-top:0">🔬 Laboratorio de silogismos</h3><p class="muted">Elige una forma y prueba otros ejemplos o escribe los tuyos (con “los” o “las”). ¿Puedes inventar uno válido con una conclusión disparatada?</p>
    <div class="lab"><div><label>Sujeto (S)<input class="field" id="lS" maxlength="30" value="${esc(s)}"></label><label>Término medio (M)<input class="field" id="lM" maxlength="30" value="${esc(m)}"></label><label>Predicado (P)<input class="field" id="lP" maxlength="30" value="${esc(p)}"></label>
      <p><button class="btn sm ${forma === "valida" ? "" : "alt"}" data-f="valida">Forma válida</button> <button class="btn sm ${forma === "invalida" ? "" : "alt"}" data-f="invalida">Forma inválida</button> <button class="btn sm alt" id="otro">↻ Otro ejemplo</button></p></div><div>${circ()}</div></div>
    <div class="ctx">${prem.map(x => `<div>${esc(x)}</div>`).join("")}<div><b>Por lo tanto,</b> ${esc(frase(s, p).replace(/^T/, "t"))}</div></div>
    <div class="fbbox ${forma === "valida" ? "ok" : "no"}">${forma === "valida" ? "✓ Válido: S está dentro de M, y M dentro de P. Si las premisas fueran verdaderas, la conclusión tendría que serlo. (Que lo sean en la vida real es otra pregunta.)" : "✗ Inválido: S y P están dentro de M, pero las premisas no dicen cómo se relacionan entre sí. Podrían estar separados o juntos: la conclusión no queda demostrada."}</div>`;
    const usa = () => { [s, m, p] = EJ[forma][ej]; };
    L.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { forma = b.dataset.f; ej = 0; usa(); pinta(`[data-f="${forma}"]`); });
    L.querySelector("#otro").onclick = () => { ej = (ej + 1) % EJ[forma].length; usa(); pinta("#otro"); };
    [["lS", v => s = v], ["lM", v => m = v], ["lP", v => p = v]].forEach(([id, fn]) => { L.querySelector("#" + id).onchange = e => { fn(e.target.value.trim() || "los …"); setTimeout(() => { const a = document.activeElement; pinta(a && a.id && L.contains(a) ? "#" + a.id : ""); }); }; });
    if (foco) { const e = L.querySelector(foco); if (e) e.focus({ preventScroll: true }); }
  };
  pinta();
}

/* ---- práctica libre: preguntas de practica.js, sin puntos ----
   Antes de responder, el alumno dice cuánto sabe. Al final compara su seguridad con sus aciertos. */
const CERTEZA = [["sé", "✅ Lo sé: tengo razones"], ["creo", "🤔 Lo creo, sin estar seguro"], ["adivino", "🎲 Estoy adivinando"]];
function practica(cab, ligaTabs) {
  const main = $("#main");
  const nom = { mezcla: "Mezcla de todo", verdad: "Verdad, opinión y creencia", principios: "Principios", silogismos: "Silogismos", falacias: "Falacias" };
  main.innerHTML = cab + `<p class="muted">Elige un tema: son 8 casos nuevos, sin puntos. Antes de responder, di si lo <b>sabes</b>, lo <b>crees</b> o estás <b>adivinando</b>: conocer lo que uno sabe y lo que no sabe también es pensar bien.</p><div class="opts">${Object.keys(nom).map(k => `<button class="btn alt sm" data-t="${k}">${nom[k]}</button>`).join("")}</div>`;
  ligaTabs();
  main.querySelectorAll("[data-t]").forEach(b => b.onclick = () => {
    const pool = shuffle(b.dataset.t === "mezcla" ? Object.values(PRACTICA).flat() : PRACTICA[b.dataset.t]).slice(0, 8);
    let n = 0, racha = 0; const reg = [];
    const balance = () => {
      const de = i => reg.filter(r => r.c === i), bien = l => l.filter(r => r.ok).length, sab = de(0), adi = de(2);
      const msg = sab.length && bien(sab) < sab.length ? "Hubo cosas que dabas por sabidas y no lo eran. Le pasa a todo el mundo: por eso conviene preguntarse “¿qué razones tengo?”."
        : sab.length ? "Cuando dijiste “lo sé”, lo sabías de verdad. ¡Eso es conocer tus razones!"
        : bien(adi) + bien(de(1)) >= 6 ? "Sabes más de lo que crees. La próxima vez, busca la razón y atrévete a decir “lo sé”." : "Reconocer que uno no sabe es el primer paso para aprender. Repasa el mapa y vuelve.";
      return `<table>${CERTEZA.map((c, i) => de(i).length ? `<tr><td>${c[1]}</td><td><b>${bien(de(i))} de ${de(i).length}</b> a la primera</td></tr>` : "").join("")}</table><p>${msg}</p>`;
    };
    const paso = () => {
      if (n >= pool.length) {
        suena("fin");
        main.innerHTML = cab + `<div class="card"><div class="sello ok">Entrenamiento terminado</div><h3 class="mt">${reg.filter(r => r.ok).length} de ${pool.length} a la primera</h3>${balance()}<p><button class="btn" id="otra">Otra ronda</button> <button class="btn alt" data-v="plano">Ir a las misiones</button></p></div>`;
        ligaTabs(); $("#otra").onclick = () => practica(cab, ligaTabs); main.querySelector("[data-v]").onclick = () => ir("plano"); window.scrollTo(0, 0); return;
      }
      let cert = null;
      main.innerHTML = cab + `<div class="card">${racha >= 2 ? `<div class="racha">🔥 ${racha} seguidas a la primera</div>` : ""}<div id="q"></div><div class="cert" id="cert"><b>Antes de responder: ¿lo sabes, lo crees o adivinas?</b><div class="opts">${CERTEZA.map((c, i) => `<button class="opt" data-c="${i}">${c[1]}</button>`).join("")}</div></div></div>`; ligaTabs();
      const k = n, q = $("#q");
      pregunta(pool[n], { el: q, num: k + 1, total: pool.length, dots: "", puntos: false, fin: (g, ok, att) => { const bien = ok && att === 0; reg.push({ c: cert, ok: bien }); racha = bien ? racha + 1 : 0; if (racha > (S.racha || 0)) { S.racha = racha; save(); } }, sigTxt: k + 1 < pool.length ? "Siguiente →" : "Ver mi resultado", sig: () => { n++; paso(); } });
      q.classList.add("espera"); q.inert = true;
      $("#cert").querySelectorAll("[data-c]").forEach(c => c.onclick = () => { cert = +c.dataset.c; $("#cert").remove(); q.inert = false; q.classList.remove("espera"); const f = q.querySelector("button:not(:disabled),[tabindex]"); if (f) f.focus({ preventScroll: true }); });
    };
    paso();
  });
}
