/* ============================================================
   ESCUELA DE DETECTIVES · modo entrenamiento (sin puntaje)
   ============================================================ */
const ESC_SECC = [
  ["verdad", "🔎 Verdad, opinión y creencia"], ["principios", "🧩 Los tres principios"], ["silogismos", "⚖️ Silogismos"], ["falacias", "🎭 Falacias"], ["practica", "🏋️ Práctica libre"]
];

const MAPAS = {
  verdad: {
    vb: [640, 330], color: "#1f7a74",
    intro: "Toca cada concepto del mapa. Los hilos muestran cómo se relacionan: la realidad se percibe, se cree, se opina… y la verdad se comprueba.",
    nodos: [
      { id: "real", x: 240, y: 20, t: "La realidad", c: "#1f7a74", def: "Lo que existe y pasa, lo piense alguien o no.", ej: "El 7° azul ganó 3 a 2: el marcador existe aunque nadie lo mire.", co: "“Ganamos por mucho” no es la realidad: es una forma de verla. El marcador no cambia con lo que sentimos.", pr: "¿Esto pasó de verdad, o solo alguien lo vio o lo piensa así?" },
      { id: "perc", x: 20, y: 130, t: "Percepción", c: "#c58a12", def: "Lo que alguien ve o entiende de la realidad. Puede ser distinto de la realidad.", ej: "Simón vio una pelota cerca de la ventana y creyó que la había quebrado.", co: "Una percepción no es la realidad completa: Simón estaba lejos y vio solo una parte.", pr: "¿Desde dónde miró? ¿Pudo ver todo?" },
      { id: "cree", x: 240, y: 130, t: "Creencia", c: "#5a4bb0", def: "Alguien confía en que algo es así, pero todavía no lo ha comprobado.", ej: "“Mañana vamos a ganar otra vez.” Todavía no pasa: solo se puede creer.", co: "Si hay un video que lo comprueba, ya no es solo una creencia: es una verdad comprobada.", pr: "¿Alguien lo comprobó o solo confía en que es así?" },
      { id: "opin", x: 460, y: 130, t: "Opinión", c: "#b3261e", def: "Un gusto o un juicio personal. No se comprueba: se comparte y se respeta.", ej: "“Fue el partido más entretenido del año.”", co: "“El partido terminó 3 a 2” no es una opinión: se puede comprobar con el video.", pr: "¿Se puede comprobar con evidencia, o depende del gusto de cada uno?" },
      { id: "verd", x: 240, y: 240, t: "Verdad", c: "#2e8b57", def: "Una afirmación que dice lo que realmente es y se puede comprobar.", ej: "“La ventana está quebrada”: cualquiera puede ir a verla.", co: "Que 10.000 personas repitan algo no lo vuelve verdad. La verdad no se vota ni se inventa.", pr: "¿Qué prueba o evidencia lo muestra?" }
    ],
    lazos: [["real", "perc"], ["perc", "cree"], ["real", "verd"], ["cree", "verd"], ["perc", "opin"]]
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
      { id: "fd", x: 450, y: 20, t: "Falso dilema", c: "#1f7a74", def: "Se presentan solo dos opciones cuando en realidad hay más.", ej: "O estudias toda la tarde o eres un flojo.", co: "“O llegas antes de las 8 o pierdes la prueba” NO es falso dilema si de verdad esas son las únicas opciones.", pr: "¿De verdad no hay una tercera posibilidad?" },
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
  const nd = m.nodos.map(n => `<g class="nd" data-id="${n.id}"><rect x="${n.x}" y="${n.y}" width="${w}" height="${h}" rx="12" fill="${n.c}" stroke="#fff" stroke-width="3"/><text x="${n.x + w / 2}" y="${n.y + h / 2 + 5}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${n.t.length > 18 ? 13 : 16}" fill="#fff">${esc(n.t)}</text></g>`).join("");
  return `<svg viewBox="0 0 ${m.vb[0]} ${m.vb[1]}">${lz}${nd}</svg>`;
}
function ligaMapa(m, el) {
  const panel = el.querySelector(".det");
  el.querySelectorAll(".nd").forEach(g => g.onclick = () => {
    const n = m.nodos.find(x => x.id === g.dataset.id);
    panel.style.borderColor = n.c;
    panel.innerHTML = `<h3 style="margin-top:0;color:${n.c}">${esc(n.t)}</h3><p><b>${esc(n.def)}</b></p><div class="e"><b>✓ Ejemplo:</b> ${esc(n.ej)}</div><div class="c"><b>✗ Contraejemplo:</b> ${esc(n.co)}</div><div class="q"><b>🔍 Pregúntate:</b> ${esc(n.pr)}</div>`;
  });
}

function escuela(sec) {
  const tabs = `<div class="tabs"><button class="${sec === "inicio" ? "on" : ""}" data-s="inicio">Inicio</button>${ESC_SECC.map(([id, n]) => `<button class="${sec === id ? "on" : ""}" data-s="${id}">${n}</button>`).join("")}</div>`;
  const cab = `<div class="kicker">Entrenamiento · sin puntaje</div><h2>🏫 Escuela de Detectives</h2>` + tabs;
  const main = $("#main");
  const ligaTabs = () => main.querySelectorAll(".tabs button").forEach(b => b.onclick = () => ir("e:" + b.dataset.s));
  if (sec === "inicio") {
    main.innerHTML = cab + `<p class="lead muted">Aquí repasas la materia sin que cuente para la nota. Puedes volver cuantas veces quieras antes de resolver las misiones.</p>
    <div class="grid g2 mt">${ESC_SECC.map(([id, n]) => `<div class="card" data-s="${id}" style="cursor:pointer"><h3>${n}</h3><p class="muted" style="margin:0">${{ verdad: "Mapa interactivo con ejemplos y contraejemplos.", principios: "Identidad, no contradicción y tercero excluido, con sus “casi errores”.", silogismos: "Anatomía de un silogismo, laboratorio con diagramas y cuadro validez/verdad.", falacias: "Fichas de los 5 trucos más comunes y cómo reconocerlos.", practica: "Preguntas al azar con respuesta inmediata, sin puntos." }[id]}</p></div>`).join("")}</div>`;
    main.querySelectorAll("[data-s]").forEach(b => b.onclick = () => ir("e:" + b.dataset.s));
    return;
  }
  if (MAPAS[sec]) {
    const m = MAPAS[sec];
    main.innerHTML = cab + `<p class="muted">${esc(m.intro)}</p><div class="mapa">${mapaSVG(m)}</div><div class="det"><p class="muted" style="margin:0">👆 Toca un recuadro del mapa para ver su definición, un ejemplo y un contraejemplo.</p></div>`
      + (sec === "verdad" ? `<div class="card mt"><h3>Para recordar</h3><p style="margin:0">Una <b>verdad</b> se comprueba; una <b>opinión</b> se comparte; una <b>creencia</b> se pone a prueba; una <b>percepción</b> puede estar incompleta. Y “mi verdad” no existe: lo que cambia entre personas son las percepciones y las opiniones.</p></div>` : "")
      + `<p class="mt"><button class="btn" data-s="practica">Practicar sin puntos →</button></p>`;
    ligaMapa(m, main); ligaTabs(); main.querySelectorAll("p [data-s]").forEach(b => b.onclick = () => ir("e:practica"));
    return;
  }
  if (sec === "silogismos") return silogismos(cab, ligaTabs);
  if (sec === "practica") return practica(cab, ligaTabs);
}

/* ---- silogismos: anatomía, laboratorio y cuadro validez/verdad ---- */
function silogismos(cab, ligaTabs) {
  const main = $("#main");
  const partes = [
    { t: "Premisa mayor", h: `Todos los <span class="tM">mamíferos</span> <span class="tP">tienen pelo</span>.`, d: "Habla de un grupo grande (M, el término medio) y dice algo de él (P). Es el punto de partida." },
    { t: "Premisa menor", h: `Todos los <span class="tS">gatos</span> son <span class="tM">mamíferos</span>.`, d: "Conecta un caso más pequeño (S) con el grupo grande (M)." },
    { t: "Conclusión", h: `Todos los <span class="tS">gatos</span> <span class="tP">tienen pelo</span>.`, d: "Lo que se sigue de las dos premisas. Une S con P; el término medio (M) desaparece." }
  ];
  main.innerHTML = cab + `<p class="muted">Un silogismo tiene <b>dos premisas</b> y una <b>conclusión</b>. Toca cada línea para ver qué papel cumple.</p>
  <div class="card"><div id="an">${partes.map((p, i) => `<div class="sil" data-i="${i}">${p.h}</div>`).join("")}</div><div class="det" id="and" style="margin-top:8px"><p class="muted" style="margin:0">👆 Toca una línea.</p></div>
  <p style="margin:10px 0 0;font-size:.95rem"><span class="tS">S</span> = sujeto (gatos) · <span class="tM">M</span> = término medio (mamíferos) · <span class="tP">P</span> = predicado (tienen pelo)</p></div>
  <div class="card mt" id="lab"></div>
  <h3 class="mt">Validez y verdad: son cosas distintas</h3>
  <p class="muted">Un argumento es <b>válido</b> si la conclusión se sigue de las premisas. Una frase es <b>verdadera</b> si dice lo que realmente es. Mira los cuatro casos:</p>
  <div class="m4">
    <div class="card" style="border-top:6px solid var(--ok)"><span class="pill" style="background:var(--oksoft);color:#1d6b40">Válido y con premisas verdaderas</span><p class="serif" style="margin:8px 0 0">Todos los perros son animales. Rocky es un perro. Luego Rocky es un animal.</p><p class="muted" style="margin:6px 0 0">✓ Un buen argumento: se sigue y es verdadero.</p></div>
    <div class="card" style="border-top:6px solid var(--gold)"><span class="pill">Válido, pero con una premisa falsa</span><p class="serif" style="margin:8px 0 0">Todos los peces vuelan. Un salmón es un pez. Luego el salmón vuela.</p><p class="muted" style="margin:6px 0 0">La forma es válida, pero no convence: la primera premisa es falsa.</p></div>
    <div class="card" style="border-top:6px solid var(--red)"><span class="pill" style="background:var(--redsoft);color:var(--red)">Inválido (aunque la conclusión pudiera ser cierta)</span><p class="serif" style="margin:8px 0 0">Todos los gatos son animales. Pelusa es un animal. Luego Pelusa es un gato.</p><p class="muted" style="margin:6px 0 0">Pelusa podría ser un gato, pero el argumento no lo prueba: también podría ser un perro.</p></div>
    <div class="card" style="border-top:6px solid var(--red)"><span class="pill" style="background:var(--redsoft);color:var(--red)">Inválido y con conclusión falsa</span><p class="serif" style="margin:8px 0 0">Todos los perros son mamíferos. Mi vecino es mamífero. Luego mi vecino es un perro.</p><p class="muted" style="margin:6px 0 0">Mi vecino puede ser una ballena: ser mamífero no prueba ser perro.</p></div>
  </div>
  <p class="mt"><button class="btn" id="pr">Practicar sin puntos →</button></p>`;
  main.querySelectorAll(".sil").forEach(e => e.onclick = () => {
    main.querySelectorAll(".sil").forEach(x => x.classList.remove("on")); e.classList.add("on");
    const p = partes[+e.dataset.i]; $("#and").innerHTML = `<h3 style="margin:0 0 4px">${p.t}</h3><p style="margin:0">${p.d}</p>`;
  });
  laboratorio($("#lab"));
  ligaTabs(); $("#pr").onclick = () => ir("e:practica");
}

function laboratorio(L) {
  let forma = "valida", S_ = "un salmón", M = "un pez", P = "un animal";
  const circ = () => forma === "valida"
    ? `<svg viewBox="0 0 260 200" width="100%"><ellipse cx="130" cy="100" rx="120" ry="90" fill="#d3ece9" stroke="#1f7a74" stroke-width="2"/><ellipse cx="130" cy="122" rx="80" ry="58" fill="#f7e7c4" stroke="#c58a12" stroke-width="2"/><ellipse cx="130" cy="134" rx="42" ry="28" fill="#f6d9d5" stroke="#b3261e" stroke-width="2"/><text x="130" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#1f7a74">P: ${esc(P)}</text><text x="130" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="#a56f00">M: ${esc(M)}</text><text x="130" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#b3261e">S: ${esc(S_)}</text></svg>`
    : `<svg viewBox="0 0 260 200" width="100%"><ellipse cx="130" cy="100" rx="122" ry="90" fill="#f7e7c4" stroke="#c58a12" stroke-width="2"/><ellipse cx="80" cy="118" rx="48" ry="40" fill="#d3ece9" stroke="#1f7a74" stroke-width="2"/><ellipse cx="184" cy="118" rx="48" ry="40" fill="#f6d9d5" stroke="#b3261e" stroke-width="2"/><text x="130" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#a56f00">M: ${esc(M)}</text><text x="80" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#1f7a74">P: ${esc(P)}</text><text x="184" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#b3261e">S: ${esc(S_)}</text></svg>`;
  const pinta = () => {
    const prem = forma === "valida" ? [`Todo ${M} es ${P}.`, `Todo ${S_} es ${M}.`, `Por lo tanto, todo ${S_} es ${P}.`] : [`Todo ${P} es ${M}.`, `Todo ${S_} es ${M}.`, `Por lo tanto, todo ${S_} es ${P}.`];
    L.innerHTML = `<h3 style="margin-top:0">🔬 Laboratorio de silogismos</h3><p class="muted">Cambia las palabras (escribe y presiona Tab) y mira cómo las ideas “caben” unas dentro de otras. Prueba también la forma incorrecta.</p>
    <div class="lab"><div><label>Sujeto (S)<input class="field" id="lS" value="${esc(S_)}"></label><label>Término medio (M)<input class="field" id="lM" value="${esc(M)}"></label><label>Predicado (P)<input class="field" id="lP" value="${esc(P)}"></label>
      <p><button class="btn sm ${forma === "valida" ? "" : "alt"}" data-f="valida">Forma válida</button> <button class="btn sm ${forma === "invalida" ? "" : "alt"}" data-f="invalida">Forma inválida</button></p></div><div>${circ()}</div></div>
    <div class="ctx">${prem.map(x => `<div>${esc(x)}</div>`).join("")}</div>
    <div class="fbbox ${forma === "valida" ? "ok" : "no"}">${forma === "valida" ? "✓ Válido: S está dentro de M y M dentro de P. La conclusión se sigue necesariamente, aunque las frases no sean verdaderas en la vida real." : "✗ Inválido: S y P están dentro de M, pero nada los junta. Que dos cosas compartan un grupo no prueba que una sea la otra."}</div>`;
    L.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { forma = b.dataset.f; pinta(); });
    [["lS", v => S_ = v], ["lM", v => M = v], ["lP", v => P = v]].forEach(([id, fn]) => { const e = L.querySelector("#" + id); e.onchange = () => { fn(e.value || "…"); pinta(); }; });
  };
  pinta();
}

