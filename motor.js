/* ============================================================
   7° DETECTIVES DE LA VERDAD · motor
   Sin datos personales: el alumno usa un alias. Su avance y su
   avatar salen en un código que el profesor carga en #profesor.
   El estado vive en esta pestaña (sessionStorage). Solo si el alumno lo pide, también se
   recuerda en su computador (localStorage, clave dv7_rec).
   #clase abre el Modo Clase (clase.js), sin iniciar sesión.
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
try { S = JSON.parse(sessionStorage.getItem(SK)); if (S && S.av) S.av = avCompleto(S.av); ponerAlDia(S); } catch (e) { }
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
   DV7-<alias>-<curso>-<avatar 15 dígitos; los códigos antiguos traen 8>-<puntos de cada pregunta, 0 = sin responder>-<verificador>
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
function itemsStr(pt) { return ORDEN_CODIGO.map(([id, i]) => (pt[id] || [])[i] || 0).join(""); }
function itemsDesde(str) { const o = Object.fromEntries(TODAS.map(id => [id, []])); ORDEN_CODIGO.forEach(([id, i], k) => { if (+str[k] && o[id].length === i) o[id].push(+str[k]); }); return o; }
/* avances guardados antes de separar Silogismos y Falacias en dos barrios (piezas s3, s4 y un c4 de cuatro preguntas) */
function ponerAlDia(s) {
  if (!s || !s.pts) return s; const p = s.pts, vie = p.s3 || p.s4 || (p.c4 || []).length > 3; if (!vie) return s;
  const a = p.s3 || [], b = p.s4 || [], c = p.c4 || [];
  Object.assign(p, { s3a: a.slice(0, 3), s3b: a.slice(3), s4a: b.slice(0, 3), s4b: b.slice(3, 6), c4: c.slice(0, 3), c5: [...b.slice(6), ...(b.length > 7 ? c.slice(3) : [])] }); delete p.s3; delete p.s4;
  s.ini = s.ini || {}; TODAS.forEach(id => { if ((p[id] || []).length) s.ini[id] = 1; }); if (s.int && !PZ[s.int.id]) s.int = null; if (s.int && !PZ[s.int.id].items[s.int.n]) s.int = null;
  if (s.view === "p:s3" || s.view === "p:s4") s.view = "plano"; return s;
}
function codigo() { const c = `${aliasLimpio(S.alias)}-${S.curso || "SC"}-${S.av.join("")}-${itemsStr(S.pts)}`; return "DV7-" + c + "-" + chk(c); }
function leerCodigo(txt) {
  const m = /^DV7-([A-Za-z0-9]{1,16})-(SC|[A-Z]{2}[A-Z0-9]{1,4}\.[A-Z0-9]{5})-(\d{8}|\d{15})-([0-3]+)-([A-Z0-9]{4})$/.exec((txt || "").trim());
  if (!m) return { error: "formato" };
  if (m[4].length !== TOTAL_ITEMS) return { error: "el código es de otra versión de la app" };
  if (chk(`${m[1]}-${m[2]}-${m[3]}-${m[4]}`) !== m[5]) return { error: "código alterado o mal copiado" };
  if (!leerCurso(m[2])) return { error: "código de curso inválido" };
  const av = m[3].split("").map(Number);
  if (av.some((v, i) => v >= AV_MAX[i])) return { error: "avatar inválido" };
  const pt = itemsDesde(m[4]);
  if (itemsStr(pt) !== m[4]) return { error: "puntajes con saltos" };
  return { alias: m[1], curso: m[2], av: avCompleto(av), pt, code: txt.trim() };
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
  if (enClase()) return modoClase();
  if (!S || !S.alias) return inicio();
  const r = RANGOS[miRango()];
  $("#root").innerHTML = `<div class="top"><button class="hamb" id="tgside" aria-label="Menú">☰</button><img class="lg" src="logo-csb.png" alt="Colegio San Benito"><span class="tt" data-v="menu">La Agencia · Detectives de la Verdad</span><span class="sp"></span><span id="nube">${nubeTxt()}</span><button class="son" id="son" aria-label="Sonido" title="Sonido">${sonidoOn() ? "🔊" : "🔇"}</button>
    <div class="yo" data-v="placa" role="button" tabindex="0" aria-label="Mi avatar"><div class="av">${avatarSVG(S.av, 38)}</div><div><b>${esc(S.alias)}</b><small>${esc(r.n)} · ${totalPts()} pts · ${esc(etiquetaCurso(S.curso))}</small></div></div></div><div class="app"><aside class="side" id="side">${lateral()}</aside><main id="main"></main></div>`;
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
  const q = $("#q"); if (q && v.startsWith("p:") && pts(v.slice(2)).length && q.getBoundingClientRect().bottom > innerHeight) ($(".libreta") || $("#duelo") || q).scrollIntoView({ block: "start" });
}

