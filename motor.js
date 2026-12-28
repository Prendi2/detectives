/* ============================================================
   7° DETECTIVES DE LA VERDAD · motor
   Sin datos personales: el alumno usa un alias. Su avance y su
   avatar salen en un código que el profesor carga en #profesor.
   El estado vive en esta pestaña (sessionStorage). Solo si el alumno lo pide, también se
   recuerda en su computador (localStorage, clave dv7_rec).
   ============================================================ */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const PZ = Object.fromEntries(PIEZAS.map(p => [p.id, p]));
const maxPieza = id => PZ[id].items.length * 3;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const toast = m => { const t = document.createElement("div"); t.className = "toast"; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 2400); };
const piezasDe = b => b.niveles.flatMap(n => n.piezas);
const maxDe = ids => ids.reduce((a, id) => a + maxPieza(id), 0);
const TODAS = PIEZAS.map(p => p.id);

/* ---- estado ---- */
const SK = "dv7_estado";
let S = null;
try { S = JSON.parse(sessionStorage.getItem(SK)); } catch (e) { }
/* ---- nube (si está activa): envía el avance del alumno a su curso ---- */
let _tSync = null;
const nubeTxt = () => !Nube.activa || !S || !S.curso || S.curso === "SC" ? "" : S.nube === "ok" ? "☁ avance enviado" : S.nube === "ocupado" ? "⚠ tu avance está ligado a otro computador: entrega tu código" : S.nube === "red" ? "⚠ sin conexión: copia tu código" : "☁ conectando…";
function sync() {
  if (!Nube.activa || !S || !S.curso || S.curso === "SC") return;
  clearTimeout(_tSync); const quien = S;
  _tSync = setTimeout(async () => { const r = await Nube.enviar({ curso: S.curso, alias: aliasLimpio(S.alias), codigo: codigo() }); if (S !== quien) return; S.nube = r.ok ? "ok" : r.error; if (r.error === "red") _tSync = setTimeout(sync, 30000); save(); const e = $("#nube"); if (e) e.textContent = nubeTxt(); }, 400);
}
const leerLS = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
const ponerLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
/* dv7_rec: detectives recordados a pedido del alumno. dv7_usados: cuántas respuestas lleva cada alias en este
   computador, para que nadie borre un avance en la nube al entrar de nuevo con el mismo nombre. */
const claveS = s => (s.curso || "SC") + "|" + aliasLimpio(s.alias);
const respondidas = pt => TODAS.reduce((a, id) => a + (pt[id] || []).length, 0);
const save = () => {
  try { sessionStorage.setItem(SK, JSON.stringify(S)); } catch (e) { }
  if (!S || !S.alias) return;
  const k = claveS(S);
  if (S.rec) { const r = leerLS("dv7_rec"); r[k] = S; ponerLS("dv7_rec", r); }
  if (S.curso && S.curso !== "SC") { const u = leerLS("dv7_usados"), n = respondidas(S.pts); if ((u[k] || 0) < n) { u[k] = n; ponerLS("dv7_usados", u); } }
};
const olvidar = k => { const r = leerLS("dv7_rec"); delete r[k]; ponerLS("dv7_rec", r); };
const pts = id => (S.pts[id] || []);
const sumP = id => pts(id).reduce((a, b) => a + b, 0);
const hecha = id => pts(id).length >= PZ[id].items.length;
const estrella = id => hecha(id) && sumP(id) / maxPieza(id) >= .6;
const totalPts = () => TODAS.reduce((a, id) => a + sumP(id), 0);
const pctTotal = () => totalPts() / maxDe(TODAS);
const rangoIdx = p => RANGOS.reduce((r, x, i) => p >= x.min ? i : r, 0);
const miRango = () => rangoIdx(pctTotal());
const nivelHecho = (n) => n.piezas.every(hecha);
const nivelAbierto = (b, k) => k === 0 || nivelHecho(b.niveles[k - 1]);
const barrioHecho = b => b.niveles.every(nivelHecho);

/* ---- código de resultado ----
   DV7-<alias>-<avatar 8 dígitos>-<puntos de cada pregunta, 0 = sin responder>-<verificador>
   El verificador protege de errores al copiar y de cambios casuales; no es una protección fuerte. */
function chk(s) { let h = 2166136261; for (const c of s + "dv7-2027") { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36).toUpperCase().padStart(4, "0").slice(-4); }
/* ---- cursos: el profesor crea un curso en su panel y entrega su código (ej. SB7A.K3F9Q) ---- */
const COLEGIOS = { SB: "San Benito", SA: "San Anselmo", SL: "San Lorenzo" };
const chkCurso = b => chk("curso-" + b).slice(0, 2);
function leerCurso(t) {
  t = (t || "").trim().toUpperCase().replace(/\s/g, "");
  if (t === "SC") return { id: "SC", nombre: "Sin curso", colegio: "" };
  const m = /^([A-Z]{2})([A-Z0-9]{1,4})\.([A-Z0-9]{3})([A-Z0-9]{2})$/.exec(t);
  if (!m || !COLEGIOS[m[1]] || chkCurso(m[1] + m[2] + m[3]) !== m[4]) return null;
  return { id: t, nombre: m[2], colegio: COLEGIOS[m[1]] };
}
const etiquetaCurso = id => { const c = leerCurso(id); return c ? (c.colegio ? c.colegio + " · " + c.nombre : c.nombre) : "Sin curso"; };
const aliasLimpio = a => a.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]/g, "").slice(0, 16);
const TOTAL_ITEMS = PIEZAS.reduce((a, p) => a + p.items.length, 0);
function itemsStr(pt) { return PIEZAS.map(p => p.items.map((_, i) => (pt[p.id] || [])[i] || 0).join("")).join(""); }
function itemsDesde(str) { const o = {}; let k = 0; for (const p of PIEZAS) { const a = []; for (let i = 0; i < p.items.length; i++) { const d = +str[k++]; if (!d) break; a.push(d); } o[p.id] = a; } return o; }
function codigo() { const c = `${aliasLimpio(S.alias)}-${S.curso || "SC"}-${S.av.join("")}-${itemsStr(S.pts)}`; return "DV7-" + c + "-" + chk(c); }
function leerCodigo(txt) {
  const m = /^DV7-([A-Za-z0-9]{1,16})-(SC|[A-Z]{2}[A-Z0-9]{1,4}\.[A-Z0-9]{5})-(\d{8})-([0-3]+)-([A-Z0-9]{4})$/.exec((txt || "").trim());
  if (!m) return { error: "formato" };
  if (m[4].length !== TOTAL_ITEMS) return { error: "el código es de otra versión de la app" };
  if (chk(`${m[1]}-${m[2]}-${m[3]}-${m[4]}`) !== m[5]) return { error: "código alterado o mal copiado" };
  if (!leerCurso(m[2])) return { error: "código de curso inválido" };
  const av = m[3].split("").map(Number);
  if (av.some((v, i) => v >= AV_MAX[i])) return { error: "avatar inválido" };
  const pt = itemsDesde(m[4]);
  if (itemsStr(pt) !== m[4]) return { error: "puntajes con saltos" };
  return { alias: m[1], curso: m[2], av, pt, code: txt.trim() };
}