/* ---- práctica libre (no suma puntos ni se guarda) ---- */
function practica(cab, ligaTabs) {
  const main = $("#main");
  const temas = { mezcla: ["s1a", "s1b", "c1", "s2a", "s2b", "c2", "c3", "s3", "s4", "c4"], verdad: ["s1a", "s1b", "c1"], principios: ["s2a", "s2b", "c2", "c3"], silogismos: ["s3"], falacias: ["s4", "c4"] };
  const nom = { mezcla: "Mezcla de todo", verdad: "Verdad, opinión y creencia", principios: "Principios", silogismos: "Silogismos", falacias: "Falacias" };
  main.innerHTML = cab + `<p class="muted">Elige un tema. Son 8 preguntas al azar con respuesta inmediata. Aquí no hay puntos: es para entrenar.</p><div class="opts">${Object.keys(temas).map(k => `<button class="btn alt sm" data-t="${k}">${nom[k]}</button>`).join("")}</div>`;
  ligaTabs();
  main.querySelectorAll("[data-t]").forEach(b => b.onclick = () => {
    const pool = shuffle(temas[b.dataset.t].flatMap(id => PZ[id].items)).slice(0, 8);
    let n = 0, bien = 0;
    const paso = () => {
      if (n >= pool.length) {
        main.innerHTML = cab + `<div class="card"><div class="sello ok">Entrenamiento terminado</div><h3 class="mt">${bien} de ${pool.length} a la primera</h3><p class="muted">${bien >= 6 ? "¡Excelente! Ya puedes ir a las misiones." : "Repasa el mapa o los ejemplos y vuelve a intentarlo: es gratis."}</p><p><button class="btn" id="otra">Otra ronda</button> <button class="btn alt" data-v="plano">Ir a las misiones</button></p></div>`;
        ligaTabs(); $("#otra").onclick = () => practica(cab, ligaTabs); main.querySelector("[data-v]").onclick = () => ir("plano"); return;
      }
      main.innerHTML = cab + `<div class="card" id="q"></div>`; ligaTabs();
      const k = n;
      pregunta(pool[n], { el: $("#q"), num: k + 1, total: pool.length, dots: "", puntos: false, fin: (g, ok, att) => { if (att === 0 && ok) bien++; }, sigTxt: k + 1 < pool.length ? "Siguiente →" : "Terminar", sig: () => { n++; paso(); } });
    };
    paso();
  });
}
