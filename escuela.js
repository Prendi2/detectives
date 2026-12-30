/* ============================================================
   ESCUELA DE DETECTIVES · modo entrenamiento (sin puntaje)
   ============================================================ */
const ESC_SECC = [["capitan", "🧊 Mapa del capitán"], ["verdad", "🔎 Verdad y opinión"], ["detector", "⚡ Detector"], ["principios", "🧩 Principios"], ["circulos", "⭕ Círculos"], ["silogismos", "⚖️ Silogismos"], ["truco", "🌉 El truco"], ["falacias", "🎭 Falacias"]];
const CAMPO_SECC = [["practica", "🏋️ Práctica libre"], ["dialogo", "💬 Mesa de diálogo"]];

const MAPAS = {
  verdad: {
    vb: [900, 460], color: "#1f7a74",
    intro: "Pasa el mouse por cada concepto (o tócalo): se iluminan sus conexiones. Sigue las flechas y lee las frases completas.",
    nodos: [
      { id: "real", x: 450, y: 56, ic: "🌍", t: "La realidad", c: "#1f7a74", def: "Lo que existe y pasa, lo piense alguien o no.", ej: "El 7° azul ganó 3 a 2: el marcador existe aunque nadie lo mire.", co: "“Ganamos por mucho” no es la realidad: es una forma de verla. El marcador no cambia con lo que sentimos.", pr: "¿Esto pasó de verdad, o solo alguien lo vio o lo piensa así?" },
      { id: "perc", x: 150, y: 186, ic: "👁️", t: "Percepción", c: "#c58a12", def: "Lo que alguien ve o entiende de la realidad. Puede ser distinto de la realidad.", ej: "Simón vio una pelota cerca de la ventana y creyó que la había quebrado.", co: "Una percepción no es la realidad completa: Simón estaba lejos y vio solo una parte.", pr: "¿Desde dónde miró? ¿Pudo ver todo?" },
      { id: "cree", x: 450, y: 400, ic: "🙏", t: "Creencia", c: "#5a4bb0", def: "Alguien confía en que algo es así, pero todavía no lo ha comprobado.", ej: "“Mañana vamos a ganar otra vez.” Todavía no pasa: solo se puede creer.", co: "Si hay un video que lo comprueba, ya no es solo una creencia: es una verdad comprobada.", pr: "¿Alguien lo comprobó o solo confía en que es así?" },
      { id: "opin", x: 150, y: 400, ic: "💭", t: "Opinión", c: "#b3261e", def: "Un gusto o un juicio personal. No se comprueba como un hecho, pero puede tener mejores o peores razones. Siempre se respeta a la persona.", ej: "“Fue el partido más entretenido del año.”", co: "“El partido terminó 3 a 2” no es una opinión: se comprueba. Y “está mal humillar a un compañero” tampoco es un simple gusto: hay razones para afirmarlo.", pr: "¿Se puede comprobar con evidencia, o depende del gusto de cada uno?" },
      { id: "verd", x: 750, y: 250, ic: "💎", t: "Verdad", c: "#2e8b57", def: "Una afirmación que dice lo que realmente es. Para saber si lo es, buscamos pruebas.", ej: "“La ventana está quebrada”: cualquiera puede ir a verla.", co: "Que 10.000 personas repitan algo no lo vuelve verdad. La verdad no se vota ni se inventa: se descubre, y puede existir antes de que alguien la compruebe.", pr: "¿Qué prueba o evidencia lo muestra?" }
    ],
    lazos: [["real", "perc", "la captamos con la"], ["perc", "cree", "puede llevarnos a una"], ["perc", "opin", "despierta una"], ["cree", "verd", "hay que comprobar si es"], ["verd", "real", "dice cómo es"]]
  },
  principios: {
    vb: [900, 420], color: "#b3261e",
    intro: "Los tres principios son las reglas básicas para razonar. Pasa el mouse por cada uno (o tócalo) y después pruébalos en los experimentos de abajo.",
    nodos: [
      { id: "lg", x: 450, y: 56, ic: "🧠", t: "Pensar con lógica", c: "#1d2233", def: "Antes de discutir quién tiene la razón, hay que cuidar que lo que decimos no se rompa a sí mismo. Estos tres principios son la base.", ej: "Si alguien dice dos cosas que chocan, algo de lo que dice no puede ser verdadero.", co: "La lógica no dice qué es verdad: dice cuándo un razonamiento se rompe.", pr: "¿Lo que dijo esta persona se sostiene a sí mismo?" },
      { id: "id", x: 150, y: 230, ic: "🪞", t: "Identidad", c: "#1f7a74", def: "Cada cosa es lo que es y no otra. A es A.", ej: "Un lápiz es un lápiz mientras hablamos de él. Si Tomás llegó segundo, llegó segundo.", co: "Decir “hoy el segundo lugar es el primer lugar” cambia lo que es la cosa para quedarse con el premio: rompe la identidad.", pr: "¿Le están cambiando el nombre a la cosa para que parezca otra?" },
      { id: "nc", x: 450, y: 230, ic: "⚡", t: "No contradicción", c: "#b3261e", def: "Algo no puede ser y no ser, al mismo tiempo y en el mismo sentido.", ej: "No puedes tener el celular apagado y sacar fotos con él a la misma hora.", co: "“El año pasado no me gustaba el ajedrez y ahora sí” NO es contradicción: son dos momentos distintos.", pr: "¿Es el mismo momento y el mismo sentido?" },
      { id: "te", x: 750, y: 230, ic: "🚪", t: "Tercero excluido", c: "#c58a12", def: "Algo es o no es: no hay una tercera posibilidad.", ej: "O regaste la planta o no la regaste. No puedes decir “ni lo uno ni lo otro”.", co: "Cuando hay grados (frío, tibio, caliente) no se aplica así: el principio trata de afirmar o negar el mismo hecho, no de medidas.", pr: "¿Se puede responder sí o no sobre el hecho?" },
      { id: "f1", x: 150, y: 366, hoja: 1, ic: "", t: "A es A", c: "#1f7a74", de: "id" },
      { id: "f2", x: 450, y: 366, hoja: 1, ic: "", t: "No: A y no A a la vez", c: "#b3261e", de: "nc" },
      { id: "f3", x: 750, y: 366, hoja: 1, ic: "", t: "O es A, o no es A", c: "#c58a12", de: "te" }
    ],
    lazos: [["lg", "id", "se apoya en la"], ["lg", "nc", "se apoya en la"], ["lg", "te", "se apoya en el"], ["id", "f1", "se resume así"], ["nc", "f2", "se resume así"], ["te", "f3", "se resume así"]]
  },
  falacias: {
    vb: [900, 460], color: "#5a4bb0",
    intro: "Las falacias son trucos: parecen buenas razones, pero no lo son. Pasa el mouse por cada una (o tócala) y mira cómo funciona el truco.",
    nodos: [
      { id: "fa", x: 450, y: 235, ic: "🎭", t: "Falacia", c: "#1d2233", def: "Un razonamiento que parece bueno, pero no lo es.", ej: "“Todos lo dicen, así que es verdad.” Suena convincente, pero no prueba nada.", co: "Equivocarse en un dato no es una falacia: es un error. La falacia está en cómo se razona.", pr: "¿Esta razón de verdad apoya lo que se concluye?" },
      { id: "ah", x: 160, y: 80, ic: "🎯", t: "Ataque personal", c: "#b3261e", def: "Se ataca a la persona en vez de discutir su argumento.", ej: "—Propongo reciclar. —No le hagan caso a Tomás: ni ordena su mochila.", co: "“Tomás, el dato que usaste está equivocado” NO es ataque personal: critica el argumento, no a la persona.", pr: "¿Cambia que la propuesta sea buena por lo que sea la persona?" },
      { id: "ga", x: 715, y: 80, ic: "🔬", t: "Generalización apresurada", c: "#c58a12", def: "Se concluye “todos” a partir de muy pocos casos.", ej: "Conocí a dos chicos de otro colegio y fueron groseros: todos son groseros.", co: "Medir la estatura de 500 personas elegidas al azar y sacar un promedio NO es apresurado: la muestra es grande.", pr: "¿Cuántos casos se miraron y cuántos se concluyen?" },
      { id: "fd", x: 450, y: 410, ic: "🚪", t: "Falso dilema", c: "#1f7a74", def: "Se presentan solo dos opciones cuando en realidad hay más.", ej: "O estudias toda la tarde o eres un flojo.", co: "“O llegas antes de las 8 o pierdes la prueba” NO es falso dilema si de verdad esas son las únicas opciones.", pr: "¿De verdad no hay otra opción? Ojo: “llueve o no llueve” no es falso dilema, porque una parte niega exactamente la otra (tercero excluido)." },
      { id: "am", x: 725, y: 390, ic: "👥", t: "Apelación a la mayoría", c: "#5a4bb0", def: "Se dice que algo es verdad o bueno porque muchos lo creen o lo hacen.", ej: "Todo el curso usa esa app, así que tiene que ser la mejor.", co: "Votar el lugar de la salida de curso es razonable: ahí decide la mayoría. No pretende probar qué es verdad.", pr: "¿Muchos lo creen… o hay evidencia?" },
      { id: "hp", x: 160, y: 390, ic: "🌾", t: "Hombre de paja", c: "#2e8b57", def: "Se deforma lo que dijo el otro para atacarlo más fácil.", ej: "—Deberíamos tener menos tarea. —Entonces quieres que nunca estudiemos.", co: "Resumir fielmente lo que dijo el otro y luego responderle NO es hombre de paja.", pr: "¿Eso fue lo que realmente dijo la otra persona?" }
    ],
    lazos: [["fa", "ah", "ataca a la persona"], ["fa", "hp", "cambia lo dicho"], ["fa", "fd", "esconde opciones"], ["fa", "ga", "mira pocos casos"], ["fa", "am", "cuenta votos"]]
  },
  silogismos: {
    vb: [900, 460], color: "#1f7a74", intro: "",
    nodos: [
      { id: "arg", x: 450, y: 56, ic: "⚖️", t: "Silogismo", c: "#1d2233", def: "Argumento con dos premisas y una conclusión que se sigue de ellas.", ej: "Todos los perros son animales. Rocky es un perro. Por lo tanto, Rocky es un animal.", co: "“Rocky es un perro. Rocky es lindo.” Son dos frases sueltas: nada se concluye de ellas.", pr: "¿Cuáles son las razones y qué se quiere demostrar?" },
      { id: "prem", x: 150, y: 210, ic: "🧱", t: "Premisas", c: "#c58a12", def: "Las dos frases que dan las razones: la mayor y la menor.", ej: "“Todos los perros son animales” y “Rocky es un perro”.", co: "“Por lo tanto, Rocky es un animal” no es premisa: es lo que se quiere demostrar.", pr: "¿En qué se apoya el argumento?" },
      { id: "conc", x: 750, y: 210, ic: "🏁", t: "Conclusión", c: "#2e8b57", def: "Lo que se sigue de las premisas. Suele empezar con “por lo tanto”.", ej: "“Por lo tanto, Rocky es un animal.”", co: "Una frase que nadie apoya con razones no es una conclusión: es solo una afirmación.", pr: "¿Sale de las premisas o apareció de la nada?" },
      { id: "vdad", x: 150, y: 400, ic: "💎", t: "Verdaderas o falsas", c: "#5a4bb0", def: "Cada frase es verdadera si dice lo que realmente es. Se revisa mirando la realidad.", ej: "“Todos los peces vuelan” es falsa.", co: "Una premisa no es “válida” ni “inválida”: eso se dice del argumento completo.", pr: "¿Esta frase dice lo que las cosas son?" },
      { id: "val", x: 600, y: 400, ic: "🔗", t: "Válido", c: "#1f7a74", def: "Si las premisas fueran verdaderas, la conclusión tendría que serlo.", ej: "Todos los peces vuelan. Un salmón es un pez. Luego, el salmón vuela. ¡Es válido, aunque la primera premisa sea falsa!", co: "Que la conclusión sea verdadera no basta para que el argumento sea válido.", pr: "Si acepto las premisas, ¿estoy obligado a aceptar la conclusión?" },
      { id: "inv", x: 805, y: 400, ic: "💔", t: "Inválido", c: "#b3261e", def: "Las premisas podrían ser verdaderas y la conclusión falsa.", ej: "Todos los patos tienen plumas. Este animal tiene plumas. Luego, es un pato. ¡Podría ser una gallina!", co: "No es inválido solo porque la conclusión sea rara: hay que mirar si se sigue.", pr: "¿Puedo imaginar un caso en que las premisas se cumplan y la conclusión no?" }
    ],
    lazos: [["arg", "prem", "parte de dos"], ["arg", "conc", "llega a una"], ["prem", "conc", "deben sostener la"], ["prem", "vdad", "pueden ser"], ["arg", "val", "puede ser"], ["arg", "inv", "o puede ser"]]
  }
};