/* ---- alias ---- */
const ANIM = ["Lince", "Zorro", "Halcón", "Búho", "Puma", "Cóndor", "Lobo", "Tigre", "Delfín", "Águila", "Jaguar", "Pingüino"];
const COL = ["Azul", "Rojo", "Verde", "Negro", "Plata", "Dorado", "Violeta", "Naranjo", "Celeste", "Granate"];
const aliasAzar = () => ANIM[Math.random() * ANIM.length | 0] + " " + COL[Math.random() * COL.length | 0] + " " + (10 + Math.random() * 90 | 0);

/* ---- navegación ---- */
function ir(v) { if (S.view !== v) { try { history.pushState({ v }, ""); } catch (e) { } } S.view = v; save(); render(); }
window.addEventListener("hashchange", () => render());
window.addEventListener("popstate", e => { if (S && e.state && e.state.v) { S.view = e.state.v; save(); render(); } }); /* el botón Atrás no saca al alumno de la app */
window.addEventListener("online", () => sync());
const activa = e => { e.onkeydown = k => { if (k.key === "Enter" || k.key === " ") { k.preventDefault(); e.click(); } }; }; /* uso con teclado */
function render() {
  document.body.classList.toggle("epic", location.hash !== "#profesor");
  if (location.hash === "#profesor") return profesor();
  if (window._salirPanel) window._salirPanel();
  if (!S || !S.alias) return inicio();
  const r = RANGOS[miRango()];
  $("#root").innerHTML = `<div class="top"><button class="hamb" id="tgside" aria-label="Menú">☰</button><img class="lg" src="logo-csb.png" alt="Colegio San Benito"><span class="tt" data-v="menu">La Agencia · Detectives de la Verdad</span><span class="sp"></span><span id="nube">${nubeTxt()}</span><button class="son" id="son" aria-label="Sonido" title="Sonido">${sonidoOn() ? "🔊" : "🔇"}</button>
    <div class="yo" data-v="placa" role="button" tabindex="0" aria-label="Mi placa"><div class="av">${avatarSVG(S.av, 32)}</div><div><b>${esc(S.alias)}</b><small>${esc(r.n)} · ${totalPts()} pts · ${esc(etiquetaCurso(S.curso))}</small></div></div></div><div class="app"><aside class="side" id="side">${lateral()}</aside><main id="main"></main></div>`;
  ligaLado(); document.querySelectorAll(".top [data-v]").forEach(b => { b.onclick = () => ir(b.dataset.v); activa(b); });
  $("#son").onclick = () => { const on = !sonidoOn(); ponerLS("dv7_son", { on }); $("#son").textContent = on ? "🔊" : "🔇"; suena("ok"); };
  try { if (!history.state || !history.state.v) history.replaceState({ v: S.view || "menu" }, ""); } catch (e) { }
  const tg = $("#tgside"); if (tg) tg.onclick = () => document.body.classList.toggle("sideop");
  const v = S.view || "menu";
  if (v === "menu") menu();
  else if (v === "plano") plano();
  else if (v.startsWith("b:")) barrio(v.slice(2));
  else if (v.startsWith("p:")) pieza(v.slice(2));
  else if (v === "placa") placa();
  else if (v === "informe") informe();
  else if (v.startsWith("e:")) escuela(v.slice(2));
  else menu();
  window.scrollTo(0, 0);
  /* dentro de un caso, no obligar a bajar de nuevo en cada pregunta */
  const q = $("#q"); if (q && v.startsWith("p:") && pts(v.slice(2)).length && q.getBoundingClientRect().bottom > innerHeight) ($(".libreta") || q).scrollIntoView({ block: "start" });
}

/* ---- panel lateral (siempre visible) ---- */
function ligaLado() { document.querySelectorAll("#side [data-v]").forEach(b => { b.onclick = () => { document.body.classList.remove("sideop"); ir(b.dataset.v); }; b.tabIndex = 0; b.setAttribute("role", "link"); if (b.classList.contains("on")) b.setAttribute("aria-current", "page"); activa(b); }); }
function refrescaLado() { const e = $("#side"); if (e && S) { e.innerHTML = lateral(); ligaLado(); } }
function lateral() {
  const v = S.view || "menu", r = RANGOS[miRango()], sig = RANGOS[miRango() + 1], pc = pctTotal();
  const prog = sig ? Math.min(100, Math.round((pc - r.min) / (sig.min - r.min) * 100)) : 100;
  const on = c => c ? " on" : "";
  const piezaAct = v.startsWith("p:") ? v.slice(2) : "";
  const bAct = v.startsWith("b:") ? v.slice(2) : piezaAct ? barrioDe(piezaAct).id : "";
  const esc_ = ESC_SECC.map(([id, n]) => `<a class="sub${on(v === "e:" + id)}" data-v="e:${id}">${esc(n)}</a>`).join("");
  const barrios = BARRIOS.map(b => {
    const ids = piezasDe(b), p = ids.reduce((a, id) => a + sumP(id), 0);
    const niv = b.niveles.map((n, k) => {
      const h = nivelHecho(n), ab = nivelAbierto(b, k), falta = n.piezas.find(id => !hecha(id)) || n.piezas[0];
      const act = piezaAct && n.piezas.includes(piezaAct);
      return ab ? `<a class="sub niv${on(act)}" data-v="p:${falta}"><i>${h ? "✓" : k + 1}</i>${esc(n.titulo)}</a>` : `<span class="sub niv lock"><i>🔒</i>${esc(n.titulo)}</span>`;
    }).join("");
    return `<div class="bar" style="border-left-color:${b.color}"><a class="it${on(bAct === b.id)}" data-v="b:${b.id}">${b.icono} ${esc(b.nombre)}<small>${p}/${maxDe(ids)}</small></a>${niv}</div>`;
  }).join("");
  return `<div class="rk"><div class="av">${avatarSVG(S.av, 54)}</div><div><b>${esc(S.alias)}</b><span>${esc(r.n)}</span></div>${emblema(miRango(), 40)}</div>
  <div class="barra" title="Progreso hacia ${sig ? esc(sig.n) : "el máximo rango"}"><i style="width:${prog}%"></i></div>
  <div class="rkt"><span>${totalPts()} / ${maxDe(TODAS)} pts</span><span>${sig ? "→ " + esc(sig.n) : "¡Rango máximo!"}</span></div>
  <a class="it${on(v === "menu")}" data-v="menu">🏠 Inicio</a>
  <div class="gr">Entrenamiento · sin puntaje</div>
  <a class="it${on(v === "e:inicio")}" data-v="e:inicio">🏫 Escuela de Detectives</a>${esc_}
  <div class="gr">Misiones · con puntaje</div>
  <a class="it${on(v === "plano")}" data-v="plano">🗺️ Plano de la ciudad</a>${barrios}
  <div class="gr">Mi carpeta</div>
  <a class="it${on(v === "placa")}" data-v="placa">🪪 Mi placa y avatar</a>
  <a class="it${on(v === "informe")}" data-v="informe">📋 Informe del detective</a>`;
}