/* ---- panel lateral (siempre visible) ---- */
function ligaLado() { document.querySelectorAll("#side [data-v]").forEach(b => { b.onclick = () => { document.body.classList.remove("sideop"); ir(b.dataset.v); }; b.tabIndex = 0; b.setAttribute("role", "link"); if (b.classList.contains("on")) b.setAttribute("aria-current", "page"); activa(b); }); }
function refrescaLado() { const e = $("#side"); if (e && S) { e.innerHTML = lateral(); ligaLado(); } }
const CAMPO = ["practica", "dialogo"];
function lateral() {
  const v = S.view || "menu", r = RANGOS[miRango()], sig = RANGOS[miRango() + 1], pc = pctTotal();
  const prog = sig ? Math.min(100, Math.round((pc - r.min) / (sig.min - r.min) * 100)) : 100;
  const sec = v.startsWith("e:") ? v.slice(2) : "", nv = nuevosPremios().length;
  const op = [
    ["e:inicio", "🏫", "Escuela de Detectives", "Modo estudio", sec && !CAMPO.includes(sec)],
    ["e:practica", "🏋️", "Campo de Entrenamiento", "Practicar sin puntaje", CAMPO.includes(sec)],
    ["plano", "⚔️", "Conquistar la Ciudad", "Modo juego · " + TODAS.filter(hecha).length + " de " + TODAS.length + " monstruos", v === "plano" || /^[bp]:/.test(v)],
    ["placa", "🕵️", "Mi Avatar", nv ? nv + (nv === 1 ? " premio nuevo" : " premios nuevos") : "Vestidor y medallas", v === "placa"],
    ["informe", "📋", "Informes", "Resultados y mi código", v === "informe"]];
  return `<div class="rk"><div class="av">${avatarSVG(S.av, 72)}</div><div><b>${esc(S.alias)}</b><span>${esc(r.n)}</span></div>${emblema(miRango(), 38)}</div>
  <div class="barra" title="Progreso hacia ${sig ? esc(sig.n) : "el máximo rango"}"><i style="width:${prog}%"></i></div>
  <div class="rkt"><span>${totalPts()} / ${maxDe(TODAS)} pts</span><span>${sig ? "→ " + esc(sig.n) : "¡Rango máximo!"}</span></div>
  <div class="mn">${op.map(([d, i, t, s, on]) => `<a class="mi${on ? " on" : ""}" data-v="${d}"><i aria-hidden="true">${i}</i><span><b>${t}</b><small>${s}</small></span>${d === "placa" && nv ? '<em aria-hidden="true"></em>' : ""}</a>`).join("")}</div>`;
}