/* ---- mapa conceptual: nodos con palabras de enlace; al pasar por un nodo se iluminan sus conexiones ---- */
function mapaSVG(m) {
  const by = Object.fromEntries(m.nodos.map(n => [n.id, n])), dim = n => n.hoja ? [n.t.length * 9.5 + 34, 40] : [Math.max(150, n.t.length * 10.3 + 74), 62];
  const borde = (n, dx, dy) => { const [w, h] = dim(n), t = Math.min((w / 2 + 6) / Math.max(Math.abs(dx), .01), (h / 2 + 6) / Math.max(Math.abs(dy), .01)); return [n.x + dx * t, n.y + dy * t]; };
  const lz = m.lazos.map(([a, b, tx], i) => {
    const A = by[a], B = by[b], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy), [x1, y1] = borde(A, dx / L, dy / L), [x2, y2] = borde(B, -dx / L, -dy / L);
    const cv = Math.abs(dx) < 5 || Math.abs(dy) < 5 ? 0 : 18, mx = (x1 + x2) / 2 - dy / L * cv, my = (y1 + y2) / 2 + dx / L * cv, tX = (x1 + x2 + 2 * mx) / 4, tY = (y1 + y2 + 2 * my) / 4, w = tx.length * 6.7 + 18;
    return `<g class="lz" data-a="${a}" data-b="${b}" style="--c:${B.c === "#1d2233" ? "#8f9be8" : B.c}"><path d="M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}" class="lz1"/><path d="M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}" class="lz2" marker-end="url(#fl)"/><rect x="${tX - w / 2}" y="${tY - 12}" width="${w}" height="24" rx="12"/><text x="${tX}" y="${tY + 4.5}" text-anchor="middle">${esc(tx)}</text></g>`;
  }).join("");
  const nd = m.nodos.map((n, i) => { const [w, h] = dim(n), c = n.c === "#1d2233" ? "#4653b8" : n.c;
    return `<g class="nd${n.hoja ? " hoja" : ""}" data-id="${n.id}" style="--c:${c};animation-delay:${i * .07}s" ${n.hoja ? "" : `role="button" tabindex="0" aria-label="${esc(n.t)}"`}><rect x="${n.x - w / 2}" y="${n.y - h / 2}" width="${w}" height="${h}" rx="${h / 2}"/>${n.ic ? `<circle cx="${n.x - w / 2 + 31}" cy="${n.y}" r="22"/><text class="ic" x="${n.x - w / 2 + 31}" y="${n.y + 8}" text-anchor="middle">${n.ic}</text>` : ""}<text class="tt" x="${n.x + (n.ic ? 23 : 0)}" y="${n.y + 6}" text-anchor="middle">${esc(n.t)}</text></g>`; }).join("");
  return `<svg viewBox="0 0 ${m.vb[0]} ${m.vb[1]}"><defs><marker id="fl" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#ffe9b0"/></marker></defs>${lz}${nd}</svg>`;
}
function ligaMapa(m, el) {
  const svg = el.querySelector(".mapa svg"), panel = el.querySelector(".det"); let fijo = "";
  const luz = id => {
    svg.classList.toggle("foco", !!id); const cerca = new Set([id]);
    svg.querySelectorAll(".lz").forEach(l => { const on = l.dataset.a === id || l.dataset.b === id; l.classList.toggle("on", on); if (on) { cerca.add(l.dataset.a); cerca.add(l.dataset.b); } });
    svg.querySelectorAll(".nd").forEach(g => { g.classList.toggle("on", cerca.has(g.dataset.id)); g.classList.toggle("yo", g.dataset.id === id); });
  };
  const ver = id => {
    const n = m.nodos.find(x => x.id === id); luz(id); if (panel.dataset.id === id) return; panel.dataset.id = id;
    panel.style.setProperty("--c", n.c === "#1d2233" ? "#4653b8" : n.c);
    panel.innerHTML = `<div class="dt"><h3>${n.ic} ${esc(n.t)}</h3><p>${esc(n.def)}</p></div>${ESCENAS[id] ? `<div class="esc-f">${ESCENAS[id]}</div>` : ""}<div class="tri"><div class="e"><b>✓ Ejemplo</b>${esc(n.ej)}</div><div class="c"><b>✗ Contraejemplo</b>${esc(n.co)}</div><div class="q"><b>🔍 Pregúntate</b>${esc(n.pr)}</div></div>`;
  };
  el.querySelectorAll(".nd:not(.hoja)").forEach(g => {
    activa(g); g.onpointerenter = e => { if (e.pointerType === "mouse") ver(g.dataset.id); }; g.onfocus = () => { if (g.matches(":focus-visible")) ver(g.dataset.id); };
    g.onclick = () => { fijo = g.dataset.id; ver(fijo); if (panel.getBoundingClientRect().bottom > innerHeight) panel.scrollIntoView({ block: "nearest" }); };
  });
  svg.onpointerleave = () => { if (panel.dataset.id) luz(fijo || panel.dataset.id); };
}
/* escenas animadas de cada falacia (se ven junto a su ficha) */
const _per = (x, y, c, extra = "") => `<g transform="translate(${x},${y})">${extra}<path d="M-20 44Q-20 12 0 12Q20 12 20 44Z" fill="${c}"/><circle r="14" fill="#f0c9a0"/><circle cx="-5" cy="-1" r="1.9" fill="#222"/><circle cx="5" cy="-1" r="1.9" fill="#222"/></g>`;
const _glo = (x, y, w, t, c = "#fff6dc", tc = "#1d1430") => `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="-17" width="${w}" height="34" rx="12" fill="${c}"/><text text-anchor="middle" y="6" font-size="15" font-weight="700" fill="${tc}">${t}</text></g>`;
const _esc = (d, t) => `<svg viewBox="0 0 420 190" role="img" aria-label="${t}">${d}</svg>`;
const ESCENAS = {
  ah: _esc(`${_per(60, 120, "#b3261e")}${_per(350, 120, "#1f7a74")}${_glo(232, 40, 150, "Su idea", "#d7f0e0")}<path d="M300 78L330 98" stroke="#d7f0e0" stroke-width="3" stroke-dasharray="4 5"/><g class="x-dardo"><path d="M84 118h34M118 118l-10-7v14Z" stroke="#ff5a4c" stroke-width="5" fill="#ff5a4c"/></g><text class="x-tarde" x="350" y="84" text-anchor="middle" font-size="26">💥</text><text class="x-tarde" x="210" y="182" text-anchor="middle" font-size="15" font-weight="700" fill="#ffe08a">El ataque pega en la persona. La idea quedó sin responder.</text>`, "El ataque va hacia la persona y no hacia su idea"),
  hp: _esc(`<g>${_glo(96, 40, 160, "“Menos tarea”", "#d7f0e0")}${_per(96, 112, "#1f7a74")}</g><text x="200" y="96" font-size="24" fill="#ffe08a">→</text><g class="x-paja"><path d="M300 60V164M256 92H344" stroke="#a8793a" stroke-width="8" stroke-linecap="round"/><path d="M276 80H324L332 134H268Z" fill="#d9a441" stroke="#7a5208" stroke-width="2"/><circle cx="300" cy="58" r="17" fill="#ecc66a" stroke="#7a5208" stroke-width="2"/><path d="M292 54l5 5M297 54l-5 5M303 54l5 5M308 54l-5 5M292 66h16" stroke="#4a3200" stroke-width="2"/><path d="M256 92l-10-6M256 92l-11 3M344 92l10-6M344 92l11 3" stroke="#ecc66a" stroke-width="3"/>${_glo(300, 22, 186, "“¡Nunca estudiar!”", "#f6d9d5")}</g><text class="x-tarde" x="210" y="184" text-anchor="middle" font-size="15" font-weight="700" fill="#ffe08a">Se pelea con un muñeco, no con lo que se dijo.</text>`, "Lo que se dijo se cambia por un muñeco de paja"),
  ga: _esc(`${Array.from({ length: 48 }, (_, i) => { const x = 36 + (i % 12) * 31.6, y = 30 + (i / 12 | 0) * 32, v = i === 17 || i === 30; return `<circle cx="${x}" cy="${y}" r="10" fill="#4a5298"/>${v ? `<circle cx="${x}" cy="${y}" r="10" fill="#ff5a4c"/><circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#ffe08a" stroke-width="3"/>` : `<circle class="x-todos" cx="${x}" cy="${y}" r="10" fill="#ff5a4c"/>`}`; }).join("")}<text x="210" y="178" text-anchor="middle" font-size="15" font-weight="700" fill="#ffe08a">Miró 2 casos… y pintó a los 48 del mismo color.</text>`, "De dos casos se concluye sobre todos"),
  am: _esc(`${Array.from({ length: 24 }, (_, i) => `<text class="x-voto" style="animation-delay:${(i * .11).toFixed(2)}s" x="${24 + (i % 8) * 28}" y="${48 + (i / 8 | 0) * 38}" font-size="23">👍</text>`).join("")}<g transform="translate(330,86)"><rect x="-54" y="-58" width="108" height="116" rx="14" fill="#0b0f2b" stroke="#ffe08a" stroke-width="2"/><text text-anchor="middle" y="-34" font-size="15" font-weight="700" fill="#fff">PRUEBAS</text><text text-anchor="middle" y="22" font-size="46" font-weight="800" fill="#ff7a6c">0</text><text text-anchor="middle" y="46" font-size="13" fill="#b4b0cc">sigue en cero</text></g><text x="210" y="178" text-anchor="middle" font-size="15" font-weight="700" fill="#ffe08a">Los votos suben. Las pruebas, no.</text>`, "Los votos aumentan, pero las pruebas siguen en cero"),
  fd: _esc(`${[[70, "Estudiar toda la tarde", ""], [163, "Ser flojo", ""], [256, "Estudiar un rato", "x-pta"], [349, "Estudiar y jugar", "x-pta"]].map(([x, t, c], i) => `<g class="${c}" style="animation-delay:${i * .25}s"><path d="M${x - 34} 128V54Q${x - 34} 20 ${x} 20Q${x + 34} 20 ${x + 34} 54V128Z" fill="${c ? "#1f7a74" : "#8f5a22"}" stroke="#ffe08a" stroke-width="3"/><circle cx="${x + 20}" cy="80" r="4" fill="#ffe08a"/>${t.length > 14 ? `<text text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff"><tspan x="${x}" y="146">${t.split(" ").slice(0, 2).join(" ")}</tspan><tspan x="${x}" y="161">${t.split(" ").slice(2).join(" ")}</tspan></text>` : `<text x="${x}" y="150" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">${t}</text>`}</g>`).join("")}<text x="210" y="183" text-anchor="middle" font-size="15" font-weight="700" fill="#ffe08a">Te mostraron dos puertas. ¡Había más!</text>`, "Aparecen más puertas que las dos ofrecidas")
};

function escuela(sec) {
  const campo = CAMPO.includes(sec), lista = campo ? CAMPO_SECC : [["inicio", "🏫 Inicio"], ...ESC_SECC];
  const cab = `<div class="kicker">${campo ? "Sin puntaje · practica cuanto quieras" : "Modo estudio"}</div><h2>${campo ? "Campo de Entrenamiento" : "Escuela de Detectives"}</h2><div class="tabs">${lista.map(([id, n]) => `<button class="${sec === id ? "on" : ""}" data-s="${id}">${n}</button>`).join("")}</div>`;
  const main = $("#main"), ligaTabs = () => main.querySelectorAll(".tabs button,[data-ir]").forEach(b => b.onclick = () => ir("e:" + (b.dataset.s || b.dataset.ir)));
  const alFinal = `<p class="mt"><button class="btn" data-ir="practica">Practicar lo aprendido →</button></p>`;
  if (sec === "inicio") {
    const txt = { capitan: ["🧊", "El mapa del capitán", "Martín va directo hacia un hielo. Ayúdalo a pensar mejor antes de decidir.", "#2c6fb0"], detector: ["⚡", "El detector de contradicciones", "Enciende la máquina y descubre qué frases no pueden ser verdaderas a la vez.", "#8a5fd0"], verdad: ["🔎", "Verdad y opinión", "Mapa conceptual y el misterio del cilindro.", "#1f7a74"], principios: ["🧩", "Los tres principios", "Mapa y tres experimentos para romperlos.", "#b3261e"], circulos: ["⭕", "El juego de los círculos", "Mueve los círculos e intenta que falle la conclusión.", "#1f7a74"], silogismos: ["⚖️", "Silogismos", "Ilumina sus partes, anímalos y arma los tuyos.", "#c58a12"], truco: ["🌉", "El truco escondido", "Escucha una conversación y descubre qué razones no sostienen nada.", "#b3463e"], falacias: ["🎭", "Falacias", "Cinco trucos al descubierto, en movimiento.", "#5a4bb0"] };
    main.innerHTML = cab + `<p class="lead muted">Elige una sala. Aquí nada cuenta para el puntaje: toca, prueba y equivócate.</p><div class="salas">${ESC_SECC.map(([id]) => `<button class="sala" data-ir="${id}" style="--c:${txt[id][3]}"><i>${txt[id][0]}</i><b>${txt[id][1]}</b><span>${txt[id][2]}</span></button>`).join("")}</div>`;
    return ligaTabs();
  }
  if (MAPAS[sec]) {
    const m = MAPAS[sec], mapa = `<div class="mapa">${mapaSVG(m)}</div><div class="det" aria-live="polite"></div>`;
    if (sec === "silogismos") main.innerHTML = cab + `<div id="ana"></div><h3 class="tsec">El mapa del silogismo</h3><p class="muted">Pasa el mouse por cada concepto (o tócalo). Fíjate: verdad y validez son cosas distintas.</p>${mapa}<div id="cuatro"></div><div class="card mt" id="lab"></div>` + alFinal;
    else main.innerHTML = cab + `<p class="muted">${esc(m.intro)}</p>${mapa}<div id="exp"></div>` + (sec === "verdad" ? `<div class="card mt"><h3>Para recordar</h3><p style="margin:0">Una <b>verdad</b> se comprueba; una <b>opinión</b> se comparte; una <b>creencia</b> se pone a prueba; una <b>percepción</b> puede estar incompleta. Y “mi verdad” no existe: lo que cambia entre personas son las percepciones y las opiniones.</p></div>` : "") + alFinal;
    ligaMapa(m, main); main.querySelector(".nd").dispatchEvent(new PointerEvent("pointerenter", { pointerType: "mouse" }));
    if (sec === "verdad") cilindro($("#exp")); if (sec === "principios") experimentos($("#exp"));
    if (sec === "silogismos") { anatomia($("#ana")); cuatroCasos($("#cuatro")); laboratorio($("#lab")); }
    return ligaTabs();
  }
  if (ACT[sec]) return actAlumno(ACT[sec], cab, ligaTabs);
  if (sec === "practica") return practica(cab, ligaTabs);
  if (sec === "dialogo") return dialogo(cab, ligaTabs);
  ir("e:inicio");
}

/* ---- experimento: una sola realidad, varias percepciones ---- */
function cilindro(el) {
  el.innerHTML = `<h3 class="tsec">🔬 Experimento: ¿quién tiene razón?</h3><div class="exper"><div id="cil"></div><div><p>Ana mira un objeto <b>desde arriba</b> y Benja lo mira <b>de frente</b>. Mueve la barra para caminar alrededor.</p><input type="range" id="ang" min="0" max="90" value="0" aria-label="Desde dónde miro: de arriba hacia el frente"><div class="ext"><span>👧 Desde arriba</span><span>De frente 👦</span></div><p class="globo" id="cilt"></p></div></div>`;
  const pinta = () => {
    const a = +$("#ang").value * Math.PI / 180, R = 62, ry = R * Math.cos(a), h = 120 * Math.sin(a), y0 = 110 - h / 2, y1 = 110 + h / 2;
    $("#cil").innerHTML = `<svg viewBox="0 0 260 220" role="img" aria-label="Objeto visto desde el ángulo elegido"><defs><linearGradient id="cG"><stop offset="0" stop-color="#ffe9a6"/><stop offset=".5" stop-color="#e3a92c"/><stop offset="1" stop-color="#7a4d08"/></linearGradient></defs><ellipse cx="130" cy="${y1}" rx="${R}" ry="${ry}" fill="url(#cG)"/><rect x="${130 - R}" y="${y0}" width="${2 * R}" height="${h}" fill="url(#cG)"/><ellipse cx="130" cy="${y0}" rx="${R}" ry="${ry}" fill="#fff0b8" stroke="#b98a1e" stroke-width="1.5"/></svg>`;
    const v = +$("#ang").value; $("#cilt").textContent = v < 8 ? "Ana dice: “¡Es un círculo!”" : v > 82 ? "Benja dice: “¡Es un rectángulo!”" : "¡Era un cilindro! Los dos vieron algo real, pero incompleto. La realidad era una sola.";
  };
  $("#ang").oninput = pinta; pinta();
}

/* ---- experimentos con los tres principios ---- */
function experimentos(el) {
  el.innerHTML = `<h3 class="tsec">🔬 Intenta romper los principios</h3><div class="tres">
    <div class="exp1" style="--c:#1f7a74"><h4>Identidad</h4><svg viewBox="0 0 220 120"><g id="xLap" transform="rotate(-14 110 62)"><rect id="xCol" x="46" y="50" width="106" height="24" fill="#e0a92e"/><path d="M46 58h106M46 66h106" stroke="#0003" stroke-width="2"/><path d="M152 50L182 62L152 74Z" fill="#efd9b4"/><path d="M174 59l8 3-8 3Z" fill="#222"/><rect x="34" y="50" width="12" height="24" fill="#e58a8a"/></g><text id="xNom" x="110" y="112" text-anchor="middle" font-size="17" font-weight="700" fill="#ffe08a">“lápiz”</text></svg><div class="bts"><button data-x="n">Llamarlo “espada”</button><button data-x="c">Pintarlo rojo</button><button data-x="r">↺</button></div><p id="xI">Intenta que el lápiz deje de ser lo que es.</p></div>
    <div class="exp1" style="--c:#d8443a"><h4>No contradicción</h4><svg viewBox="0 0 220 120" id="xLam"></svg><div class="bts"><button data-l="1" aria-pressed="false">“Está encendida”</button><button data-l="0" aria-pressed="false">“No está encendida”</button><button data-l="t">⏱ Al mismo tiempo</button></div><p id="xN">Marca una frase. Después marca las dos.</p></div>
    <div class="exp1" style="--c:#c58a12"><h4>Tercero excluido</h4><svg viewBox="0 0 220 120"><path d="M88 78h44l-7 34H95Z" fill="#a8552a"/><path d="M110 80V44M110 60Q84 58 78 34Q104 32 110 58Q112 28 140 22Q142 50 110 62" fill="#3fa35a" stroke="#1f6b38" stroke-width="2"/></svg><p style="margin:0">¿Alguien regó la planta ayer?</p><div class="bts"><button data-t="s">Sí, la regaron</button><button data-t="n">No la regaron</button><button data-t="x">Ni sí ni no</button></div><p id="xT">Elige una respuesta.</p></div></div>`;
  const q = s => el.querySelector(s); let on = [false, false], junto = true;
  el.querySelectorAll("[data-x]").forEach(b => b.onclick = () => { const k = b.dataset.x; if (k === "n") { q("#xNom").textContent = "“espada”"; q("#xI").textContent = "Le cambiaste el nombre, pero sigue siendo un lápiz: todavía escribe. El nombre cambió; la cosa, no."; } else if (k === "c") { q("#xCol").setAttribute("fill", "#d8443a"); q("#xI").textContent = "Cambió su color, pero sigue siendo el mismo lápiz. A es A."; } else { q("#xNom").textContent = "“lápiz”"; q("#xCol").setAttribute("fill", "#e0a92e"); q("#xI").textContent = "Intenta que el lápiz deje de ser lo que es."; } });
  const lampara = (x, l) => `<g transform="translate(${x},0)">${l ? '<circle cy="50" r="42" fill="#ffe08a" opacity=".3"/>' : ""}<path d="M-20 48A20 20 0 1 1 20 48Q18 60 10 70H-10Q-18 60-20 48Z" fill="${l ? "#ffe45e" : "#4a5080"}" stroke="#cfd6e2" stroke-width="2"/><rect x="-9" y="72" width="18" height="14" rx="3" fill="#8c97a8"/></g>`;
  const luz = () => {
    const dos = on[0] && on[1], choque = dos && junto;
    q("#xLam").innerHTML = choque ? `<g class="x-choque">${lampara(110, false)}<path d="M118 8L92 58H110L100 104L136 48H116L130 8Z" fill="#ff5a4c" stroke="#fff" stroke-width="2"/></g>` : dos ? lampara(62, true) + lampara(158, false) + `<text x="62" y="112" text-anchor="middle" font-size="14" fill="#ffe08a">a las 8</text><text x="158" y="112" text-anchor="middle" font-size="14" fill="#ffe08a">a las 9</text>` : on[0] || on[1] ? lampara(110, on[0]) : `<text x="110" y="70" text-anchor="middle" font-size="40">❔</text>`;
    q("#xN").textContent = choque ? "¡Imposible! No puede estar encendida y no estarlo al mismo tiempo." : dos ? "Así sí se puede: son momentos distintos. No hay contradicción." : on[0] || on[1] ? "Bien: una sola frase no choca con nada. Ahora marca también la otra." : "Marca una frase. Después marca las dos.";
    el.querySelectorAll("[data-l]").forEach(b => { const k = b.dataset.l; if (k === "t") b.textContent = junto ? "⏱ Al mismo tiempo" : "⏱ En momentos distintos"; else { const a = on[k === "1" ? 0 : 1]; b.classList.toggle("on", a); b.setAttribute("aria-pressed", a); } });
  };
  el.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { const k = b.dataset.l; if (k === "t") junto = !junto; else { const i = k === "1" ? 0 : 1; on[i] = !on[i]; } luz(); }); luz();
  el.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { const x = b.dataset.t === "x"; el.querySelectorAll("[data-t]").forEach(z => z.classList.toggle("on", z === b && !x)); if (x) { b.classList.remove("tiembla"); void b.offsetWidth; b.classList.add("tiembla"); } q("#xT").textContent = x ? "Esa respuesta no existe: o la regaron o no la regaron. No hay una tercera posibilidad." : "Puede ser verdadera o falsa, pero una de las dos primeras tiene que ser verdadera, aunque todavía no sepamos cuál."; });
}