/* ---- inicio ---- */
function inicio() {
  let recu = false, alias = aliasAzar(), codeMsg = "", curso = ((location.hash.match(/#curso=([A-Za-z0-9.]+)/) || [])[1] || "").toUpperCase(), cursoMsg = "";
  const nuevoDet = (al, cu, rec) => ({ alias: al.trim(), curso: cu, av: AV_DEF.slice(), pts: {}, txt: {}, ini: {}, dial: {}, rec, view: "menu" });
  const yaRecordado = cu => { const si = !!leerLS("dv7_rec")[cu + "|" + aliasLimpio(alias)]; if (si) toast("Ese detective ya está guardado aquí: usa “Continuar donde quedaste”"); return si; };
  const pinta = () => {
    $("#root").innerHTML = `<div class="center"><div class="intro"><div class="hero hs">${skyline("hi", 1200, 280)}<div class="ht"><img class="lg" src="logo-csb.png" alt="Colegio San Benito"><div class="kicker" style="margin-top:10px">Colegio San Benito · Filosofía 7°</div>
      <h1><em>7° · La Agencia</em>Detectives de la Verdad</h1>
      <p>Un buen detective no cree todo lo que escucha: busca pistas, piensa y da razones. Entra, entrénate y resuelve casos para subir de rango.</p></div></div><div class="card">
      ${Object.keys(leerLS("dv7_rec")).length ? `<h3>Continuar donde quedaste</h3><div class="recs">${Object.entries(leerLS("dv7_rec")).map(([k, s]) => `<div><button class="btn" data-rec="${esc(k)}">${esc(s.alias)} · ${respondidas(s.pts || {})}/${TOTAL_ITEMS} →</button> <button class="linkb" data-olv="${esc(k)}">olvidar en este computador</button></div>`).join("")}</div>` : ""}
      <div class="grid g2 mt"><div>
        <h3>Soy nuevo</h3>
        <label class="muted" style="font-size:.9rem">Código de tu curso (lo entrega tu profesor)</label>
        <input class="field" id="cu" maxlength="14" value="${esc(curso)}" placeholder="Ej.: SB7A.K3F9Q" autocomplete="off" style="text-transform:uppercase">
        <p style="margin:4px 0 10px;font-size:.88rem;min-height:1.3em" id="cum"></p>
        <label class="muted" style="font-size:.9rem">Tu nombre de detective (<b>no uses tu nombre real</b>)</label>
        <input class="field" id="al" maxlength="22" value="${esc(alias)}" autocomplete="off">
        <p style="margin:6px 0 12px"><button class="linkb" id="az">Inventar otro al azar</button></p>
        <p style="margin:0 0 12px;font-size:.9rem"><label><input type="checkbox" id="rec" ${recu ? "checked" : ""}> Recordar mi avance en este computador <span class="muted">(solo si es tuyo, no en el del colegio)</span></label></p>
        <button class="btn" id="go">Entrar a la Agencia →</button>
        <p style="margin:8px 0 0"><button class="linkb" id="sc">No tengo código de curso</button></p>
      </div><div>
        <h3>Ya tengo mi código</h3>
        <label class="muted" style="font-size:.9rem">Pega el código de tu carné para continuar donde quedaste</label>
        <textarea class="field" id="cd" style="min-height:70px" placeholder="DV7-…"></textarea>
        <p class="muted" style="color:var(--red);font-size:.9rem;min-height:1.3em">${esc(codeMsg)}</p>
        <button class="btn alt" id="cont">Continuar con mi código</button>
      </div></div>
      <p class="muted" style="font-size:.82rem;margin-top:16px">${Nube.activa ? "Si entras con un código de curso, tu profesor ve tu nombre de detective, tu curso y tus puntajes (nunca tu nombre real). " : "Esta app no guarda datos en internet. "}Si no marcas “Recordar mi avance”, este se borra al cerrar la pestaña: copia antes tu código desde “Mi placa”.</p>
    </div></div></div>`;
    const valida = () => { const c = leerCurso(curso); const ok = c && c.id !== "SC"; $("#cum").innerHTML = !curso ? "" : ok ? `<span style="color:var(--ok);font-weight:700">✓ ${esc(c.colegio)} · curso ${esc(c.nombre)}</span>` : '<span style="color:var(--red)">Ese código de curso no existe. Revísalo con tu profesor.</span>'; $("#go").disabled = aliasLimpio(alias).length < 3 || !ok; };
    $("#al").oninput = e => { alias = e.target.value; valida(); };
    $("#rec").onchange = e => { recu = e.target.checked; };
    document.querySelectorAll("[data-rec]").forEach(b => b.onclick = () => {
      const s = leerLS("dv7_rec")[b.dataset.rec]; if (!s) return;
      S = { ...s, view: "menu" }; save(); render(); sync();
    });
    document.querySelectorAll("[data-olv]").forEach(b => b.onclick = () => { if (confirm("Se borrará de este computador el avance de este detective. ¿Copiaste su código?")) { olvidar(b.dataset.olv); pinta(); } });
    $("#cu").oninput = e => { curso = e.target.value.toUpperCase().trim(); valida(); };
    $("#sc").onclick = () => {
      if (aliasLimpio(alias).length < 3) return toast("Escribe un nombre de detective de al menos 3 letras");
      if (yaRecordado("SC")) return;
      S = nuevoDet(alias, "SC", recu); save(); render();
    };
    valida();
    $("#az").onclick = () => { alias = aliasAzar(); pinta(); };
    $("#go").onclick = async () => {
      const cid = leerCurso(curso).id, nuevo = nuevoDet(alias, cid, recu);
      if (yaRecordado(cid)) return;
      if (leerLS("dv7_usados")[claveS(nuevo)]) { $("#cum").innerHTML = '<span style="color:var(--red)">Ese detective ya tiene avance en este curso. Si eres tú, continúa con tu código; si no, elige otro nombre.</span>'; return; }
      if (Nube.activa) {
        $("#go").disabled = true; $("#cum").textContent = "Comprobando tu curso…";
        await Nube.listo; const info = Nube.activa ? await Nube.cursoInfo(cid) : undefined;
        if (info === null) { $("#cum").innerHTML = '<span style="color:var(--red)">Ese curso no está registrado. Pídele el código a tu profesor.</span>'; $("#go").disabled = false; return; }
        S = nuevo; const r = Nube.activa ? await Nube.enviar({ curso: cid, alias: aliasLimpio(nuevo.alias), codigo: codigo() }) : { ok: false, error: "red" };
        if (r.error === "ocupado") { S = null; $("#cum").innerHTML = '<span style="color:var(--red)">Ese nombre de detective ya está en uso en tu curso. Elige otro (puedes inventar uno al azar).</span>'; $("#go").disabled = false; return; }
        S.nube = r.ok ? "ok" : r.error;
      } else S = nuevo;
      save(); render();
    };
    $("#cont").onclick = () => {
      const r = leerCodigo($("#cd").value);
      if (r.error) { codeMsg = "Ese código no sirve: " + r.error + "."; pinta(); return; }
      const previo = leerLS("dv7_usados")[r.curso + "|" + r.alias] || 0;
      if (previo > respondidas(r.pt) && !confirm(`Ese código es antiguo: tiene ${respondidas(r.pt)} respuestas y en este computador ya llevabas ${previo}. Si sigues, perderás las más nuevas. ¿Continuar igual?`)) return;
      S = { ...nuevoDet(r.alias, r.curso, recu), av: r.av, pts: r.pt }; PIEZAS.forEach(p => { if (pts(p.id).length) S.ini[p.id] = 1; }); save(); render(); sync();
    };
  };
  pinta();
}

/* ---- menú de la Agencia ---- */
function menu() {
  const hechas = TODAS.filter(hecha).length;
  $("#main").innerHTML = `<div class="hero">${skyline("hm", 1200, 300)}<div class="ht"><div class="kicker">La Agencia · Detectives de la Verdad</div><h1><em>Bienvenido, detective</em>${esc(S.alias)}</h1>
    <p>Entrénate en la Escuela, resuelve casos en la ciudad y sube de rango hasta Detective Jefe.</p>
    <div class="hrk">${emblema(miRango(), 46)}<div><b>${esc(RANGOS[miRango()].n)}</b><span>${totalPts()} / ${maxDe(TODAS)} puntos · ${hechas} de ${TODAS.length} expedientes</span></div></div></div></div>
  <p class="muted" style="margin:16px 0 0">Elige cómo quieres trabajar hoy. En la Escuela practicas sin puntaje; en las Misiones resuelves casos que suman puntos.</p>
  <div class="tiles mt">
    <button class="tile" data-v="e:inicio"><span class="ic">🏫</span><span class="tag pill">Sin puntaje</span><b>Escuela de Detectives</b><span class="s">Entrenamiento: mapas interactivos, ejemplos y contraejemplos, laboratorio de silogismos y práctica libre.</span></button>
    <button class="tile" data-v="plano"><span class="ic">🗺️</span><span class="tag pill" style="background:var(--redsoft);color:var(--red)">Con puntaje</span><b>Plano de la ciudad</b><span class="s">Misiones por barrio, en 3 niveles. Cada nivel desbloquea el siguiente. ${hechas} de ${TODAS.length} expedientes cerrados.</span></button>
    <button class="tile" data-v="placa"><span class="ic">🪪</span><b>Mi placa</b><span class="s">Tu avatar, tu rango (${esc(RANGOS[miRango()].n)}), tus insignias y tu código para el profesor.</span></button>
    <button class="tile" data-v="informe"><span class="ic">📋</span><b>Informe del detective</b><span class="s">Tus resultados por barrio y tus informes escritos, listos para mostrar o imprimir.</span></button>
  </div>
  <p class="mt"><button class="linkb" id="salir">Salir y borrar todo mi avance de este computador</button></p>`;
  document.querySelectorAll("#main [data-v]").forEach(b => b.onclick = () => ir(b.dataset.v));
  $("#salir").onclick = () => { if (confirm("Se borrará tu avance en este computador, con tus textos escritos. ¿Copiaste tu código? ¿Salir igual?")) { olvidar(claveS(S)); clearTimeout(_tSync); S = null; sessionStorage.removeItem(SK); render(); } };
}

/* ---- plano de la ciudad ---- */
function plano() {
  $("#main").innerHTML = `<div class="kicker">Misiones con puntaje</div><h2>Plano de la ciudad</h2>
  <p class="muted">Cada barrio tiene 3 niveles: <b>Pistas</b>, <b>Interrogatorio</b> y <b>Caso cerrado</b>. Entra por un edificio o toca directamente un nivel. Cada nivel superado enciende una parte del barrio y construye un tramo de su puente. ¡Une los tres barrios!</p>
  <div class="plano">${escenaPlano()}</div>
  <div class="grid g3 mt">${BARRIOS.map(b => `<div class="card" data-b="${b.id}" style="cursor:pointer;border-top:6px solid ${b.color}"><div style="font-size:1.8rem">${b.icono}</div><h3>${esc(b.nombre)}</h3><p class="muted" style="margin:0;font-size:.92rem">${esc(b.tema)}</p><p style="margin:8px 0 0"><span class="pill">${esc(b.taller)}</span></p><p class="muted" style="margin:8px 0 0;font-size:.9rem">${piezasDe(b).reduce((a, id) => a + sumP(id), 0)} de ${maxDe(piezasDe(b))} puntos${barrioHecho(b) ? " · ✓ despejado" : ""}</p></div>`).join("")}</div>`;
  document.querySelectorAll("#main [data-b]").forEach(e => e.onclick = () => ir("b:" + e.dataset.b));
  document.querySelectorAll("#main .plano [data-v]").forEach(e => e.onclick = () => ir(e.dataset.v));
  document.querySelectorAll("#main .plano [data-lock]").forEach(e => e.onclick = () => toast("Nivel cerrado: termina primero el nivel anterior"));
  document.querySelectorAll("#main .plano [tabindex]").forEach(e => e.onkeydown = k => { if (k.key === "Enter" || k.key === " ") { k.preventDefault(); e.onclick(); } });
}

function barrio(id) {
  const b = BARRIOS.find(x => x.id === id);
  $("#main").innerHTML = `<p><button class="linkb" data-v="plano">← Plano de la ciudad</button></p><div class="kicker">${esc(b.unidad)} · ${esc(b.taller)}</div><h2>${b.icono} ${esc(b.nombre)}</h2><p class="muted">${esc(b.tema)}</p>
  <div class="ruta mt">${b.niveles.map((n, k) => {
    const h = nivelHecho(n), ab = nivelAbierto(b, k), sig = ab && !h;
    const p = n.piezas.reduce((a, id) => a + sumP(id), 0), m = maxDe(n.piezas);
    const falta = n.piezas.find(id => !hecha(id));
    return `<div class="nivel ${h ? "listo" : sig ? "actual" : ab ? "" : "cerrado"}"><div class="bola">${h ? "✓" : ab ? k + 1 : "🔒"}</div><div class="card"><h3>${esc(n.titulo)}</h3><p class="muted" style="margin:0 0 8px">${esc(n.desc)}</p>
      <p style="margin:0">${ab ? `<button class="btn sm ${h ? "alt" : ""}" data-p="${h ? n.piezas[0] : falta}">${h ? "Ver resultado" : pts(falta).length || S.ini[falta] ? "Continuar" : "Entrar"}</button>` : `<span class="muted">Termina el nivel anterior para abrirlo.</span>`}
      ${h ? ` <span class="pill" style="background:var(--oksoft);color:#1d6b40">${p} de ${m} puntos</span>` : ""}</p></div></div>`;
  }).join("")}</div>`;
  document.querySelectorAll("#main [data-v]").forEach(e => e.onclick = () => ir(e.dataset.v));
  document.querySelectorAll("#main [data-p]").forEach(e => e.onclick = () => ir("p:" + e.dataset.p));
}
const barrioDe = id => BARRIOS.find(b => piezasDe(b).includes(id));
const nivelDe = id => barrioDe(id).niveles.find(n => n.piezas.includes(id));
const libreta = p => `<div class="libreta"><h4>Libreta de pistas</h4><ul>${p.libreta.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`;

/* ---- una pieza (estación o caso) ---- */
function pieza(id) {
  const p = PZ[id], n = pts(id).length, b = barrioDe(id), nv = nivelDe(id);
  const cab = `<p><button class="linkb" data-v="b:${b.id}">← ${esc(b.nombre)}</button></p><div class="kicker">${esc(nv.titulo)}</div><h2>${p.icono || "🔎"} ${esc(p.titulo)}</h2>`;
  const ligar = () => document.querySelectorAll("#main [data-v]").forEach(e => e.onclick = () => ir(e.dataset.v));
  if (!S.ini[id] && n === 0) {
    $("#main").innerHTML = cab + (p.historia ? `<div class="story">${esc(p.historia)}</div>` : "")
      + (p.recuerda ? `<div class="card"><h3>Antes de partir, recuerda</h3><div class="rec">${p.recuerda.map(r => `<div><b>${esc(r[0])}:</b> ${esc(r[1])}</div>`).join("")}</div><p class="muted" style="margin:0;font-size:.9rem">¿Quieres repasar más? Visita la Escuela de Detectives.</p></div>` : "")
      + (p.libreta ? libreta(p) : "")
      + `<p class="mt muted" style="font-size:.9rem">Cada pregunta vale 3 puntos: 3 si aciertas a la primera, 2 con la pista y 1 si te mostramos la respuesta. Si hay solo dos opciones, no hay segundo intento: piénsalo bien.</p><p><button class="btn" id="emp">${p.tipo === "caso" ? "Abrir el caso" : "Comenzar"} →</button></p>`;
    ligar(); $("#emp").onclick = () => { S.ini[id] = 1; save(); render(); };
    return;
  }
  if (n < p.items.length) {
    $("#main").innerHTML = cab + (p.historia ? (n ? `<details class="story"><summary>Volver a leer la historia</summary>${esc(p.historia)}</details>` : `<div class="story">${esc(p.historia)}</div>`) : "") + (p.libreta ? libreta(p) : "") + `<div class="card mt" id="q"></div>`;
    ligar();
    const dots = `<div class="dots">${p.items.map((_, k) => `<i class="${k < n ? "p" + pts(id)[k] : k === n ? "cur" : ""}"></i>`).join("")}</div>`;
    return pregunta(p.items[n], {
      el: $("#q"), num: n + 1, total: p.items.length, dots, puntos: true,
      /* los intentos se guardan: recargar la página no devuelve los puntos perdidos */
      previo: S.int && S.int.id === id && S.int.n === n ? S.int : null, intento: (a, mal) => { S.int = { id, n, a, mal }; save(); },
      fin: g => { const r0 = miRango(); (S.pts[id] = S.pts[id] || []).push(g); S.int = null; save(); sync(); refrescaLado(); if (miRango() > r0) window._asc = miRango(); if (pts(id).length >= PZ[id].items.length) window._cerrado = id; },
      sigTxt: n + 1 < p.items.length ? "Siguiente →" : "Cerrar el expediente", sig: () => render()
    });
  }
  resumen(p, cab, ligar);
}

function resumen(p, cab, ligar) {
  const s = sumP(p.id), m = maxPieza(p.id), nv = nivelDe(p.id), b = barrioDe(p.id);
  const sigP = nv.piezas.find(id => !hecha(id));
  const nivelOk = nivelHecho(nv), brOk = barrioHecho(b);
  $("#main").innerHTML = cab + `<div class="card"><div class="sello ok">Expediente cerrado</div><h3 class="mt">${s} de ${m} puntos ${estrella(p.id) ? "· ★ estrella ganada" : ""}</h3>
    <div class="dots">${pts(p.id).map(x => `<i class="p${x}"></i>`).join("")}</div>
    ${nivelOk ? `<p>🎉 <b>${esc(nv.titulo)}</b> superado.${brOk ? ` ¡Despejaste el <b>${esc(b.nombre)}</b>!` : ""}</p>` : ""}
    <div class="ojo">📌 Antes de cerrar, <button class="linkb" id="cpr">copia tu código</button>${S.rec ? "" : ": sin él, tu avance se pierde al cerrar la pestaña"}.</div></div>`
    + repaso(p)
    + (p.informe ? `<div class="card mt"><h3>Informe del detective <span class="pill">sin puntaje en la app</span></h3><p>${esc(p.informe)}</p><div class="arr" aria-label="Frases para empezar">${ARRANQUES.map(a => `<button data-arr="${esc(a)}">${esc(a)}</button>`).join("")}</div><textarea class="field" id="inf" maxlength="700" aria-label="${esc(p.informe)}" placeholder="Escribe aquí (2 o 3 oraciones)…">${esc(S.txt[p.id] || "")}</textarea><p class="muted" style="font-size:.85rem">Revisa: ¿di una razón?, ¿puse un ejemplo?, ¿lo entendería alguien que no jugó? <b>No se envía solo</b>: cópialo o imprímelo desde “Informe del detective”.</p></div>` : "")
    + `<p class="mt">${sigP ? `<button class="btn" data-v="p:${sigP}">Siguiente expediente →</button>` : `<button class="btn" data-v="b:${b.id}">Volver al barrio →</button>`} <button class="btn alt" data-v="placa">Ver mi placa</button></p>`;
  ligar(); celebra(p.id);
  $("#cpr").onclick = () => copiaTexto(codigo(), "Código copiado");
  document.querySelectorAll("[data-arr]").forEach(b => b.onclick = () => { const t = $("#inf"); t.value = (t.value.trim() ? t.value.trimEnd() + " " : "") + b.dataset.arr + " "; t.oninput(); t.focus(); });
  const inf = $("#inf"); if (inf) inf.oninput = () => { S.txt[p.id] = inf.value; save(); };
}

const ARRANQUES = ["Pienso que", "porque", "Por ejemplo,", "Alguien podría decir que", "pero"];
/* repaso de lo que no salió a la primera */
const respuestaDe = it => it.k === "op" ? it.opts[it.a] : it.k === "cl" ? it.fr.map(f => `${f[0]} → ${it.opts[f[1]]}`).join("\n") : it.k === "bu" ? it.a.map(i => it.frases[i]).join("\n") : it.orden.join("\n");
function repaso(p) {
  const mal = p.items.map((it, i) => [it, pts(p.id)[i]]).filter(x => x[1] < 3);
  if (!mal.length) return `<div class="card mt"><h3>🎯 Todo a la primera</h3><p style="margin:0">Desafío: explícale a un compañero por qué una de las respuestas incorrectas parecía buena.</p></div>`;
  const sec = { s1: "verdad", c1: "verdad", s2: "principios", c2: "principios", c3: "principios", s3: "silogismos" }[p.id.slice(0, 2)] || "falacias";
  return `<div class="card mt"><h3>🔁 Revisa tus pistas falsas</h3><p class="muted">Un buen detective aprende de sus errores. Antes de abrir cada una, intenta recordar la razón.</p>${mal.map(([it, g]) => `<details class="rep"><summary><span class="pill">${g} de 3</span> ${esc(it.q)}</summary>${it.ctx ? `<div class="ctx">${it.ctx.map(l => `<div>${esc(l)}</div>`).join("")}</div>` : ""}<p style="white-space:pre-line"><b>${esc(respuestaDe(it))}</b></p><p>${esc(it.porque)}</p></details>`).join("")}<p style="margin:10px 0 0"><button class="btn sm alt" data-v="e:${sec}">Repasar en la Escuela</button> <button class="btn sm alt" data-v="e:practica">Practicar con casos nuevos</button></p></div>`;
}

/* ============================================================
   MOTOR DE PREGUNTAS (sirve para misiones y para práctica libre)
   cx = { el, num, total, dots, puntos, fin(g), sigTxt, sig, previo, intento(att, mal) }
   ============================================================ */
const puntaje = a => a === 0 ? 3 : a === 1 ? 2 : 1;
function pregunta(it, cx) {
  const q = cx.el, pv = cx.previo || { a: 0, mal: [] }; let att = pv.a, fin = false;
  const falla = (mal = []) => { att++; suena("no"); if (cx.intento) cx.intento(att, mal); };
  const cab = `<div class="muted num">PREGUNTA ${cx.num} DE ${cx.total}</div>${cx.dots || ""}<div class="qtext">${esc(it.q)}</div>` + (it.ctx ? `<div class="ctx">${it.ctx.map(l => `<div>${esc(l)}</div>`).join("")}</div>` : "");
  const fb = h => q.querySelector(".fb").innerHTML = h;
  const pista = i => { const e = it.err && it.err[i]; fb(`<div class="fbbox hint">${e ? `🤔 ${esc(e)}<br>` : ""}🔍 Pista: ${esc(it.pista)}</div>`); };
  const FB = '<div class="fb" role="status" aria-live="polite"></div>';
  const termina = ok => {
    fin = true; const g = ok ? puntaje(att) : 1; cx.fin(g, ok, att); if (ok) suena("ok");
    const msg = ok ? (att === 0 ? "✓ ¡Correcto!" : att === 1 ? "✓ ¡Bien, con la pista!" : "✓ Correcto.") : "La respuesta era otra.";
    const pt = cx.puntos ? ` +${g} ${g === 1 ? "punto" : "puntos"}.` : "";
    fb(`<div class="fbbox ${ok ? "ok" : "no"}">${msg}${pt} ${esc(it.porque)}</div><p><button class="btn sm" id="sig">${cx.sigTxt}</button></p>`);
    const sg = q.querySelector("#sig"); sg.onclick = cx.sig; sg.focus({ preventScroll: true });
    if (sg.getBoundingClientRect().bottom > innerHeight) sg.scrollIntoView({ block: "end" });
  };

  if (it.k === "op") {
    const ord = it.fijo ? it.opts.map((_, i) => i) : shuffle(it.opts.map((_, i) => i));
    q.innerHTML = cab + `<div class="opts">${ord.map(i => `<button class="opt" data-i="${i}">${esc(it.opts[i])}</button>`).join("")}</div>${FB}`;
    if (att) { pv.mal.forEach(i => { const b = q.querySelector(`[data-i="${i}"]`); if (b) { b.classList.add("wrong"); b.disabled = true; } }); pista(pv.mal[0]); }
    q.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      if (fin) return; const i = +b.dataset.i;
      if (i === it.a) { b.classList.add("right"); q.querySelectorAll(".opt").forEach(x => x.disabled = true); termina(true); }
      else {
        falla([i]); b.classList.add("wrong"); b.disabled = true;
        if (att >= 2 || q.querySelectorAll(".opt:not(:disabled)").length <= 1) { q.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (+x.dataset.i === it.a) x.classList.add("right"); }); termina(false); }
        else pista(i);
      }
    });
  }

  if (it.k === "cl") { /* tablero de corcho */
    const place = it.fr.map(() => null), lock = it.fr.map(() => false); let selc = null, foco = null, msgH = att ? `<div class="fbbox hint">🔍 Pista: ${esc(it.pista)}</div>` : "";
    const pinta = () => {
      const nota = (i, placed) => `<div class="nota ${selc === i ? "sel" : ""} ${lock[i] ? "ok" : ""}" ${lock[i] ? "" : 'draggable="true" tabindex="0" role="button" aria-pressed="' + (selc === i) + '"'} data-i="${i}" data-pl="${placed ? 1 : 0}">${esc(it.fr[i][0])}</div>`;
      q.innerHTML = cab + `<div class="corcho"><div class="pool" data-pool="1">${it.fr.map((_, i) => place[i] === null ? nota(i, false) : "").join("") || '<span style="color:#fff;font-weight:700">Todas las notas están clasificadas.</span>'}</div>
        <div class="carpetas">${it.opts.map((o, k) => `<div class="carpeta ${selc !== null ? "lista" : ""}" data-k="${k}" tabindex="0" role="button" aria-label="Carpeta ${esc(o)}"><div class="ct">${esc(o)}</div>${it.fr.map((_, i) => place[i] === k ? nota(i, true) : "").join("")}</div>`).join("")}</div></div>
        <p class="muted" style="font-size:.88rem">Toca una nota y luego su carpeta (o arrástrala). Toca una nota ya puesta para sacarla.</p>
        <p><button class="btn sm" id="chk" ${place.some(x => x === null) ? "disabled" : ""}>Comprobar</button></p><div class="fb" role="status" aria-live="polite">${msgH}</div>`;
      if (fin) return;
      q.querySelectorAll(".nota[tabindex],.carpeta").forEach(activa);
      if (foco) { const e = q.querySelector(foco); foco = null; if (e) e.focus({ preventScroll: true }); }
      q.querySelectorAll(".nota").forEach(n => {
        const i = +n.dataset.i;
        if (!lock[i]) {
          n.onclick = e => { if (n.dataset.pl === "1" && selc !== null) return; /* sube a la carpeta */ e.stopPropagation(); if (n.dataset.pl === "1") { place[i] = null; selc = null; } else selc = selc === i ? null : i; msgH = ""; foco = selc !== null ? ".carpeta" : `.nota[data-i="${i}"]`; pinta(); };
          n.ondragstart = e => { e.dataTransfer.setData("text/plain", String(i)); selc = i; };
        }
      });
      q.querySelectorAll(".carpeta").forEach(c => {
        const k = +c.dataset.k;
        c.onclick = () => { if (selc !== null) { place[selc] = k; selc = null; msgH = ""; foco = ".pool .nota[tabindex]"; if (place.every(x => x !== null)) foco = "#chk"; pinta(); } };
        c.ondragover = e => { e.preventDefault(); c.classList.add("over"); };
        c.ondragleave = () => c.classList.remove("over");
        c.ondrop = e => { e.preventDefault(); const i = +e.dataTransfer.getData("text/plain"); if (!isNaN(i) && !lock[i]) { place[i] = k; selc = null; msgH = ""; pinta(); } };
      });
      const pool = q.querySelector("[data-pool]");
      pool.ondragover = e => e.preventDefault();
      pool.ondrop = e => { e.preventDefault(); const i = +e.dataTransfer.getData("text/plain"); if (!isNaN(i) && !lock[i]) { place[i] = null; selc = null; pinta(); } };
      q.querySelector("#chk").onclick = () => {
        it.fr.forEach((f, i) => { if (place[i] === f[1]) lock[i] = true; });
        if (lock.every(Boolean)) { selc = null; pinta(); q.querySelector("#chk").remove(); return termina(true); }
        falla();
        it.fr.forEach((f, i) => { if (!lock[i]) place[i] = null; });
        if (att >= 2) { it.fr.forEach((f, i) => { place[i] = f[1]; lock[i] = true; }); selc = null; pinta(); q.querySelector("#chk").remove(); return termina(false); }
        msgH = `<div class="fbbox hint">🔍 Pista: ${esc(it.pista)} Las notas incorrectas volvieron al tablero.</div>`; pinta();
      };
    };
    pinta();
  }

  if (it.k === "bu") { /* objeción: marcar frases */
    const sel = new Set(), uno = it.a.length === 1;
    const pinta = () => {
      q.innerHTML = cab + `<div class="opts col">${it.frases.map((f, i) => `<button class="opt obj ${sel.has(i) ? "sel" : ""}" data-i="${i}" aria-pressed="${sel.has(i)}">${esc(f)}</button>`).join("")}</div><p class="muted" style="font-size:.9rem">Marca ${uno ? "1 frase" : it.a.length + " frases"}.</p><p><button class="btn sm" id="chk" ${sel.size === it.a.length ? "" : "disabled"}>Comprobar</button></p>${FB}`;
      if (fin) return;
      if (att && !sel.size) pista();
      q.querySelectorAll(".opt").forEach(b => b.onclick = () => { const i = +b.dataset.i; if (uno) { sel.clear(); sel.add(i); } else sel.has(i) ? sel.delete(i) : sel.add(i); pinta(); q.querySelector(`[data-i="${i}"]`).focus({ preventScroll: true }); });
      q.querySelector("#chk").onclick = () => {
        const ok = it.a.length === sel.size && it.a.every(i => sel.has(i));
        if (ok) { q.querySelectorAll(".opt").forEach(x => x.disabled = true); q.querySelector("#chk").remove(); return termina(true); }
        falla();
        if (att >= 2) { sel.clear(); it.a.forEach(i => sel.add(i)); pinta(); q.querySelectorAll(".opt").forEach(x => x.disabled = true); q.querySelector("#chk").remove(); return termina(false); }
        sel.clear(); pinta();
      };
    };
    pinta();
  }

  if (it.k === "ar") { /* armar silogismo */
    const ord = shuffle(it.orden.map((_, i) => i)), rot = ["Premisa mayor", "Premisa menor", "Conclusión"]; let pick = [];
    const pinta = () => {
      q.innerHTML = cab + [0, 1, 2].map(k => `<div class="slot"><b>${rot[k]}</b><span>${pick[k] !== undefined ? esc(it.orden[pick[k]]) : '<span class="muted">…</span>'}</span></div>`).join("")
        + `<div class="opts col mt">${ord.filter(i => !pick.includes(i)).map(i => `<button class="opt" data-i="${i}">${esc(it.orden[i])}</button>`).join("")}</div>
        <p><button class="btn sm alt" id="und" ${pick.length ? "" : "disabled"}>↶ Deshacer</button> <button class="btn sm" id="chk" ${pick.length === 3 ? "" : "disabled"}>Comprobar</button></p>${FB}`;
      if (fin) return;
      if (att && !pick.length) pista();
      q.querySelectorAll(".opt").forEach(b => b.onclick = () => { pick.push(+b.dataset.i); pinta(); });
      q.querySelector("#und").onclick = () => { pick.pop(); pinta(); };
      q.querySelector("#chk").onclick = () => {
        if (pick.join() === "0,1,2") { q.querySelector("#chk").remove(); q.querySelector("#und").remove(); return termina(true); }
        falla();
        if (att >= 2) { pick = [0, 1, 2]; pinta(); q.querySelector("#chk").remove(); q.querySelector("#und").remove(); return termina(false); }
        pick = []; pinta();
      };
    };
    pinta();
  }
}