/* ---- inicio ---- */
function inicio() {
  let recu = false, alias = aliasAzar(), codeMsg = "", curso = ((location.hash.match(/#curso=([A-Za-z0-9.]+)/) || [])[1] || "").toUpperCase(), cursoMsg = "";
  let gen = null; /* 0 hombre, 1 mujer: se elige al entrar y se puede cambiar en Mi Avatar */
  const nuevoDet = (al, cu, rec) => ({ alias: al.trim(), curso: cu, av: avInicial(gen), pts: {}, txt: {}, ini: {}, dial: {}, rec, view: "menu" });
  const yaRecordado = cu => { const si = !!leerLS("dv7_rec")[cu + "|" + aliasLimpio(alias)]; if (si) toast("Ese detective ya está guardado aquí: usa “Continuar donde quedaste”"); return si; };
  const pinta = () => {
    $("#root").innerHTML = `<div class="center"><div class="intro"><div class="hero hs">${skyline("hi", 1200, 280)}<div class="ht"><img class="lg" src="logo-csb.png" alt="Colegio San Benito"><div class="kicker" style="margin-top:10px">Colegio San Benito · Filosofía 7°</div>
      <h1><em>7° · La Agencia</em>Detectives de la Verdad</h1>
      <p>Un buen detective no cree todo lo que escucha: busca pistas, piensa y da razones. Entra, entrénate y resuelve casos para subir de rango.</p></div></div><div class="card">
      ${Object.keys(leerLS("dv7_rec")).length ? `<h3>Continuar donde quedaste</h3><div class="recs">${Object.entries(leerLS("dv7_rec")).map(([k, s]) => ponerAlDia(s) && `<div><button class="btn" data-rec="${esc(k)}">${esc(s.alias)} · ${respondidas(s.pts || {})}/${TOTAL_ITEMS} →</button> <button class="linkb" data-olv="${esc(k)}">olvidar en este computador</button></div>`).join("")}</div>` : ""}
      <div class="grid g2 mt"><div>
        <h3>Soy nuevo</h3>
        <label class="muted" style="font-size:.9rem">Código de tu curso (lo entrega tu profesor)</label>
        <input class="field" id="cu" maxlength="14" value="${esc(curso)}" placeholder="Ej.: SB7A.K3F9Q" autocomplete="off" style="text-transform:uppercase">
        <p style="margin:4px 0 10px;font-size:.88rem;min-height:1.3em" id="cum"></p>
        <label class="muted" style="font-size:.9rem">Tu nombre de detective (<b>no uses tu nombre real</b>)</label>
        <input class="field" id="al" maxlength="22" value="${esc(alias)}" autocomplete="off">
        <p style="margin:6px 0 12px"><button class="linkb" id="az">Inventar otro al azar</button></p>
        <p class="muted" id="gnt" style="font-size:.9rem;margin:0 0 6px">Elige tu detective para poder entrar</p>
        <div class="elige" role="group" aria-labelledby="gnt">${[1, 0].map(g => `<button data-g="${g}" aria-pressed="${gen === g}">${avatarSVG(avInicial(g), 84)}<b>${AV.genero[g]}</b></button>`).join("")}</div>
        <p class="muted" style="font-size:.85rem;margin:6px 0 12px">Después puedes cambiar su pelo, ropa y accesorios en “Mi Avatar”.</p>
        <p style="margin:0 0 12px;font-size:.9rem"><label><input type="checkbox" id="rec" ${recu ? "checked" : ""}> Recordar mi avance en este computador <span class="muted">(solo si es tuyo, no en el del colegio)</span></label></p>
        <button class="btn" id="go">Entrar a la Agencia →</button>
        <p style="margin:8px 0 0"><button class="linkb" id="sc">No tengo código de curso</button></p>
      </div><div>
        <h3>Ya tengo mi código</h3>
        <label class="muted" style="font-size:.9rem">Pega tu código para continuar donde quedaste</label>
        <textarea class="field" id="cd" style="min-height:70px" placeholder="DV7-…"></textarea>
        <p class="muted" style="color:var(--red);font-size:.9rem;min-height:1.3em">${esc(codeMsg)}</p>
        <button class="btn alt" id="cont">Continuar con mi código</button>
      </div></div>
      <p style="margin:14px 0 0;font-size:.92rem">¿Eres profesor? <a href="#clase" class="linkb">Abrir el Modo Clase para proyectar</a></p>
      <p class="muted" style="font-size:.82rem;margin-top:16px">${Nube.activa ? "Si entras con un código de curso, tu profesor ve tu nombre de detective, tu curso y tus puntajes (nunca tu nombre real). " : "Esta app no guarda datos en internet. "}Si no marcas “Recordar mi avance”, este se borra al cerrar la pestaña: copia antes tu código desde “Informes”.</p>
    </div></div></div>`;
    const valida = () => { const c = leerCurso(curso); const ok = c && c.id !== "SC"; $("#cum").innerHTML = !curso ? "" : ok ? `<span style="color:var(--ok);font-weight:700">✓ ${esc(c.colegio)} · curso ${esc(c.nombre)}</span>` : '<span style="color:var(--red)">Ese código de curso no existe. Revísalo con tu profesor.</span>'; $("#go").disabled = aliasLimpio(alias).length < 3 || !ok || gen === null; };
    document.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { gen = +b.dataset.g; document.querySelectorAll("[data-g]").forEach(x => x.setAttribute("aria-pressed", x === b)); valida(); });
    $("#al").oninput = e => { alias = e.target.value; valida(); };
    $("#rec").onchange = e => { recu = e.target.checked; };
    document.querySelectorAll("[data-rec]").forEach(b => b.onclick = () => {
      const s = ponerAlDia(leerLS("dv7_rec")[b.dataset.rec]); if (!s) return;
      S = { ...s, av: avCompleto(s.av), view: "menu" }; save(); render(); sync();
    });
    document.querySelectorAll("[data-olv]").forEach(b => b.onclick = () => { if (confirm("Se borrará de este computador el avance de este detective. ¿Copiaste su código?")) { olvidar(b.dataset.olv); pinta(); } });
    $("#cu").oninput = e => { curso = e.target.value.toUpperCase().trim(); valida(); };
    $("#sc").onclick = () => {
      if (aliasLimpio(alias).length < 3) return toast("Escribe un nombre de detective de al menos 3 letras");
      if (gen === null) return toast("Elige tu detective: mujer u hombre");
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
  $("#main").innerHTML = `<div class="hero">${skyline("hm", 1200, 300)}<div class="ht"><div class="kicker">La Agencia · Detectives de la Verdad</div><h1><em>${S.av[7] === 1 ? "Bienvenida" : "Bienvenido"}, detective</em>${esc(S.alias)}</h1>
    <p>Los monstruos del engaño tomaron la ciudad. Estudia, entrénate y véncelos con buenas razones.</p>
    <div class="hrk">${emblema(miRango(), 46)}<div><b>${esc(RANGOS[miRango()].n)}</b><span>${totalPts()} / ${maxDe(TODAS)} puntos · ${hechas} de ${TODAS.length} monstruos vencidos</span></div></div></div></div>
  <div class="tiles mt">
    <button class="tile" data-v="e:inicio"><span class="ic">🏫</span><span class="tag pill">Modo estudio</span><b>Escuela de Detectives</b><span class="s">Mapas conceptuales, silogismos que se iluminan y experimentos para tocar.</span></button>
    <button class="tile" data-v="e:practica"><span class="ic">🏋️</span><span class="tag pill">Sin puntaje</span><b>Campo de Entrenamiento</b><span class="s">Casos nuevos para practicar y preguntas para dialogar.</span></button>
    <button class="tile gran" data-v="plano"><span class="ic">⚔️</span><span class="tag pill">Con puntaje</span><b>Conquistar la Ciudad</b><span class="s">Vence a los monstruos de cada barrio y une la ciudad. Llevas ${hechas} de ${TODAS.length}.</span><span class="fila">${PIEZAS.map(p => monstruoSVG(p.id, 58, hecha(p.id) ? "ko" : "")).join("")}</span></button>
    <button class="tile" data-v="placa"><span class="ic">🕵️</span><b>Mi Avatar</b><span class="s">Viste a tu detective y desbloquea accesorios y medallas.</span></button>
    <button class="tile" data-v="informe"><span class="ic">📋</span><b>Informes</b><span class="s">Tus resultados, tus textos y tu código para el profesor.</span></button>
  </div>
  <p class="mt"><button class="linkb" id="salir">Salir y borrar todo mi avance de este computador</button></p>`;
  document.querySelectorAll("#main [data-v]").forEach(b => b.onclick = () => ir(b.dataset.v));
  $("#salir").onclick = () => { if (confirm("Se borrará tu avance en este computador, con tus textos escritos. ¿Copiaste tu código? ¿Salir igual?")) { olvidar(claveS(S)); clearTimeout(_tSync); actOlvida(); S = null; sessionStorage.removeItem(SK); render(); } };
}

/* ---- plano de la ciudad ---- */
function plano() {
  $("#main").innerHTML = `<div class="kicker">Modo juego · con puntaje</div><h2>Conquistar la Ciudad</h2>
  <p class="muted">La ciudad tiene cuatro barrios: Verdad, Principios, Silogismos y Falacias. Cada uno tiene 3 niveles con monstruos. Toca un número para pelear: al vencer se enciende una parte del barrio y avanza su puente.</p>
  <div class="plano" id="plano">${escenaPlano()}<div class="zm"><button data-z="-" aria-label="Alejar">−</button><button data-z="+" aria-label="Acercar">+</button><button data-z="yo">📍 Mi nivel</button><button data-z="0">Ver todo</button></div></div>
  <p class="muted" style="font-size:.88rem;margin:8px 0 0">Para acercarte usa la rueda del mouse, los botones o dos dedos. Arrastra para moverte.</p>
  <div class="grid g4 mt">${BARRIOS.map(b => `<div class="card" data-b="${b.id}" style="cursor:pointer;border-top:6px solid ${b.color}"><div style="font-size:1.8rem">${b.icono}</div><h3>${esc(b.nombre)}</h3><p class="muted" style="margin:0;font-size:.92rem">${esc(b.tema)}</p><p class="muted" style="margin:8px 0 0;font-size:.9rem">${piezasDe(b).reduce((a, id) => a + sumP(id), 0)} de ${maxDe(piezasDe(b))} puntos${barrioHecho(b) ? " · ✓ despejado" : ""}</p><div class="fila">${piezasDe(b).map(id => monstruoSVG(id, 54, hecha(id) ? "ko" : pieAbierta(id) ? "" : "sombra")).join("")}</div></div>`).join("")}</div>`;
  zoomPlano($("#plano"));
  document.querySelectorAll("#main [data-b]").forEach(e => e.onclick = () => ir("b:" + e.dataset.b));
  document.querySelectorAll("#main .plano [data-v]").forEach(e => e.onclick = () => ir(e.dataset.v));
  document.querySelectorAll("#main .plano [data-lock]").forEach(e => e.onclick = () => toast("Nivel cerrado: vence primero al monstruo anterior"));
  document.querySelectorAll("#main .plano [tabindex]").forEach(e => e.onkeydown = k => { if (k.key === "Enter" || k.key === " ") { k.preventDefault(); e.onclick(); } });
}

function barrio(id) {
  const b = BARRIOS.find(x => x.id === id);
  $("#main").innerHTML = `<p><button class="linkb" data-v="plano">← Volver a la ciudad</button></p><div class="kicker">Conquistar la ciudad</div><h2>${b.icono} ${esc(b.nombre)}</h2><p class="muted">${esc(b.tema)}</p>
  <div class="ruta mt">${b.niveles.map((n, k) => {
    const h = nivelHecho(n), ab = nivelAbierto(b, k), sig = ab && !h;
    const p = n.piezas.reduce((a, id) => a + sumP(id), 0), m = maxDe(n.piezas);
    const falta = n.piezas.find(id => !hecha(id));
    return `<div class="nivel ${h ? "listo" : sig ? "actual" : ab ? "" : "cerrado"}"><div class="bola">${h ? "✓" : ab ? k + 1 : "🔒"}</div><div class="card enem"><div class="bichos">${n.piezas.map(id => `<figure>${monstruoSVG(id, n.piezas.length > 1 ? 112 : 140, hecha(id) ? "ko" : ab ? "" : "sombra")}<figcaption>${ab ? esc(MONSTRUOS[id].n) : "¿?"}</figcaption></figure>`).join("")}</div><div><h3>${esc(n.titulo)}</h3><p class="muted" style="margin:0 0 8px">${esc(n.desc)}</p>${ab ? n.piezas.map(id => `<p class="fech"><b>${esc(MONSTRUOS[id].n)}${MONSTRUOS[id].jefe ? " · jefe" : ""}:</b> ${esc(MONSTRUOS[id].q)}</p>`).join("") : ""}
      <p style="margin:0">${ab ? `<button class="btn sm ${h ? "alt" : ""}" data-p="${h ? n.piezas[0] : falta}">${h ? "Ver resultado" : pts(falta).length || S.ini[falta] ? "Seguir el combate" : "⚔️ Enfrentar"}</button>` : `<span class="muted">Vence al monstruo anterior para abrirlo.</span>`}
      ${h ? ` <span class="pill" style="background:var(--oksoft);color:#1d6b40">${p} de ${m} puntos</span>` : ""}</p></div></div></div>`;
  }).join("")}</div>`;
  document.querySelectorAll("#main [data-v]").forEach(e => e.onclick = () => ir(e.dataset.v));
  document.querySelectorAll("#main [data-p]").forEach(e => e.onclick = () => ir("p:" + e.dataset.p));
}
const barrioDe = id => BARRIOS.find(b => piezasDe(b).includes(id));
const pieAbierta = id => { const b = barrioDe(id); return nivelAbierto(b, b.niveles.findIndex(n => n.piezas.includes(id))); };
const nivelDe = id => barrioDe(id).niveles.find(n => n.piezas.includes(id));
const libreta = p => `<div class="libreta"><h4>Libreta de pistas</h4><ul>${p.libreta.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`;

/* ---- combate: el monstruo pierde una parte de su energía con cada pregunta resuelta (los puntos no cambian) ---- */
const alAzar = l => l[Math.random() * l.length | 0];
function duelo(id, dice) {
  const M = MONSTRUOS[id], tot = PZ[id].items.length, van = pts(id).length;
  return `<div class="duelo" id="duelo" style="--mc:${M.c}"><div class="lado yo">${avatarSVG(S.av, 112, "todo")}</div><div class="medio"><div class="nom">${esc(M.n)}${M.jefe ? ' <span class="jf">JEFE</span>' : ""}</div>
    <div class="vida" role="img" aria-label="Energía de ${esc(M.n)}: ${tot - van} de ${tot}">${PZ[id].items.map((_, i) => `<i class="${i < tot - van ? "" : "no"}"></i>`).join("")}</div><div class="globo" id="globo">${esc(dice)}</div></div><div class="lado mal">${monstruoSVG(id, 150)}<span class="dano" id="dano"></span></div></div>`;
}
function golpe(id, g) { /* g = puntos de la pregunta; 0 = se equivocó y el monstruo se burla */
  const d = $("#duelo"); if (!d) return; const M = MONSTRUOS[id];
  d.classList.remove("pega", "ataca", "roza"); void d.offsetWidth; d.classList.add(g > 1 ? "pega" : g ? "roza" : "ataca");
  if (g) { const v = d.querySelectorAll(".vida i:not(.no)"); if (v.length) v[v.length - 1].classList.add("no"); }
  $("#dano").textContent = g === 3 ? "¡GOLPE CRÍTICO!" : g === 2 ? "¡Buen golpe!" : g ? "Lo rozaste" : "";
  const queda = d.querySelectorAll(".vida i:not(.no)").length;
  $("#globo").textContent = !queda ? M.cae : g === 3 ? alAzar(["¡Auch! ¡Esa razón dolió!", "¡No puede ser!", "¡Mi punto débil!"]) : g === 2 ? "¡Grr! Usaste una pista…" : g ? "¡Ja! Casi te engaño." : alAzar(M.burla);
  if (!queda) { const c = d.querySelector(".mal .mo"); if (c) c.outerHTML = monstruoSVG(id, 150, "ko"); d.classList.add("fin"); }
}

/* ---- una pieza (estación o caso) ---- */
function pieza(id) {
  const p = PZ[id], n = pts(id).length, b = barrioDe(id), nv = nivelDe(id);
  const cab = `<p><button class="linkb" data-v="b:${b.id}">← ${esc(b.nombre)}</button></p><div class="kicker">${esc(nv.titulo)}</div><h2>${p.icono || "🔎"} ${esc(p.titulo)}</h2>`;
  const ligar = () => document.querySelectorAll("#main [data-v]").forEach(e => e.onclick = () => ir(e.dataset.v));
  if (!S.ini[id] && n === 0) {
    $("#main").innerHTML = cab + `<div class="encuentro" style="--mc:${MONSTRUOS[id].c}">${monstruoSVG(id, 210)}<div><div class="kicker">${MONSTRUOS[id].jefe ? "¡Jefe del barrio!" : "¡Un monstruo te cierra el paso!"}</div><h2>${esc(MONSTRUOS[id].n)}</h2><p>${esc(MONSTRUOS[id].q)}</p><p class="globo">${esc(MONSTRUOS[id].burla[0])}</p></div></div>` + (p.historia ? `<div class="story">${esc(p.historia)}</div>` : "")
      + (p.recuerda ? `<div class="card"><h3>Antes de partir, recuerda</h3><div class="rec">${p.recuerda.map(r => `<div><b>${esc(r[0])}:</b> ${esc(r[1])}</div>`).join("")}</div><p class="muted" style="margin:0;font-size:.9rem">¿Quieres repasar más? Visita la Escuela de Detectives.</p></div>` : "")
      + (p.libreta ? libreta(p) : "")
      + `<p class="mt muted" style="font-size:.9rem">Cada buena respuesta le quita energía al monstruo. Cada pregunta vale 3 puntos: 3 si aciertas a la primera, 2 con la pista y 1 si te mostramos la respuesta. Si hay solo dos opciones, no hay segundo intento: piénsalo bien.</p><p><button class="btn" id="emp">⚔️ ¡A combatir!</button></p>`;
    ligar(); $("#emp").onclick = () => { S.ini[id] = 1; save(); render(); };
    return;
  }
  if (n < p.items.length) {
    $("#main").innerHTML = cab + (p.historia ? (n ? `<details class="story"><summary>Volver a leer la historia</summary>${esc(p.historia)}</details>` : `<div class="story">${esc(p.historia)}</div>`) : "") + (p.libreta ? libreta(p) : "") + duelo(id, S.int && S.int.id === id && S.int.n === n ? alAzar(MONSTRUOS[id].burla) : n ? "¡Todavía no me vences!" : "¡A ver qué tan buen detective eres!") + `<div class="card" id="q"></div>`;
    ligar();
    const dots = `<div class="dots">${p.items.map((_, k) => `<i class="${k < n ? "p" + pts(id)[k] : k === n ? "cur" : ""}"></i>`).join("")}</div>`;
    return pregunta(p.items[n], {
      el: $("#q"), num: n + 1, total: p.items.length, dots, puntos: true,
      /* los intentos se guardan: recargar la página no devuelve los puntos perdidos */
      previo: S.int && S.int.id === id && S.int.n === n ? S.int : null, intento: (a, mal) => { S.int = { id, n, a, mal }; save(); golpe(id, 0); },
      fin: g => { const r0 = miRango(), p0 = premios(); (S.pts[id] = S.pts[id] || []).push(g); S.int = null; save(); sync(); refrescaLado(); golpe(id, g); _gana[id] = [...(_gana[id] || []), ...premios().filter(x => !p0.includes(x))]; if (miRango() > r0) window._asc = miRango(); if (pts(id).length >= PZ[id].items.length) window._cerrado = id; },
      sigTxt: n + 1 < p.items.length ? "Siguiente →" : "¡Monstruo vencido! →", sig: () => render()
    });
  }
  resumen(p, cab, ligar);
}

function resumen(p, cab, ligar) {
  const s = sumP(p.id), m = maxPieza(p.id), nv = nivelDe(p.id), b = barrioDe(p.id);
  const sigP = nv.piezas.find(id => !hecha(id));
  const nivelOk = nivelHecho(nv), brOk = barrioHecho(b);
  const gana = (_gana[p.id] || []).map(aPremio); /* lo ganado en este combate */
  $("#main").innerHTML = cab + `<div class="card enem"><div class="bichos">${monstruoSVG(p.id, 160, "ko")}</div><div><div class="sello ok">¡Vencido!</div><h3 class="mt">${esc(MONSTRUOS[p.id].n)}: “${esc(MONSTRUOS[p.id].cae)}”</h3><h3>${s} de ${m} puntos ${estrella(p.id) ? "· ★ estrella ganada" : ""}</h3>
    <div class="dots">${pts(p.id).map(x => `<i class="p${x}"></i>`).join("")}</div>
    ${nivelOk ? `<p>🎉 <b>${esc(nv.titulo)}</b> superado.${brOk ? ` ¡Despejaste el <b>${esc(b.nombre)}</b>!` : ""}</p>` : ""}
    <div class="ojo">📌 Antes de cerrar, <button class="linkb" id="cpr">copia tu código</button>${S.rec ? "" : ": sin él, tu avance se pierde al cerrar la pestaña"}.</div></div></div>`
    + (gana.length ? `<div class="card mt premio"><h3>🎁 ¡Accesorios desbloqueados!</h3><div class="vest">${gana.map(([f, i]) => `<div class="pz">${miniatura(f, i)}<b>${esc(f[3][i])}</b><small>${esc(f[1])}</small></div>`).join("")}</div><p style="margin:12px 0 0"><button class="btn sm" data-v="placa">Probármelos →</button></p></div>` : "")
    + repaso(p)
    + (p.informe ? `<div class="card mt"><h3>Informe del detective <span class="pill">sin puntaje en la app</span></h3><p>${esc(p.informe)}</p><div class="arr" aria-label="Frases para empezar">${ARRANQUES.map(a => `<button data-arr="${esc(a)}">${esc(a)}</button>`).join("")}</div><textarea class="field" id="inf" maxlength="700" aria-label="${esc(p.informe)}" placeholder="Escribe aquí (2 o 3 oraciones)…">${esc(S.txt[p.id] || "")}</textarea><p class="muted" style="font-size:.85rem">Revisa: ¿di una razón?, ¿puse un ejemplo?, ¿lo entendería alguien que no jugó? <b>No se envía solo</b>: copia tu informe y entrégalo en Classroom.</p></div>` : "")
    + (brOk ? `<div class="card mt"><h3>Último paso: entrega tu informe</h3><p style="margin:0">Revisa que tu respuesta esté escrita. Después copia el informe, pégalo en la tarea de Classroom y entrégala.</p>${classroomHTML(b)}</div>` : "")
    + `<p class="mt">${sigP ? `<button class="btn" data-v="p:${sigP}">⚔️ Siguiente monstruo →</button>` : `<button class="btn" data-v="b:${b.id}">Volver al barrio →</button>`} <button class="btn alt" data-v="plano">Ver la ciudad</button></p>`;
  ligar(); ligaClassroom(); celebra(p.id);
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
  const sec = { s1: "verdad", c1: "verdad", s2: "principios", c2: "principios", c3: "principios", s3: "silogismos", c4: "silogismos" }[p.id.slice(0, 2)] || "falacias";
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
/* condiciones para desbloquear accesorios (claves de AV_FILAS, en avatar.js) */
const vencidos = () => TODAS.filter(hecha).length;
const cumple = c => !c || (c[0] === "r" && c.length === 2 ? miRango() >= +c[1] : c[0] === "n" ? vencidos() >= +c.slice(1) : c === "b*" ? BARRIOS.every(barrioHecho) : c[0] === "b" ? barrioHecho(BARRIOS[c[1] - 1])
  : c === "racha" ? (S.racha || 0) >= 5 : c === "est5" ? TODAS.filter(estrella).length >= 5 : c === "perf" ? PIEZAS.some(p => p.tipo === "caso" && hecha(p.id) && sumP(p.id) === maxPieza(p.id)) : c.startsWith("dial") ? dialogosHechos() >= +c[4] : false);
const condTxt = c => c[0] === "r" && c.length === 2 ? "Llega a " + RANGOS[c[1]].n : c[0] === "n" ? (c === "n1" ? "Vence a tu primer monstruo" : "Vence a " + c.slice(1) + " monstruos") : c === "b*" ? "Une los 4 barrios" : c[0] === "b" ? "Conquista el " + BARRIOS[c[1] - 1].nombre
  : c === "racha" ? "5 seguidas en el Campo de Entrenamiento" : c === "est5" ? "Gana 5 estrellas" : c === "perf" ? "Resuelve un caso sin pistas" : c === "dial1" ? "Termina un diálogo" : "Termina 2 diálogos";
const premios = () => AV_FILAS.flatMap(f => f[4].map((c, i) => c && cumple(c) ? f[0] + ":" + i : "")).filter(Boolean);
const _gana = {}, aPremio = x => { const [k, i] = x.split(":"); return [AV_FILAS.find(f => f[0] === k), +i]; };
const nuevosPremios = () => { const v = S.prem || []; return premios().filter(x => !v.includes(x)).map(aPremio); };
/* recorte de cada figura; sin recorte se ve el detective entero */
const ZONA = { rostro: "cara", pelo: "cara", lupa: "118 70 126 158", lapicera: "-8 112 126 158", medalla: "16 182 90 113", comp: "-14 80 126 158", guantes: "-4 178 92 115" };
/* pestañas de Mi Avatar: [título, filas con figura, filas de color] (claves de AV_FILAS, en avatar.js) */
const AV_TABS = [["Aspecto", ["genero", "pelo"], ["piel", "cpelo"]], ["Rostro", ["rostro"], []], ["Sombreros", ["sombrero"], ["csomb"]], ["Chaquetones", ["modelo"], ["cabrigo"]], ["Lupas", ["lupa"], []],
  ["Guantes", ["guantes"], []], ["Lapiceras", ["lapicera"], []], ["Medallas", ["medalla"], []], ["Compañeros", ["comp"], []], ["Fondos", ["fondo"], []]];
const AV_TINTA = { piel: AV.piel, cpelo: AV.pelo, csomb: AV.cSomb, cabrigo: AV.abrigo };
const filaAv = k => AV_FILAS.find(x => x[0] === k);
function miniatura(f, i) {
  const a = S.av.slice(); a[f[2]] = i; if (f[0] === "rostro" || f[0] === "pelo") a[3] = 0;
  return avatarSVG(a, 100, ZONA[f[0]] || "todo");
}
let _tab = 0;
function placa() {
  const r = miRango(), sig = RANGOS[r + 1], av = S.av, T = AV_TABS[_tab], nue = nuevosPremios(), ab = premios().length, tot = AV_FILAS.reduce((a, x) => a + x[4].filter(Boolean).length, 0);
  const barra = sig ? Math.min(100, Math.round((pctTotal() - RANGOS[r].min) / (sig.min - RANGOS[r].min) * 100)) : 100;
  const esNuevo = (f, i) => nue.some(x => x[0] === f && x[1] === i), hayNuevo = t => nue.some(n => [...t[1], ...t[2]].includes(n[0][0]));
  const datos = (f, i) => { const on = av[f[2]] === i, ok = cumple(f[4][i]); return { on, ok, at: `class="${f[0] in AV_TINTA ? "gota" : "pz"}${on ? " on" : ""}${ok ? "" : " bl"}" data-k="${f[0]}" data-i="${i}" aria-pressed="${on}"` }; };
  const pieza = (f, n, i) => { const d = datos(f, i); return `<button ${d.at}>${miniatura(f, i)}<b>${esc(n)}</b>${d.on ? "<small>Equipado</small>" : !d.ok ? `<small>🔒 ${esc(condTxt(f[4][i]))}</small>` : esNuevo(f, i) ? '<small class="nv">¡Nuevo!</small>' : "<small>Disponible</small>"}</button>`; };
  const color = (f, n, i) => { const d = datos(f, i), t = esc(d.ok ? n : `${n}. ${condTxt(f[4][i])}`); return `<button ${d.at} title="${t}" aria-label="${t}" style="--g:${AV_TINTA[f[0]][i]}">${d.ok ? (esNuevo(f, i) ? "<em></em>" : "") : "🔒"}</button>`; };
  $("#main").innerHTML = `<h2 class="avtit">Mi avatar</h2>
  <div class="avwrap"><div class="avbox">${avatarSVG(av, 270, "todo")}<div class="placa-n">${emblema(r, 40)}<div><b>${esc(S.alias)}</b><small>${esc(RANGOS[r].n)}</small></div></div></div>
  <div class="vestidor"><div class="filas" role="tablist">${AV_TABS.map((t, k) => `<button role="tab" aria-selected="${k === _tab}" class="${k === _tab ? "on" : ""}" data-f="${k}">${t[0]}${hayNuevo(t) ? "<em></em>" : ""}</button>`).join("")}</div>
    <p class="vtx">Has ganado ${ab} de ${tot} premios de la Agencia. Cada monstruo que vences te acerca al siguiente.</p>
    ${T[2].map(filaAv).map(f => `<div class="fcol"><span>${f[1]}</span><div role="group" aria-label="${f[1]}">${f[3].map((n, i) => color(f, n, i)).join("")}</div></div>`).join("")}
    ${T[1].map(filaAv).map(f => `${T[1].length > 1 ? `<h3 class="vsub">${f[1]}</h3>` : ""}<div class="vest">${f[3].map((n, i) => pieza(f, n, i)).join("")}</div>`).join("")}</div></div>
  <div class="card mt"><h3>Mi rango: ${esc(RANGOS[r].n)}</h3><div style="height:12px;background:var(--line);border-radius:9px;overflow:hidden"><div style="height:100%;width:${barra}%;background:linear-gradient(90deg,var(--gold),var(--red))"></div></div>
  <p class="muted" style="margin:6px 0 0">${totalPts()} puntos (${Math.round(pctTotal() * 100)} % de todo el juego). ${sig ? `Siguiente rango: <b>${esc(sig.n)}</b> con el ${Math.round(sig.min * 100)} %.` : "¡Llegaste al rango máximo!"}</p>
  <h3 class="mt">Insignias</h3><div class="ins">${insignias().map(x => `<div class="${x.ok ? "" : "no"}"><span>${x.i}</span>${esc(x.t)}</div>`).join("")}</div></div>
  <div class="card mt"><h3>Monstruos vencidos: ${vencidos()} de ${TODAS.length}</h3><div class="album">${TODAS.map(id => `<figure class="${hecha(id) ? "" : "no"}">${monstruoSVG(id, 96, hecha(id) ? "" : "sombra")}<figcaption>${hecha(id) ? esc(MONSTRUOS[id].n) + "<br>" + (estrella(id) ? "★ " : "") + sumP(id) + "/" + maxPieza(id) : "¿?"}</figcaption></figure>`).join("")}</div></div>`;
  const vistos = () => [...T[1], ...T[2]].forEach(k => verPremios(filaAv(k)));
  document.querySelectorAll("#main [data-f]").forEach(b => b.onclick = () => { vistos(); _tab = +b.dataset.f; const y = scrollY; placa(); scrollTo(0, y); $(`#main [data-f="${_tab}"]`).focus({ preventScroll: true }); });
  document.querySelectorAll("#main [data-k]").forEach(b => b.onclick = () => {
    const i = +b.dataset.i, f = filaAv(b.dataset.k); if (!cumple(f[4][i])) return toast("Para desbloquearlo: " + condTxt(f[4][i]));
    av[f[2]] = i; verPremios(f); save(); sync(); const y = scrollY; placa(); refrescaLado(); $(".top .yo .av").innerHTML = avatarSVG(av, 38); scrollTo(0, y); $(`#main [data-k="${f[0]}"][data-i="${i}"]`).focus({ preventScroll: true });
  });
}
/* los premios de una fila dejan de ser "nuevos" cuando el alumno ya la miró */
function verPremios(f) { S.prem = [...new Set([...(S.prem || []), ...premios().filter(x => x.startsWith(f[0] + ":"))])]; save(); refrescaLado(); }
const copiaTexto = (t, ok) => (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast(ok), () => prompt("Copia este texto:", t));
function copiar() {
  const tx = $("#cd").textContent;
  (navigator.clipboard ? navigator.clipboard.writeText(tx) : Promise.reject()).then(() => toast("Código copiado"), () => { const r = document.createRange(); r.selectNodeContents($("#cd")); getSelection().removeAllRanges(); getSelection().addRange(r); toast("Seleccionado: presiona Ctrl+C"); });
}

/* ---- informe para Classroom: uno por barrio, con lo que el profesor necesita para poner nota ---- */
const conTexto = b => piezasDe(b).map(id => PZ[id]).filter(p => p.informe);
const textoDe = p => (S.txt[p.id] || "").trim();
const faltaEscribir = b => conTexto(b).filter(p => hecha(p.id) && !textoDe(p));
function informeClassroom(b) {
  const ids = piezasDe(b);
  return ["INFORME DE DETECTIVE · Filosofía 7°",
    [`Actividad: ${b.nombre} · ${b.tema}`, `Detective: ${S.alias}`, `Curso: ${etiquetaCurso(S.curso)}`, `Fecha del informe: ${new Date().toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" })}`].join("\n"),
    [`Casos terminados: ${ids.filter(hecha).length} de ${ids.length}`, `Puntos del barrio: ${ids.reduce((a, id) => a + sumP(id), 0)} de ${maxDe(ids)}`, ...ids.map(id => `- ${PZ[id].titulo}: ${hecha(id) ? sumP(id) + " de " + maxPieza(id) : "sin terminar"}`)].join("\n"),
    ...conTexto(b).map(p => `${p.informe}\nRespuesta: ${textoDe(p) || "(sin responder)"}`),
    "Código: " + codigo()].join("\n\n");
}
const copiaClassroom = b => {
  if (faltaEscribir(b).length && !confirm("Te falta escribir una respuesta. ¿Copiar el informe igual?")) return;
  copiaTexto(informeClassroom(b), "Informe copiado: pégalo en la tarea de Classroom");
};
function classroomHTML(b) {
  const n = piezasDe(b).filter(hecha).length, m = piezasDe(b).length; if (!n) return "";
  return `<div class="noprint" style="margin:10px 0 4px"><button class="btn sm teal" data-cl="${b.id}">📋 Copiar informe para Classroom</button> <span style="font-size:.92rem;display:block;margin-top:6px">${n === m ? "Barrio completo." : `Llevas ${n} de ${m} casos terminados.`} Pégalo en la tarea de Classroom y entrégala.</span></div>`;
}
const ligaClassroom = () => document.querySelectorAll("#main [data-cl]").forEach(x => x.onclick = () => copiaClassroom(BARRIOS.find(b => b.id === x.dataset.cl)));

/* ---- informe ---- */
function informe() {
  $("#main").innerHTML = `<div class="kicker">Informes</div><h2>${esc(S.alias)} · ${esc(RANGOS[miRango()].n)}</h2>
  ${BARRIOS.map(b => `<h3 class="mt">${b.icono} ${esc(b.nombre)} <span class="muted" style="font-size:.9rem">· ${esc(b.tema)}</span></h3>
  <table><tr><th>Nivel</th><th>Puntos</th><th></th></tr>${b.niveles.map(n => {
    const h = nivelHecho(n); return `<tr><td>${esc(n.titulo)}</td><td>${h ? n.piezas.reduce((a, id) => a + sumP(id), 0) + " de " + maxDe(n.piezas) : '<span class="muted">sin terminar</span>'}</td><td>${n.piezas.every(id => estrella(id)) && h ? "★" : ""}</td></tr>`;
  }).join("")}</table>${classroomHTML(b)}`).join("")}
  <p class="mt"><b>Total: ${totalPts()} de ${maxDe(TODAS)} puntos</b> (${Math.round(pctTotal() * 100)} %)</p>
  ${PIEZAS.filter(p => p.informe && hecha(p.id)).map(p => `<div class="inf"><b>${esc(p.titulo)}</b><br><span class="muted">${esc(p.informe)}</span><textarea class="field noprint" data-tx="${p.id}" maxlength="700" aria-label="${esc(p.informe)}" placeholder="Escribe aquí (2 o 3 oraciones)…">${esc(S.txt[p.id] || "")}</textarea><div class="soloimp">${esc(S.txt[p.id] || "")}</div></div>`).join("")}
  ${dialogosHTML()}
  <div class="card mt"><h3>Mi código (para continuar o para mi profesor)</h3><p class="muted">Cópialo cuando tu profesor lo pida y antes de cerrar la pestaña. Guarda tu avance y tu avatar, pero no tus textos escritos: si vas a seguir en otro momento, cópialos antes o escríbelos de nuevo aquí arriba.</p><p style="font-size:.92rem" class="noprint"><label><input type="checkbox" id="rec" ${S.rec ? "checked" : ""}> Recordar mi avance en este computador (solo si es tuyo)</label></p><div class="code" id="cd">${codigo()}</div><p><button class="btn sm teal" id="cp">Copiar código</button> <button class="btn sm teal" id="cpi">Copiar informe completo</button> <button class="btn sm alt noprint" onclick="window.print()">Imprimir informe</button></p></div>`;
  $("#cp").onclick = copiar; ligaClassroom();
  document.querySelectorAll("[data-tx]").forEach(t => t.oninput = () => { S.txt[t.dataset.tx] = t.value; t.nextElementSibling.textContent = t.value; save(); });
  $("#rec").onchange = e => { S.rec = e.target.checked; if (!S.rec) olvidar(claveS(S)); save(); toast(S.rec ? "Tu avance quedará guardado en este computador" : "Este computador ya no recordará tu avance"); };
  $("#cpi").onclick = () => copiaTexto([`Informe de ${S.alias} (${RANGOS[miRango()].n}) · ${totalPts()} de ${maxDe(TODAS)} puntos`,
    ...PIEZAS.filter(p => p.informe && S.txt[p.id]).map(p => `${p.titulo}\n${p.informe}\n${S.txt[p.id]}`), ...dialogosTexto(), "Código: " + codigo()].join("\n\n"), "Informe copiado: pégalo donde te pida tu profesor");
}
