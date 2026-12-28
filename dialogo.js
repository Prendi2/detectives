/* ============================================================
   MESA DE DIÁLOGO · preguntas abiertas (sin puntaje ni respuesta correcta)
   Recorrido: tomo posición → doy una razón → escucho una objeción → la mantengo, matizo o cambio.
   Lo que escribe el alumno queda en su computador y sale en su informe.
   Para cambiar o agregar preguntas, edita solo DIALOGOS.
   ============================================================ */
const DIALOGOS = [
  { id: "d1", icono: "🎨", t: "El dibujo de tu amiga",
    caso: "Tu amiga dibujó durante una semana un retrato para regalárselo a su abuela. Te lo muestra feliz y pregunta: “¿Te gusta?”. A ti no te gusta.",
    q: "¿Qué deberías hacer?",
    pos: [
      ["Decirle lo que pienso", "Dices que hay que decir lo que uno piensa. Pero, ¿toda opinión que tengo la debo decir, en cualquier momento y de cualquier forma?"],
      ["Decirle que me encanta", "Quieres cuidarla. Pero si un día descubre que le dijiste algo que no pensabas, ¿podrá confiar en tus próximos elogios?"],
      ["Buscar algo verdadero y amable que decirle", "Parece un buen camino. Pero si ella insiste: “¿te gusta o no te gusta?”, ¿qué le respondes?"]],
    seguir: "¿Se puede ser sincero y a la vez cuidar al otro? ¿Qué es lo que hace buena a una respuesta así?" },
  { id: "d2", icono: "🗣️", t: "“Es mi opinión, respétala”",
    caso: "En clases, Ignacio dice que los de sexto son todos inmaduros. Cuando le piden razones, contesta: “Es mi opinión y se respeta”.",
    q: "¿Todas las opiniones valen lo mismo?",
    pos: [
      ["Sí, todas valen lo mismo", "Si todas valen igual, ¿vale lo mismo la opinión de quien estudió un tema que la de quien inventa? ¿Y la opinión de que nadie debe escucharte a ti?"],
      ["No, algunas están mejor pensadas", "¿Quién decide cuáles están mejor pensadas? ¿No es peligroso que alguien use eso para hacer callar a los demás?"],
      ["Todas las personas valen igual, pero no todas sus ideas", "Es una distinción importante. Pero si le criticas una idea a alguien que la quiere mucho, ¿no lo estás hiriendo a él también?"]],
    seguir: "¿Qué diferencia hay entre respetar a una persona y estar de acuerdo con ella?" },
  { id: "d3", icono: "🌍", t: "Lo que no he visto",
    caso: "Nunca has ido a la Antártica, no conociste a tu bisabuelo y no has medido la distancia a la Luna. Sin embargo, dirías que sabes varias cosas sobre los tres.",
    q: "¿Puedes saber algo que no has comprobado tú mismo?",
    pos: [
      ["Sí, si confío en quien me lo cuenta", "¿Y cómo distingues a alguien en quien conviene confiar de alguien que solo suena convincente?"],
      ["No, eso es solo creer", "Entonces, ¿tampoco sabes qué día naciste? ¿Cuántas cosas te quedarían si borraras todo lo que te contaron otros?"],
      ["Depende de las razones que tenga para confiar", "Suena razonable. ¿Qué razones te bastarían? Nombra una buena y una mala."]],
    seguir: "Confiar en otros, ¿es una debilidad del conocimiento o una de sus mejores herramientas?" },
  { id: "d4", icono: "🤐", t: "El secreto",
    caso: "Tu mejor amigo te contó, en secreto, que él rompió el proyector. El profesor va a castigar a otro compañero que no hizo nada, y te pregunta si sabes algo.",
    q: "¿Qué deberías hacer?",
    pos: [
      ["Decir la verdad al profesor", "Prometiste guardar el secreto. ¿Una promesa deja de valer cuando se vuelve incómoda? ¿Hay algo que harías antes de hablar?"],
      ["Guardar el secreto", "Un inocente será castigado y tú lo sabes. ¿Callar es lo mismo que no hacer nada?"],
      ["Hablar primero con mi amigo", "¿Y si tu amigo se niega a hablar y el castigo es mañana?"]],
    seguir: "¿Qué pesa más aquí: la lealtad, la verdad o la justicia? ¿De verdad chocan entre ellas?" }
];
const DIAL_FIN = ["Mantengo mi posición", "La mantengo, pero la matizo", "Cambié de posición"];
const dialogoHecho = d => { const x = S && S.dial && S.dial[d.id]; return !!(x && x.fin != null && (x.cierre || "").trim()); };
const dialogosHechos = () => DIALOGOS.filter(dialogoHecho).length;
const lineasDialogo = d => { const x = S.dial[d.id]; return [["Pregunta", d.q], ["Mi posición", d.pos[x.pos][0]], ["Mi razón", x.razon], ["Objeción", d.pos[x.pos][1]], ["Después de pensarlo", DIAL_FIN[x.fin]], ["Por qué", x.cierre]]; };
const dialogosHTML = () => { const h = DIALOGOS.filter(dialogoHecho); return h.length ? `<h3 class="mt">💬 Mesa de diálogo</h3>` + h.map(d => `<div class="inf"><b>${esc(d.t)}</b>${lineasDialogo(d).map(([a, b]) => `<br><span class="muted">${a}:</span> ${esc(b)}`).join("")}</div>`).join("") : ""; };
const dialogosTexto = () => DIALOGOS.filter(dialogoHecho).map(d => "Mesa de diálogo: " + d.t + "\n" + lineasDialogo(d).map(([a, b]) => a + ": " + b).join("\n"));