/* ---- Mi placa: avatar, rango e insignias ---- */
function insignias() {
  const caso = PIEZAS.filter(p => p.tipo === "caso");
  return [
    ...BARRIOS.map(b => ({ i: b.icono, t: b.nombre + " despejado", ok: barrioHecho(b) })),
    { i: "💯", t: "Caso perfecto (sin pistas)", ok: caso.some(p => hecha(p.id) && sumP(p.id) === maxPieza(p.id)) },
    { i: "⭐", t: "5 estrellas", ok: TODAS.filter(estrella).length >= 5 },
    { i: "🔥", t: "Racha de 5 en la práctica", ok: (S.racha || 0) >= 5 },
    { i: "💬", t: "Pensador: 2 diálogos terminados", ok: dialogosHechos() >= 2 },
    { i: "🏆", t: "Detective Jefe", ok: miRango() === 3 }
  ];
}
function placa() {
  const r = miRango(), sig = RANGOS[r + 1], av = S.av;
  const campos = [
    ["Género", 7, i => AV.genero[i], 0], ["Piel", 0, i => "Tono " + (i + 1), 0], ["Estilo de pelo", 1, i => AV.estilo[i], 0], ["Color de pelo", 2, i => AV.nPelo[i], 0],
    ["Sombrero", 3, i => AV.sombrero[i], 0, AV.lockSomb], ["Color sombrero", 4, i => AV.nSomb[i], 0], ["Lupa", 5, i => AV.lupa[i], 0, AV.lockLupa], ["Abrigo", 6, i => AV.nAbrigo[i], 0]];
  const filas = campos.map(([n, k, nom, _, lk]) => {
    const bl = lk && lk[av[k]] > r;
    return `<div class="opfila"><b>${n}</b><button data-k="${k}" data-d="-1" aria-label="${n}: anterior">‹</button><div class="v">${esc(nom(av[k]))}</div><button data-k="${k}" data-d="1" aria-label="${n}: siguiente">›</button></div>`;
  }).join("");
  const barra = sig ? Math.min(100, Math.round((pctTotal() - RANGOS[r].min) / (sig.min - RANGOS[r].min) * 100)) : 100;
  $("#main").innerHTML = `<div class="kicker">Mi placa</div><h2>Detective ${esc(S.alias)}</h2>
  <div class="avwrap"><div class="avbox">${avatarSVG(av, 200)}<div class="serif" style="font-weight:700;margin-top:4px">${esc(RANGOS[r].n)}</div></div>
  <div><div class="card"><h3>Personaliza a tu detective</h3>${filas}<p class="muted" style="font-size:.85rem;margin:8px 0 0">Algunos sombreros y lupas se desbloquean al subir de rango.</p></div></div></div>
  <div class="card mt"><h3>Mi rango: ${esc(RANGOS[r].n)}</h3><div style="height:12px;background:var(--line);border-radius:9px;overflow:hidden"><div style="height:100%;width:${barra}%;background:linear-gradient(90deg,var(--gold),var(--red))"></div></div>
  <p class="muted" style="margin:6px 0 0">${totalPts()} puntos (${Math.round(pctTotal() * 100)} % de todo el juego). ${sig ? `Siguiente rango: <b>${esc(sig.n)}</b> con el ${Math.round(sig.min * 100)} %.` : "¡Llegaste al rango máximo!"}</p>
  <h3 class="mt">Insignias</h3><div class="ins">${insignias().map(x => `<div class="${x.ok ? "" : "no"}"><span>${x.i}</span>${esc(x.t)}</div>`).join("")}</div></div>
  <div class="card mt"><h3>Mi código (para continuar o para mi profesor)</h3><p class="muted">Copia este código cuando tu profesor lo pida y antes de cerrar la pestaña. Guarda tu avance y tu avatar, pero no tus textos escritos.</p><p style="font-size:.92rem"><label><input type="checkbox" id="rec" ${S.rec ? "checked" : ""}> Recordar mi avance en este computador (solo si es tuyo)</label></p><div class="code" id="cd">${codigo()}</div><p><button class="btn sm teal" id="cp">Copiar código</button></p></div>`;
  document.querySelectorAll("#main .opfila button").forEach(b => b.onclick = () => {
    const k = +b.dataset.k, d = +b.dataset.d, max = AV_MAX[k]; let v = av[k];
    for (let t = 0; t < max; t++) {
      v = (v + d + max) % max;
      const lk = k === 3 ? AV.lockSomb[v] : k === 5 ? AV.lockLupa[v] : 0;
      if (lk <= r) break;
    }
    if ((k === 3 && AV.lockSomb[v] > r) || (k === 5 && AV.lockLupa[v] > r)) return toast("Esa opción se desbloquea al subir de rango");
    av[k] = v; save(); sync(); placa(); refrescaLado();
  });
  $("#cp").onclick = copiar;
  $("#rec").onchange = e => { S.rec = e.target.checked; if (!S.rec) olvidar(claveS(S)); save(); toast(S.rec ? "Tu avance quedará guardado en este computador" : "Este computador ya no recordará tu avance"); };
}
const copiaTexto = (t, ok) => (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast(ok), () => prompt("Copia este texto:", t));
function copiar() {
  const tx = $("#cd").textContent;
  (navigator.clipboard ? navigator.clipboard.writeText(tx) : Promise.reject()).then(() => toast("Código copiado"), () => { const r = document.createRange(); r.selectNodeContents($("#cd")); getSelection().removeAllRanges(); getSelection().addRange(r); toast("Seleccionado: presiona Ctrl+C"); });
}

