/* ============================================================
   MÚSICA · pieza independiente
   Pistas originales de la app (sin derechos de terceros) en musica/*.aac.
   Solo necesita su <script> después de motor.js y antes de render():
   agrega sola el botón "♪ Música" en la barra de arriba y sus estilos.
   El botón de efectos (#son, de motor.js) se maneja desde el mismo panel.
   La elección vive solo en esta pestaña, igual que el resto del avance.
   Durante las misiones baja el volumen; en el panel del profesor calla.
   ============================================================ */
const Musica = (() => {
  const LISTA = [
    { id: "ciudad", n: "La ciudad de noche", d: "Jazz de cine negro: contrabajo, vibráfono y trompeta.", bpm: 96, compases: 16 },
    { id: "persecucion", n: "Persecución en los tejados", d: "Rápida, de agente secreto: guitarra, tambores y bronces.", bpm: 152, compases: 24 },
    { id: "pistas", n: "Buscando pistas", d: "Tranquila y misteriosa, con un reloj. La mejor para concentrarse.", bpm: 76, compases: 12 },
    { id: "beatboxer", n: "El detective beatboxer", d: "Se quedó sin banda… y resolvió el caso con la boca.", bpm: 94, compases: 16 },
    { id: "interrogatorio", n: "Interrogatorio en beatbox", d: "La banda pregunta y el sospechoso responde en beatbox.", bpm: 108, compases: 16 }
  ];
  const MARGEN = .3, SK = "dv7_musica"; /* cada archivo trae .3 s de margen a cada lado para que el bucle no se note */
  const info = id => LISTA.find(x => x.id === id), largo = p => p.compases * 240 / p.bpm;
  let est = { id: null, vol: .5 }, ctx = null, gan = null, fuente = null, cache = {}, turno = 0, sonando = null, factor = 1;
  try { est = Object.assign(est, JSON.parse(sessionStorage.getItem(SK))); } catch (e) { }
  if (!info(est.id)) est.id = null;
  const guarda = () => { try { sessionStorage.setItem(SK, JSON.stringify(est)); } catch (e) { } };
  const nivel = () => { if (gan) gan.gain.setTargetAtTime(document.hidden ? 0 : est.vol * est.vol * factor, ctx.currentTime, .15); };
  const parar = () => { if (fuente) { fuente._g.gain.setTargetAtTime(0, ctx.currentTime, .12); try { fuente.stop(ctx.currentTime + .8); } catch (e) { } fuente = null; } sonando = null; };
  async function sonar() {
    const id = est.id, yo = ++turno;
    if (!id) return parar();
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); gan = ctx.createGain(); gan.gain.value = 0; gan.connect(ctx.destination); }
    if (ctx.state === "suspended") ctx.resume();
    if (sonando === id) return nivel();
    parar();
    if (cache.id !== id) {
      const r = await fetch("musica/" + id + ".aac"); if (!r.ok) throw new Error("sin pista");
      const a = await r.arrayBuffer(), b = await new Promise((ok, mal) => ctx.decodeAudioData(a, ok, mal));
      if (yo !== turno) return;
      cache = { id, b };
    }
    const g = ctx.createGain(); g.connect(gan);
    fuente = ctx.createBufferSource(); fuente.buffer = cache.b; fuente.loop = true; fuente.loopStart = MARGEN; fuente.loopEnd = MARGEN + largo(info(id));
    fuente._g = g; fuente.connect(g); fuente.start(0, MARGEN); sonando = id; nivel();
  }
  function panel() {
    if (document.querySelector(".mus-f")) return;
    const f = document.createElement("div"); f.className = "mus-f";
    f.innerHTML = `<div class="mus-p" role="dialog" aria-modal="true" aria-label="Música"><h2>Elige tu música</h2><div class="mus-l"></div>
      <label class="mus-v">Volumen <input type="range" min="0" max="100" value="${Math.round(est.vol * 100)}"></label>
      ${document.getElementById("son") ? `<label class="mus-e"><input type="checkbox"${sonidoOn() ? " checked" : ""}> Efectos de sonido al responder</label>` : ""}
      <p class="mus-m" aria-live="polite"></p><p class="mus-n">En las misiones con puntaje la música baja sola, para que puedas pensar.</p><button class="btn" data-ok>Listo</button></div>`;
    const l = f.querySelector(".mus-l"), m = f.querySelector(".mus-m");
    const cierra = () => { document.removeEventListener("keydown", tecla); f.remove(); boton(); const b = document.getElementById("mus"); if (b) b.focus(); };
    const tecla = e => { if (e.key === "Escape") cierra(); };
    const pinta = () => {
      l.innerHTML = LISTA.concat({ id: "", n: "Sin música", d: "Silencio total." }).map(p => { const on = (est.id || "") === p.id; return `<button class="mus-t${on ? " on" : ""}" data-id="${p.id}" aria-pressed="${on}"><i aria-hidden="true">${!p.id ? "✕" : on ? "♫" : "▶"}</i><span><b>${p.n}</b><small>${p.d}</small></span></button>`; }).join("");
      l.querySelectorAll("button").forEach(b => b.onclick = async () => {
        const id = b.dataset.id || null; est.id = id; guarda(); pinta(); const s = l.querySelector(".on"); if (s) s.focus();
        m.textContent = id ? "Cargando la música…" : "Música apagada.";
        try { await sonar(); if (est.id === id && id) m.textContent = "Suena: " + info(id).n; } catch (e) { if (est.id === id) m.textContent = "No se pudo cargar la música. Revisa la conexión."; }
      });
    };
    pinta(); f.querySelector(".mus-v input").oninput = e => { est.vol = e.target.value / 100; guarda(); nivel(); };
    const ef = f.querySelector(".mus-e input"); if (ef) ef.onchange = () => { const b = document.getElementById("son"); if (b && sonidoOn() !== ef.checked) b.click(); };
    f.querySelector("[data-ok]").onclick = cierra; f.onclick = e => { if (e.target === f) cierra(); };
    document.addEventListener("keydown", tecla); document.body.appendChild(f); const s = l.querySelector(".on"); if (s) s.focus();
  }
  function boton() {
    const prof = location.hash === "#profesor", v = S && S.view || "";
    factor = prof ? 0 : v.startsWith("p:") ? .22 : 1; nivel();
    const t = document.querySelector(".top .yo"); if (prof || !t) return;
    let b = document.getElementById("mus");
    if (!b) { b = document.createElement("button"); b.id = "mus"; b.title = "Elegir música"; b.setAttribute("aria-label", "Elegir música"); b.onclick = panel; t.before(b); }
    b.className = est.id ? "on" : ""; b.innerHTML = `♪<span> Música</span>`;
  }
  const css = document.createElement("style");
  css.textContent = `#mus{background:rgba(240,195,90,.12);border:1px solid rgba(240,195,90,.55);color:#ffe08a;border-radius:999px;padding:6px 14px;font-weight:700;font-size:.9rem;white-space:nowrap}#mus.on{background:linear-gradient(#f0c35a,#c58a12);color:#1b1300}#mus:hover{filter:brightness(1.15)}
  .mus-f{position:fixed;inset:0;z-index:60;background:rgba(3,5,16,.78);display:flex;padding:12px;overflow:auto}.mus-p{margin:auto;width:min(540px,100%);background:linear-gradient(#161b45,#0b0f2a);border:1px solid rgba(240,195,90,.55);border-radius:18px;padding:18px 22px;color:#ece3cf;box-shadow:0 24px 60px #000}
  .mus-p h2{color:#ffe08a;margin:0 0 10px;font-size:1.5rem}.mus-l{display:grid;gap:7px}.mus-t{display:flex;gap:13px;align-items:center;text-align:left;background:rgba(5,8,24,.6);border:1px solid #3b4175;border-radius:12px;color:#ece3cf;padding:8px 12px;font-size:1rem}
  .mus-t:hover,.mus-t:focus-visible{border-color:#f0c35a;outline:0}.mus-t.on{border-color:#f0c35a;background:linear-gradient(90deg,rgba(240,195,90,.28),rgba(240,195,90,.06))}.mus-t i{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid #c58a12;color:#ffe08a;display:grid;place-items:center;font-style:normal}.mus-t.on i{background:#f0c35a;color:#1b1300}
  .mus-t b{display:block;font-family:Georgia,serif}.mus-t small{color:#b4b0cc;font-size:.84rem}.mus-v{display:flex;align-items:center;gap:14px;margin:12px 0 0}.mus-v input{flex:1;accent-color:#f0c35a}#son{display:none}.mus-e{display:flex;align-items:center;gap:10px;margin:10px 0 0;cursor:pointer}.mus-e input{width:18px;height:18px;accent-color:#f0c35a}.mus-m,.mus-n{margin:6px 0;font-size:.88rem;color:#b4b0cc}.mus-m{min-height:1.4em;color:#ffe08a}
  @media (max-width:640px){#mus span{display:none}#mus{padding:6px 11px}}@media print{.mus-f{display:none}}`;
  document.head.appendChild(css);
  const antes = render; render = function () { antes(); boton(); };   /* cada pantalla nueva repone el botón */
  document.addEventListener("visibilitychange", nivel);
  document.addEventListener("click", () => { if (est.id && !sonando) sonar().catch(() => { }); }, { once: true });
  return { estado: () => ({ id: est.id, sonando, factor, ctx: ctx && ctx.state }), LISTA };
})();
