/* ============================================================
   INTERACTIVOS DE LA ESCUELA · base común de El mapa del capitán y El detector
   Cada interactivo se registra en ACT con:
     t título · ic ícono · sk clave de esta pestaña · pasos [{ t, ic }] · nuevo(q) estado inicial
     listo(E, i) paso terminado · dib() dibujo · pinta(raiz, E) · panel(raiz, E, clase, cambia)
     revela(E) muestra una cosa · puede(E) queda algo por revelar
   Dos usos con el mismo contenido: alumno ("e:<id>", sin puntaje, no toca S.pts ni los códigos)
   y Modo Clase ("#clase" o "#clase=<id>", sin iniciar sesión, para proyectar).
   ============================================================ */
const ACT = {};
const actDe = (A, q) => {
  if (A._al && A._al.q === q) return A._al;
  try { A._al = JSON.parse(sessionStorage.getItem(A.sk)); } catch (e) { A._al = null; }
  return A._al = A._al && A._al.q === q ? A._al : A.nuevo(q);
};
const actGuarda = (A, E) => { if (E === A._al) try { sessionStorage.setItem(A.sk, JSON.stringify(E)); } catch (e) { } };
const actOlvida = () => Object.values(ACT).forEach(A => { A._al = null; try { sessionStorage.removeItem(A.sk); } catch (e) { } });
const actMueve = (A, E, d) => { E.paso = Math.max(0, Math.min(A.pasos.length - 1, E.paso + d)); E.sel = null; E.aviso = null; };
const actPasos = (A, E) => `<div class="cp-pasos" role="tablist" aria-label="Pasos">${A.pasos.map((p, k) => `<button role="tab" data-p="${k}" aria-selected="${k === E.paso}" class="${k === E.paso ? "on" : A.listo(E, k) ? "ya" : ""}"><i aria-hidden="true">${p.ic}</i><span>${k + 1}. ${p.t}</span></button>`).join("")}</div>`;
/* cierre escrito del alumno: guarda, copia y vuelve a empezar */
function actTexto(A, E, el, cambia, pregunta) {
  const t = el.querySelector("#cpt"); if (t) t.oninput = () => { E.txt = t.value; actGuarda(A, E); const r = el.querySelector("[data-rev]"); if (r) r.disabled = t.value.trim().length < 15; };
  const c = el.querySelector("[data-cop]"); if (c) c.onclick = () => copiaTexto(`${A.t}\n${pregunta}\n${E.txt.trim()}`, "Respuesta copiada");
  const z = el.querySelector("[data-cero]"); if (z) z.onclick = () => { if (!E.txt.trim() || confirm("Se borrará tu respuesta. ¿La copiaste?")) { Object.assign(E, A.nuevo(E.q)); cambia("", true); } };
}

/* ---- alumno ---- */
function actAlumno(A, cab, ligaTabs) {
  const E = actDe(A, claveS(S)), main = $("#main");
  main.innerHTML = cab + `<div class="cp cp-al"><div class="cp-top"></div>${A.dib()}<div class="cp-panel"></div></div>`; ligaTabs();
  const raiz = main.querySelector(".cp"), cambia = (foco, arriba) => {
    raiz.querySelector(".cp-top").innerHTML = actPasos(A, E); raiz.querySelectorAll("[data-p]").forEach(b => { const k = +b.dataset.p; b.disabled = k > E.paso && !A.pasos.slice(0, k).every((_, x) => A.listo(E, x)); b.onclick = () => { actMueve(A, E, k - E.paso); cambia(`[data-p="${k}"]`); }; });
    A.pinta(raiz, E); A.panel(raiz, E, false, cambia); actGuarda(A, E);
    if (arriba) raiz.scrollIntoView({ block: "start" }); if (foco) { const f = raiz.querySelector(foco); if (f) f.focus({ preventScroll: true }); }
  };
  cambia();
}

/* ---- cronómetro ---- */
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