/* ---- informe ---- */
function informe() {
  $("#main").innerHTML = `<div class="kicker">Informe del detective</div><h2>${esc(S.alias)} · ${esc(RANGOS[miRango()].n)}</h2>
  ${BARRIOS.map(b => `<h3 class="mt">${b.icono} ${esc(b.nombre)} <span class="muted" style="font-size:.9rem">· ${esc(b.taller)}</span></h3>
  <table><tr><th>Nivel</th><th>Puntos</th><th></th></tr>${b.niveles.map(n => {
    const h = nivelHecho(n); return `<tr><td>${esc(n.titulo)}</td><td>${h ? n.piezas.reduce((a, id) => a + sumP(id), 0) + " de " + maxDe(n.piezas) : '<span class="muted">sin terminar</span>'}</td><td>${n.piezas.every(id => estrella(id)) && h ? "★" : ""}</td></tr>`;
  }).join("")}</table>`).join("")}
  <p class="mt"><b>Total: ${totalPts()} de ${maxDe(TODAS)} puntos</b> (${Math.round(pctTotal() * 100)} %)</p>
  ${PIEZAS.filter(p => p.informe && S.txt[p.id]).map(p => `<div class="inf"><b>${esc(p.titulo)}</b><br><span class="muted">${esc(p.informe)}</span><br>${esc(S.txt[p.id])}</div>`).join("")}
  ${dialogosHTML()}
  <div class="card mt"><h3>Código</h3><div class="code" id="cd">${codigo()}</div><p><button class="btn sm teal" id="cp">Copiar código</button> <button class="btn sm teal" id="cpi">Copiar informe completo</button> <button class="btn sm alt noprint" onclick="window.print()">Imprimir informe</button></p></div>`;
  $("#cp").onclick = copiar;
  $("#cpi").onclick = () => copiaTexto([`Informe de ${S.alias} (${RANGOS[miRango()].n}) · ${totalPts()} de ${maxDe(TODAS)} puntos`,
    ...PIEZAS.filter(p => p.informe && S.txt[p.id]).map(p => `${p.titulo}\n${p.informe}\n${S.txt[p.id]}`), ...dialogosTexto(), "Código: " + codigo()].join("\n\n"), "Informe copiado: pégalo donde te pida tu profesor");
}