function dialogo(cab, ligaTabs) {
  S.dial = S.dial || {};
  const main = $("#main");
  const lista = () => {
    main.innerHTML = cab + `<p class="muted">Aquí no hay respuesta correcta ni puntos, pero no da lo mismo qué digas: importan tus <b>razones</b>. Toma una posición, escucha una objeción y decide si la mantienes. Cambiar de opinión por una buena razón también es ganar.</p>
      <div class="grid g2 mt">${DIALOGOS.map(d => `<button class="card dlg" data-d="${d.id}"><span class="di">${d.icono}</span><b class="serif">${esc(d.t)}</b><span class="muted">${esc(d.q)}</span>${dialogoHecho(d) ? '<span class="pill">✓ terminado</span>' : S.dial[d.id] ? '<span class="pill">en curso</span>' : ""}</button>`).join("")}</div>`;
    ligaTabs(); main.querySelectorAll("[data-d]").forEach(b => b.onclick = () => mesa(DIALOGOS.find(d => d.id === b.dataset.d)));
  };
  const mesa = d => {
    const x = S.dial[d.id] = S.dial[d.id] || {}, largo = t => (t || "").trim().length >= 15;
    main.innerHTML = cab + `<p><button class="linkb" id="vl">← Todas las preguntas</button></p><div class="card">
      <h3>${d.icono} ${esc(d.t)}</h3><div class="ctx">${esc(d.caso)}</div>
      <div class="qtext">1. ${esc(d.q)}</div><div class="opts col">${d.pos.map((p, i) => `<button class="opt ${x.pos === i ? "sel" : ""}" data-p="${i}" aria-pressed="${x.pos === i}">${esc(p[0])}</button>`).join("")}</div>
      ${x.pos == null ? "" : `<div class="qtext mt">2. ¿Por qué? Da una razón.</div><textarea class="field" id="rz" maxlength="400" aria-label="Mi razón" placeholder="Pienso esto porque…">${esc(x.razon || "")}</textarea>
        ${x.obj ? "" : `<p><button class="btn sm" id="ob" ${largo(x.razon) ? "" : "disabled"}>Escuchar una objeción →</button></p>`}`}
      ${x.pos != null && x.obj ? `<div class="objecion"><b>💬 Alguien en la mesa te pregunta:</b><br>${esc(d.pos[x.pos][1])}</div>
        <div class="qtext">3. Después de pensarlo…</div><div class="opts">${DIAL_FIN.map((f, i) => `<button class="opt ${x.fin === i ? "sel" : ""}" data-f="${i}" aria-pressed="${x.fin === i}">${f}</button>`).join("")}</div>
        ${x.fin == null ? "" : `<div class="qtext mt">4. ¿Qué le responderías?</div><textarea class="field" id="ci" maxlength="400" aria-label="Mi respuesta a la objeción" placeholder="Le respondería que…">${esc(x.cierre || "")}</textarea><p><button class="btn sm" id="fin" ${largo(x.cierre) ? "" : "disabled"}>Terminar</button></p>`}` : ""}</div>`;
    ligaTabs(); $("#vl").onclick = lista;
    const repinta = foco => { save(); const y = scrollY; mesa(d); scrollTo(0, y); const e = foco && $(foco); if (e) { e.focus({ preventScroll: true }); if (e.getBoundingClientRect().bottom > innerHeight) e.scrollIntoView({ block: "center" }); } };
    main.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { const i = +b.dataset.p; if (x.pos !== i) { x.pos = i; delete x.obj; delete x.fin; } repinta("#rz"); });
    main.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { x.fin = +b.dataset.f; repinta("#ci"); });
    const rz = $("#rz"), ci = $("#ci");
    if (rz) rz.oninput = () => { x.razon = rz.value; save(); if ($("#ob")) $("#ob").disabled = !largo(x.razon); };
    if ($("#ob")) $("#ob").onclick = () => { x.obj = 1; repinta("[data-f]"); };
    if (ci) ci.oninput = () => { x.cierre = ci.value; save(); $("#fin").disabled = !largo(x.cierre); };
    if ($("#fin")) $("#fin").onclick = () => {
      suena("fin");
      main.innerHTML = cab + `<div class="card"><div class="sello ok">Buen diálogo</div><h3 class="mt">${esc(DIAL_FIN[x.fin])}</h3><p>Para seguir pensando con tu curso o en tu casa: <b>${esc(d.seguir)}</b></p><p><button class="btn" id="ot">Otra pregunta</button> <button class="btn alt" id="vi">Ver mi informe</button></p></div>`;
      ligaTabs(); $("#ot").onclick = lista; $("#vi").onclick = () => ir("informe"); window.scrollTo(0, 0);
    };
  };
  lista();
}