/* ---- Modo Clase: lo maneja el profesor, proyectado ---- */
const enClase = () => /^#clase(=|$)/.test(location.hash);
function modoClase() {
  const id = location.hash.split("=")[1], A = ACT[id] || ACT.capitan, E = A._cl = A._cl || A.nuevo("clase"), fin = A.pasos.length - 1;
  $("#root").innerHTML = `<div class="clase cp"><header class="cl-top"><select class="cl-t" id="cpAct" aria-label="Elegir actividad">${Object.entries(ACT).map(([k, x]) => `<option value="${k}" ${x === A ? "selected" : ""}>${x.ic} ${esc(x.t)}</option>`).join("")}</select><div class="cp-top"></div><button class="cl-b" id="cpFs" title="Pantalla completa (F)">⛶ Agrandar</button><button class="cl-b" id="cpX">Salir</button></header>
    <div class="cl-cuerpo"><div class="cl-izq">${A.dib()}<div class="cp-bajo"></div></div><div class="cp-panel"></div></div>
    <footer class="cl-pie"><div class="cl-reloj" role="group" aria-label="Cronómetro"><span id="cpR" role="timer"></span><button class="cl-b" id="cpGo"></button><button class="cl-b" id="cpRe" aria-label="Reiniciar el cronómetro">↺</button>${[1, 2, 3, 5].map(m => `<button class="cl-b min" data-m="${m}">${m} min</button>`).join("")}</div>
      <button class="cl-b" id="cpCe">Empezar de nuevo</button><span class="sp"></span><button class="cl-b" id="cpA">← Anterior</button><button class="btn cl-rev" id="cpV"></button><button class="cl-b" id="cpS">Siguiente →</button></footer></div>`;
  const raiz = $("#root .clase"), cambia = foco => {
    raiz.querySelector(".cp-top").innerHTML = actPasos(A, E); raiz.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { actMueve(A, E, +b.dataset.p - E.paso); cambia(); });
    A.pinta(raiz, E); A.panel(raiz, E, true, cambia);
    const v = $("#cpV"), n = A.puede(E); v.disabled = !n; v.textContent = n ? (typeof n === "string" ? n : "Revelar") : "✓ Revelado"; $("#cpA").disabled = !E.paso; $("#cpS").disabled = E.paso === fin;
    const av = raiz.querySelector(".cp-bajo .cp-fin") || raiz.querySelector(".cp-bajo .cp-fb"), tb = raiz.querySelector(".cp-t"); if (av) av.scrollIntoView({ block: "nearest" }); if (tb) tb.scrollIntoView({ block: "nearest" });
    if (typeof foco === "string" && foco) { const f = raiz.querySelector(foco); if (f) f.focus({ preventScroll: true }); }
  };
  $("#cpV").onclick = () => { A.revela(E); suena("ok"); cambia(); }; $("#cpA").onclick = () => { actMueve(A, E, -1); cambia(); }; $("#cpS").onclick = () => { actMueve(A, E, 1); cambia(); };
  $("#cpCe").onclick = () => { Object.assign(E, A.nuevo("clase")); relojPon(_reloj.min); cambia(); };
  $("#cpAct").onchange = e => { location.hash = "clase=" + e.target.value; };
  $("#cpFs").onclick = pantallaCompleta; $("#cpX").onclick = () => { relojPara(); if (document.fullscreenElement) document.exitFullscreen(); location.hash = ""; };
  $("#cpGo").onclick = relojVa; $("#cpRe").onclick = () => relojPon(_reloj.min); raiz.querySelectorAll("[data-m]").forEach(b => b.onclick = () => relojPon(+b.dataset.m));
  relojPinta(); cambia();
}
/* teclado y control remoto de presentaciones: ← → cambian de paso, R revela, F pantalla completa */
document.addEventListener("keydown", e => {
  if (!enClase() || e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === "SELECT") return;
  const id = { ArrowRight: "cpS", PageDown: "cpS", ArrowLeft: "cpA", PageUp: "cpA", r: "cpV", R: "cpV", f: "cpFs", F: "cpFs" }[e.key], b = id && document.getElementById(id);
  if (b && !b.disabled) { e.preventDefault(); b.click(); }
});