/* ---- anatomía: cada parte se ilumina con su color y muestra su nombre ---- */
const ANATO = [
  { b: "Gatos", ok: 1, S: "gatos", M: "mamíferos", P: "seres con pelo", l: ["Todos los [M:mamíferos] [P:tienen pelo].", "Todos los [S:gatos] son [M:mamíferos].", "Todos los [S:gatos] [P:tienen pelo]."], f: "La conclusión se sigue: los gatos están dentro de los mamíferos, y los mamíferos dentro de los seres con pelo." },
  { b: "Rocky", ok: 1, S: "Rocky", M: "perros", P: "animales", l: ["Todos los [M:perros] son [P:animales].", "[S:Rocky] es un [M:perro].", "[S:Rocky] es un [P:animal]."], f: "Rocky está dentro de los perros, y los perros dentro de los animales. No hay escapatoria." },
  { b: "Contraejemplo: el pato", ok: 0, S: "este animal", M: "tienen plumas", P: "patos", l: ["Todos los [P:patos] [M:tienen plumas].", "[S:Este animal] [M:tiene plumas].", "[S:Este animal] es un [P:pato]."], f: "¡Cuidado! Este animal podría ser un pato… o una gallina. Tiene plumas, pero eso no lo mete en el grupo de los patos." }
];
const PARTES = {
  0: ["Premisa mayor", "La regla general: habla de un grupo completo.", "#f0c35a"], 1: ["Premisa menor", "El caso: conecta a alguien o algo con esa regla.", "#6db3ff"], 2: ["Conclusión", "Lo que se quiere demostrar a partir de las dos premisas.", "#6fe0a0"],
  S: ["Sujeto (S)", "De quién habla la conclusión.", "#ff8a7c"], M: ["Término medio (M)", "El puente: está en las dos premisas y desaparece en la conclusión.", "#ffd23f"], P: ["Predicado (P)", "Lo que la conclusión dice del sujeto.", "#5ee0d6"]
};
function anatomia(el) {
  let k = 0, paso = 9, tm = [];
  const linea = t => esc(t).replace(/\[([SMP]):([^\]]+)\]/g, (_, a, b) => `<span class="tr" data-p="${a}" style="--c:${PARTES[a][2]}" tabindex="0">${b}</span>`);
  const circulos = A => { const el_ = (id, cx, cy, rx, ry, y, t) => `<g class="cir" data-p="${id}" style="--c:${PARTES[id][2]}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/><text x="${cx}" y="${y}" text-anchor="middle">${esc(t)}</text></g>`;
    return `<svg viewBox="0 0 340 270" role="img" aria-label="Diagrama de círculos">${A.ok ? el_("P", 170, 135, 160, 126, 34, A.P) + el_("M", 170, 160, 122, 88, 98, A.M) + el_("S", 170, 188, 66, 38, 194, A.S) : el_("M", 170, 135, 160, 126, 34, A.M) + el_("P", 116, 150, 78, 56, 154, A.P) + `<g class="vaga">${el_("S", 236, 176, 56, 30, 181, A.S)}</g>`}</svg>`; };
  const pinta = () => {
    const A = ANATO[k];
    el.innerHTML = `<p class="muted">Pasa el mouse por cada línea y por cada palabra de color (o tócalas): se iluminan y aparece su nombre.</p><div class="anat"><div class="bts">${ANATO.map((a, i) => `<button data-e="${i}" class="${i === k ? "on" : ""}">${a.b}</button>`).join("")}<button id="play">▶ Ver animación</button></div>
      <div class="an2"><div class="lins">${A.l.map((t, i) => `<div class="lin" data-p="${i}" style="--c:${PARTES[i][2]}" tabindex="0"><em>${PARTES[i][0]}</em><p>${i === 2 ? "<small>Por lo tanto, </small>" + linea(t.replace(/^Todos/, "todos").replace(/^\[S:Este/, "[S:este")) : linea(t)}</p></div>`).join("")}</div><div class="cirs">${circulos(A)}</div></div>
      <div class="chips">${Object.entries(PARTES).map(([id, p]) => `<button data-p="${id}" style="--c:${p[2]}">${p[0]}</button>`).join("")}</div><div class="nota2" aria-live="polite" id="ntx">👆 Prueba con “${esc(A.M)}”: ¿en qué líneas aparece?</div><div class="ver ${A.ok ? "si" : "no"}"><b>${A.ok ? "✓ Válido." : "✗ Inválido."}</b> ${esc(A.f)}</div></div>`;
    const caja = el.querySelector(".anat"), nt = el.querySelector("#ntx");
    const luz = p => { caja.classList.toggle("foco", p != null); caja.dataset.f = p == null ? "" : p; caja.querySelectorAll("[data-p]").forEach(x => x.classList.toggle("on", x.dataset.p === String(p))); if (p != null) { const q = PARTES[p]; nt.style.setProperty("--c", q[2]); nt.classList.add("on"); nt.innerHTML = `<b>${q[0]}:</b> ${q[1]}`; } };
    caja.querySelectorAll("[data-p]").forEach(x => {
      x.onpointerover = e => { if (e.pointerType === "mouse") { e.stopPropagation(); luz(x.dataset.p); } }; x.onclick = e => { e.stopPropagation(); luz(x.dataset.p); }; x.onfocus = e => { e.stopPropagation(); if (x.matches(":focus-visible")) luz(x.dataset.p); };
    });
    caja.onpointerleave = e => { if (e.pointerType === "mouse") luz(null); };
    caja.querySelectorAll("[data-e]").forEach(b => b.onclick = () => { tm.forEach(clearTimeout); k = +b.dataset.e; pinta(); el.querySelector(`[data-e="${k}"]`).focus({ preventScroll: true }); });
    el.querySelector("#play").onclick = () => {
      tm.forEach(clearTimeout); tm = []; const ls = [...caja.querySelectorAll(".lin")], cs = id => caja.querySelector(`.cir[data-p="${id}"]`);
      luz(null); [...ls, ...caja.querySelectorAll(".cir"), caja.querySelector(".ver")].forEach(x => x.classList.add("oculto"));
      const orden = A.ok ? [["P", "M"], ["S"], []] : [["M", "P"], ["S"], []];
      [0, 1, 2].forEach(i => tm.push(setTimeout(() => { if (!caja.isConnected) return; ls[i].classList.remove("oculto"); orden[i].forEach(id => cs(id).classList.remove("oculto")); luz(i); if (i === 2) tm.push(setTimeout(() => { caja.querySelector(".ver").classList.remove("oculto"); luz(null); }, 1700)); }, 200 + i * 2100)));
    };
  };
  pinta();
}
function cuatroCasos(el) {
  const C = [
    [1, 1, "Todos los perros son animales. Rocky es un perro. Luego, Rocky es un animal.", "La conclusión se sigue y las premisas son verdaderas."],
    [1, 0, "Todos los peces vuelan. Un salmón es un pez. Luego, el salmón vuela.", "La forma es válida, pero no convence: la primera premisa es falsa."],
    [0, 1, "Todos los gatos son animales. Pelusa es un animal. Luego, Pelusa es un gato.", "Pelusa podría ser un gato, pero el argumento no lo prueba: también podría ser un perro."],
    [0, 0, "Todos los que nadan son peces. Los salmones son peces. Luego, los salmones nadan.", "Una premisa es falsa (los delfines nadan y no son peces) y además la conclusión no se sigue de ellas."]];
  let v = 1, p = 1;
  const pinta = () => { const c = C.find(x => x[0] === v && x[1] === p);
    el.innerHTML = `<h3 class="tsec">Dos interruptores: validez y verdad</h3><p class="muted">Muévelos por separado. Descubre los cuatro casos posibles.</p><div class="cuatro"><div class="sws"><button data-w="v" aria-pressed="${!!v}" class="sw ${v ? "on" : ""}"><i></i><span>¿La conclusión se sigue?<b>${v ? "Válido" : "Inválido"}</b></span></button><button data-w="p" aria-pressed="${!!p}" class="sw ${p ? "on" : ""}"><i></i><span>¿Las premisas son verdaderas?<b>${p ? "Verdaderas" : "Alguna es falsa"}</b></span></button></div><div class="caso ${v && p ? "si" : "no"}" aria-live="polite"><p class="serif">${c[2]}</p><p><b>${v && p ? "✓ ¡Buen argumento!" : "✗ No convence."}</b> ${c[3]}</p></div></div>`;
    el.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { b.dataset.w === "v" ? v = 1 - v : p = 1 - p; pinta(); el.querySelector(`[data-w="${b.dataset.w}"]`).focus({ preventScroll: true }); }); };
  pinta();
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
/* dificultad (campo n de practica.js) y temas: [clave, ícono, nombre, color, sala de la Escuela para repasar] */
const DIFIC = [["Fácil", "Reconocer", "Una idea a la vez, para empezar.", "#2e9d6a"], ["Medio", "Comparar", "Casos que se parecen y hay que distinguir.", "#c58a12"], ["Difícil", "Pensar dos veces", "La primera respuesta puede engañar.", "#b3463e"]];
const ENT_TEMAS = [["verdad", "🔎", "Verdad, opinión y creencia", "#1f7a74"], ["principios", "🧩", "Principios", "#8a5fd0"], ["silogismos", "⚖️", "Silogismos", "#c58a12"], ["falacias", "🎭", "Falacias", "#b3463e"], ["mezcla", "🌀", "Mezcla de todo", "#2c6fb0"]];
const ENT_N = 6, _vistas = new Set(); let _dif = 1, _racha = 0, _entDe = null;
const entMejor = (t, d) => ((S.ent || {})[t] || [])[d - 1];
/* elige primero las preguntas que no han salido en esta visita */
function entRonda(t, d) {
  const de = (t === "mezcla" ? Object.values(PRACTICA).flat() : PRACTICA[t]).filter(x => x.n === d); let nue = shuffle(de.filter(x => !_vistas.has(x)));
  if (nue.length < ENT_N) { const ya = shuffle(de.filter(x => _vistas.has(x))).slice(0, ENT_N - nue.length); de.forEach(x => _vistas.delete(x)); nue = [...nue, ...ya]; }
  nue = nue.slice(0, ENT_N); nue.forEach(x => _vistas.add(x)); return shuffle(nue);
}
function practica(cab, ligaTabs) {
  const main = $("#main"); if (_entDe !== S.alias) { _entDe = S.alias; _dif = 1; _racha = 0; _vistas.clear(); } /* otro alumno en el mismo computador */
  const menu = foco => {
    main.innerHTML = cab + `<h3 class="ent-h">1. Elige la dificultad</h3><div class="difs" role="group" aria-label="Dificultad">${DIFIC.map((x, k) => `<button class="dif ${_dif === k + 1 ? "on" : ""}" data-d="${k + 1}" aria-pressed="${_dif === k + 1}" style="--c:${x[3]}"><i aria-hidden="true">${"<u></u>".repeat(k + 1)}</i><b>${x[0]}</b><span><strong>${x[1]}.</strong> ${x[2]}</span></button>`).join("")}</div>
      <h3 class="ent-h">2. Elige el tema</h3><div class="temas">${ENT_TEMAS.map(([k, ic, n, c]) => { const m = entMejor(k, _dif); return `<button class="tema" data-t="${k}" style="--c:${c}"><i aria-hidden="true">${ic}</i><b>${n}</b><span>${m == null ? "Sin practicar" : `Mejor ronda: ${m} de ${ENT_N}`}</span></button>`; }).join("")}</div>
      <p class="muted">Cada ronda trae ${ENT_N} casos, sin puntos. Antes de responder, di si lo <b>sabes</b>, lo <b>crees</b> o estás <b>adivinando</b>: conocer lo que uno sabe y lo que no sabe también es pensar bien.</p>`;
    ligaTabs(); main.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { _dif = +b.dataset.d; const y = scrollY; menu(`[data-d="${_dif}"]`); scrollTo(0, y); });
    main.querySelectorAll("[data-t]").forEach(b => b.onclick = () => ronda(b.dataset.t)); if (foco) main.querySelector(foco).focus({ preventScroll: true });
  };
  const ronda = tema => {
    const pool = entRonda(tema, _dif), dif = _dif, T = ENT_TEMAS.find(x => x[0] === tema), D = DIFIC[dif - 1], sello = `<div class="ent-s" style="--c:${D[3]}">${D[0]} · ${T[2]}</div>`;
    let n = 0; const reg = [];
    const balance = () => {
      const de = i => reg.filter(r => r.c === i), bien = l => l.filter(r => r.ok).length, sab = de(0), adi = de(2);
      const msg = sab.length && bien(sab) < sab.length ? "Hubo cosas que dabas por sabidas y no lo eran. Le pasa a todo el mundo: por eso conviene preguntarse “¿qué razones tengo?”."
        : sab.length ? "Cuando dijiste “lo sé”, lo sabías de verdad. ¡Eso es conocer tus razones!"
        : bien(adi) + bien(de(1)) >= ENT_N - 1 ? "Sabes más de lo que crees. La próxima vez, busca la razón y atrévete a decir “lo sé”." : "Reconocer que uno no sabe es el primer paso para aprender. Repasa el mapa y vuelve.";
      return `<table>${CERTEZA.map((c, i) => de(i).length ? `<tr><td>${c[1]}</td><td><b>${bien(de(i))} de ${de(i).length}</b> a la primera</td></tr>` : "").join("")}</table><p>${msg}</p>`;
    };
    const paso = () => {
      if (n >= pool.length) {
        suena("fin"); const tot = reg.filter(r => r.ok).length, sube = tot >= ENT_N - 1 && dif < 3, baja = tot <= ENT_N / 2 && dif > 1, sala = tema !== "mezcla" && tot <= ENT_N / 2;
        S.ent = S.ent || {}; const m = S.ent[tema] = S.ent[tema] || [null, null, null]; m[dif - 1] = Math.max(m[dif - 1] || 0, tot); save();
        const otra = d => `<button class="btn ${(d === dif) === !(sube || baja) ? "" : "alt"}" data-otra="${d}">${d === dif ? "Otra ronda" : (d > dif ? "Subir a " : "Probar en ") + DIFIC[d - 1][0]}</button>`;
        main.innerHTML = cab + `<div class="card">${sello}<h3 class="mt">${tot} de ${pool.length} a la primera</h3><p>${sube ? "Dominas esta dificultad. Puedes subir a la siguiente." : tot >= ENT_N - 1 ? "Dominas la dificultad más alta de este tema." : baja ? "Esta dificultad todavía cuesta. Afírmate en la anterior y vuelve." : "Vas bien. Otra ronda te ayudará a afirmarlo."}</p>${balance()}<p class="ent-b">${sube ? otra(dif + 1) : ""}${baja ? otra(dif - 1) : ""}${otra(dif)}${sala ? `<button class="btn alt" data-ir="${tema}">Repasar en la Escuela</button>` : ""}<button class="btn alt" id="camb">Cambiar tema o dificultad</button></p></div>`;
        ligaTabs(); main.querySelectorAll("[data-otra]").forEach(b => b.onclick = () => { _dif = +b.dataset.otra; ronda(tema); }); $("#camb").onclick = () => { menu(); window.scrollTo(0, 0); }; window.scrollTo(0, 0); return;
      }
      let cert = null;
      main.innerHTML = cab + `<div class="card">${sello}${_racha >= 2 ? `<div class="racha">🔥 ${_racha} seguidas a la primera</div>` : ""}<div id="q"></div><div class="cert" id="cert"><b>Antes de responder: ¿lo sabes, lo crees o adivinas?</b><div class="opts">${CERTEZA.map((c, i) => `<button class="opt" data-c="${i}">${c[1]}</button>`).join("")}</div></div></div>`; ligaTabs();
      const k = n, q = $("#q");
      pregunta(pool[n], { el: q, num: k + 1, total: pool.length, dots: "", puntos: false, fin: (g, ok, att) => { const bien = ok && att === 0; reg.push({ c: cert, ok: bien }); _racha = bien ? _racha + 1 : 0; if (_racha > (S.racha || 0)) { S.racha = _racha; save(); } }, sigTxt: k + 1 < pool.length ? "Siguiente →" : "Ver mi resultado", sig: () => { n++; paso(); } });
      q.classList.add("espera"); q.inert = true;
      $("#cert").querySelectorAll("[data-c]").forEach(c => c.onclick = () => { cert = +c.dataset.c; $("#cert").remove(); q.inert = false; q.classList.remove("espera"); const f = q.querySelector("button:not(:disabled),[tabindex]"); if (f) f.focus({ preventScroll: true }); });
    };
    paso();
  };
  menu();
}
