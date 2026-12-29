/* ============================================================
   PANEL DEL PROFESOR  (abrir index.html#profesor)
   Dos modos:
   · Con nube (Firebase configurado): entras con tu cuenta de Google de un dominio del colegio, creas tus cursos
     y ves el avance de tus alumnos en vivo. En la nube solo hay alias, curso y puntajes.
   · Sin nube: pegas los códigos de resultado que copian los alumnos; todo queda en este navegador.
   En ambos modos la lista del curso y los nombres vinculados a cada alias quedan SOLO en este computador.
   El correo del curso es un dato de contacto.
   ============================================================ */
function profesor() {
  const nube = Nube.activa;
  const KEY = "dv7_prof3";
  let D = {}; try { D = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { }
  D.cursos = nube ? {} : (D.cursos || {}); D.al = nube ? {} : (D.al || {}); D.ex = D.ex || 60; D.ambito = D.ambito || "b1"; D.cur = D.cur || "";
  D.listas = D.listas || {}; D.vinc = D.vinc || {}; D.loc = D.loc || {}; /* loc: códigos pegados a mano cuando se usa la nube (alumno que cambió de computador) */
  if (!nube && !D.cursos[D.cur]) D.cur = Object.keys(D.cursos)[0] || "";
  const grabar = () => localStorage.setItem(KEY, JSON.stringify({ cursos: nube ? {} : D.cursos, al: nube ? {} : D.al, ex: D.ex, ambito: D.ambito, cur: D.cur, listas: D.listas, vinc: D.vinc, loc: D.loc }));
  const sel = new Set(), abiertos = new Set();
  let editando = false, editLista = false, verDif = false, user = null, resRaw = [], ajRaw = [], offs = [], offC = null, vivo = true;
  const AMB = [["b1", "Taller U1 · Barrio Verdad"], ["b2", "Taller U2 · Barrio Principios"], ["b3", "Tarea U2 · Barrio Silogismos"], ["b4", "Repaso · Barrio Falacias"], ["todo", "Todo el juego"]];
  const idsAmbito = a => a === "todo" ? TODAS : piezasDe(BARRIOS.find(b => b.id === a));
  const notaDe = (pc, ex) => { pc = Math.max(0, Math.min(1, pc)); const v = pc >= ex ? 4 + 3 * (pc - ex) / (1 - ex) : 1 + 3 * pc / ex; return Math.round(v * 10) / 10; };
  const AZ = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const nuevoCodigo = (col, nom) => { let r = ""; for (let i = 0; i < 3; i++) r += AZ[Math.random() * AZ.length | 0]; return col + nom + "." + r + chkCurso(col + nom + r); };
  const kAl = (cur, alias) => cur + "|" + alias;
  let offU = null;
  const salirPanel = () => { vivo = false; offs.forEach(f => f()); offs = []; if (offC) offC(); offC = null; if (offU) offU(); offU = null; window._salirPanel = null; };
  if (window._salirPanel) window._salirPanel();
  window._salirPanel = salirPanel;

  /* ---- datos en la nube: se reconstruyen con cada cambio ---- */
  const rearma = () => {
    D.al = {};
    const todos = Object.fromEntries(resRaw.map(r => [r.alias, r]));
    const resp = c => { const r = leerCodigo(c); return r.error ? -1 : respondidas(r.pt); };
    Object.entries(D.loc).forEach(([k, l]) => { const [c, al] = k.split("|"); if (c === D.cur && (!todos[al] || resp(l.codigo) > resp(todos[al].codigo))) todos[al] = { alias: al, ...l }; }); /* gana el más avanzado */
    Object.values(todos).forEach(r => { const k = kAl(D.cur, r.alias); D.al[k] = { curso: D.cur, codigo: r.codigo, fecha: r.fecha, nombre: D.vinc[k] || "", aj: ajRaw.filter(a => a.alias === r.alias).sort((a, b) => a.f - b.f) }; });
  };
  const subCurso = () => {
    offs.forEach(f => f()); offs = []; resRaw = []; ajRaw = []; D.al = {};
    if (!D.cur) return;
    offs.push(Nube.onResultados(D.cur, l => { resRaw = l; rearma(); repinta(); }));
    offs.push(Nube.onAjustes(D.cur, l => { ajRaw = l; rearma(); repinta(); }));
  };
  const repinta = () => { if (!vivo) return; const a = document.activeElement; if (a && /^(INPUT|TEXTAREA)$/.test(a.tagName) && a.type !== "checkbox" && a.value) { setTimeout(repinta, 2500); return; } pinta(); };
  const addAj = async (k, o) => { const a = D.al[k]; if (nube) await Nube.addAjuste(D.cur, { alias: a.codigo ? leerCodigo(a.codigo).alias : k.split("|")[1], ...o }); else { a.aj.push(o); grabar(); pinta(); } };
  const delAj = async (k, i) => { const a = D.al[k]; if (nube) await Nube.delAjuste(D.cur, a.aj[i].id); else { a.aj.splice(i, 1); grabar(); pinta(); } };

  const calc = a => {
    const r = leerCodigo(a.codigo); if (r.error) return null;
    const ids = idsAmbito(D.ambito), max = maxDe(ids);
    const app = ids.reduce((s, id) => s + (r.pt[id] || []).reduce((x, y) => x + y, 0), 0);
    const aj = (a.aj || []).filter(x => x.amb === D.ambito).reduce((s, x) => s + x.p, 0);
    const tot = app + aj, pc = tot / max;
    const pctAll = TODAS.reduce((s, id) => s + (r.pt[id] || []).reduce((x, y) => x + y, 0), 0) / maxDe(TODAS);
    return { r, app, aj, tot, max, pc, nota: notaDe(pc, D.ex / 100), rango: RANGOS[rangoIdx(pctAll)].n };
  };
  const nivelesHTML = (r, b) => b.niveles.map(n => {
    const resp = n.piezas.reduce((s, id) => s + (r.pt[id] || []).length, 0), tot = n.piezas.reduce((s, id) => s + PZ[id].items.length, 0);
    return `<span title="${esc(n.titulo)}: ${resp}/${tot}" style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${resp === tot ? "#2e8b57" : resp ? "#c58a12" : "#ddd"};margin-right:3px"></span>`;
  }).join("");

  /* qué preguntas cuestan más: promedio del curso por pregunta, en el ámbito elegido */
  const dificiles = claves => {
    const ps = claves.map(k => leerCodigo(D.al[k].codigo)).filter(r => !r.error), l = [];
    idsAmbito(D.ambito).forEach(id => PZ[id].items.forEach((it, i) => {
      const v = ps.map(r => (r.pt[id] || [])[i]).filter(Boolean); if (!v.length) return;
      l.push({ it, t: PZ[id].titulo, i, n: v.length, pc: v.filter(x => x === 3).length / v.length });
    }));
    return l.sort((a, b) => a.pc - b.pc || b.n - a.n).filter(x => x.pc < 1).slice(0, 6);
  };
  const difHTML = claves => {
    const l = dificiles(claves);
    return `<details class="card mt" id="dif" ${verDif ? "open" : ""}><summary style="cursor:pointer;font-weight:800">🎯 Qué conviene repasar con el curso</summary>${l.length ? `<p class="muted">Preguntas del ámbito elegido con menos aciertos a la primera. Con pocas respuestas, tómalo solo como indicio.</p>${l.map(x => `<div class="inf"><b>${Math.round(x.pc * 100)} % a la primera</b> <span class="muted">· ${x.n} ${x.n === 1 ? "respuesta" : "respuestas"} · ${esc(x.t)}, pregunta ${x.i + 1}</span><br>${esc(x.it.q)}<br><span class="muted">${esc(x.it.porque)}</span></div>`).join("")}` : '<p class="muted">Aún no hay preguntas falladas en este ámbito.</p>'}</details>`;
  };

  const pinta = msg => {
    if (nube && !user) {
      $("#root").innerHTML = `<div class="center"><div class="card intro" style="max-width:520px;text-align:center">
        <img src="logo-csb.png" alt="" style="width:60px"><div class="kicker">Panel del profesor</div><h2>Detectives de la Verdad</h2>
        <p class="muted">Entra con tu cuenta de Google del colegio (${DOMINIOS_DOCENTES.map(d => "@" + d).join(", ")}). Verás solo los cursos que tú crees.</p>
        <button class="btn" id="lg">Entrar con Google</button>
        ${Nube.error ? `<p style="color:var(--red);font-weight:700">${esc(Nube.error)}</p>` : ""}
        <p class="mt"><a href="#" id="volver">Volver a la app</a></p></div></div>`;
      $("#lg").onclick = async () => { await Nube.entrar(); pinta(); };
      $("#volver").onclick = e => { e.preventDefault(); salirPanel(); location.hash = ""; };
      return;
    }
    const C = D.cursos[D.cur];
    const claves = Object.keys(D.al).filter(k => D.al[k].curso === D.cur);
    const usados = new Set(claves.map(k => D.al[k].nombre).filter(Boolean));
    const filas = claves.map(k => {
      const a = D.al[k], c = calc(a); if (!c) return "";
      const open = abiertos.has(k), lista = (C && C.lista) || [];
      const sel1 = lista.length
        ? `<select class="field" data-nom="${esc(k)}" style="padding:4px 8px;font-size:.88rem"><option value="">— ¿Quién es? —</option>${lista.filter(n => n === a.nombre || !usados.has(n)).map(n => `<option ${n === a.nombre ? "selected" : ""}>${esc(n)}</option>`).join("")}</select>`
        : `<input class="field" data-nom="${esc(k)}" placeholder="Nombre real (opcional)" value="${esc(a.nombre || "")}" style="padding:4px 8px;font-size:.88rem">`;
      return `<tr>
        <td><input type="checkbox" data-s="${esc(k)}" ${sel.has(k) ? "checked" : ""}></td>
        <td><div style="display:flex;align-items:center;gap:8px"><div style="width:42px;height:50px;overflow:hidden;background:#f1e8d5;border-radius:8px">${avatarSVG(c.r.av, 40)}</div><div>${sel1}<div class="muted" style="font-size:.78rem">${esc(c.r.alias)} · ${esc(c.rango)}</div></div></div></td>
        <td style="white-space:nowrap">${BARRIOS.map(b => `<div title="${esc(b.nombre)}">${b.icono} ${nivelesHTML(c.r, b)}</div>`).join("")}</td>
        <td>${c.app} / ${c.max}</td>
        <td style="white-space:nowrap"><button class="btn sm alt" data-q="${esc(k)}" data-v="-1">−1</button> <b style="display:inline-block;min-width:26px;text-align:center;color:${c.aj < 0 ? "var(--red)" : c.aj > 0 ? "var(--ok)" : "inherit"}">${c.aj > 0 ? "+" : ""}${c.aj}</b> <button class="btn sm alt" data-q="${esc(k)}" data-v="1">+1</button><br><button class="linkb" data-h="${esc(k)}">${open ? "ocultar" : "historial"}</button></td>
        <td><b>${c.tot}</b> <span class="muted">(${Math.round(c.pc * 100)} %)</span></td>
        <td><b style="font-size:1.1rem">${c.nota.toFixed(1)}</b></td>
        <td class="muted" style="font-size:.78rem">${a.fecha ? new Date(a.fecha).toLocaleString("es-CL", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : ""}</td>
        <td><button class="btn sm alt" data-x="${esc(k)}" title="Quitar de la lista">✕</button></td></tr>`
        + (open ? `<tr><td></td><td colspan="8" style="background:#fff"><b>Ajustes de ${esc(a.nombre || c.r.alias)}</b>${(a.aj || []).length ? a.aj.map((x, i) => `<div style="font-size:.9rem">${new Date(x.f).toLocaleDateString("es-CL")} · <b style="color:${x.p < 0 ? "var(--red)" : "var(--ok)"}">${x.p > 0 ? "+" : ""}${x.p}</b> (${esc((AMB.find(z => z[0] === x.amb) || ["", "?"])[1])}) ${esc(x.m || "")} <button class="linkb" data-ea="${esc(k)}" data-i="${i}">borrar</button></div>`).join("") : '<div class="muted">Sin ajustes.</div>'}</td></tr>` : "");
    }).join("");
    const sinCodigo = C && C.lista ? C.lista.filter(n => !usados.has(n)) : [];
    const cursosOpts = Object.keys(D.cursos).map(k => `<option value="${esc(k)}" ${k === D.cur ? "selected" : ""}>${esc(COLEGIOS[D.cursos[k].col])} · ${esc(D.cursos[k].nombre)}</option>`).join("");
    $("#root").innerHTML = `<div style="max-width:1180px;margin:0 auto;padding:24px 18px 80px">
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><div class="kicker">Panel del profesor${nube ? " · en vivo" : " · modo local"}</div><span style="flex:1"></span>${nube && user ? `<span class="muted" style="font-size:.85rem">${esc(user.email)}</span> <button class="btn sm alt" id="out">Cerrar sesión</button>` : ""}</div>
      <h2>Mis cursos y resultados</h2>
      <p class="muted">${nube ? "Crea tus cursos y entrega a los alumnos el código de cada uno: su avance llega solo y se actualiza en vivo." : "Crea tus cursos, entrega a los alumnos el código de cada uno y pega aquí los códigos de resultado que ellos copian desde “Mi placa”. Cada resultado cae solo en su curso."} La lista del curso y los nombres que vincules quedan solo en este computador. <a href="#" id="volver">Volver a la app</a></p>
      ${msg ? `<div class="fbbox no" style="margin-bottom:12px">${msg}</div>` : ""}
      <div class="card">
        <h3 style="margin-top:0">Mis cursos ${Object.keys(D.cursos).length ? "" : "· crea el primero"}</h3>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:end">
          ${Object.keys(D.cursos).length ? `<label>Curso activo<br><select class="field" id="cur" style="width:auto">${cursosOpts}</select></label>` : ""}
          <button class="btn sm ${editando ? "alt" : ""}" id="nuevoC">${editando ? "Cancelar" : "+ Crear curso"}</button>
          ${C ? `<button class="btn sm alt" id="delC">Eliminar este curso</button>` : ""}
        </div>
        ${editando ? `<div class="grid g2 mt"><div>
            <label>Colegio<select class="field" id="nc"><option value="SB">San Benito</option><option value="SA">San Anselmo</option><option value="SL">San Lorenzo</option></select></label>
            <label>Nombre corto del curso (ej. 7A, 8B)<input class="field" id="nn" maxlength="4" placeholder="7A"></label>
            <label>Tu nombre<input class="field" id="np" placeholder="Nombre del profesor o profesora" value="${esc(user ? user.nombre : "")}"></label>
            <label>Tu correo (dato de contacto)<input class="field" id="nm" type="email" placeholder="nombre@colegiosanbenito.org" value="${esc(user ? user.email : "")}"></label></div>
          <div><label>Lista del curso (un nombre por línea; solo en este computador)<textarea class="field" id="nl" style="min-height:190px" placeholder="Apellido Nombre\nApellido Nombre"></textarea></label>
            <p><button class="btn" id="crear">Crear curso</button></p></div></div>` : ""}
        ${C && !editando ? `<div class="grid g2 mt"><div class="card" style="box-shadow:none"><div class="muted" style="font-size:.8rem;font-weight:800;letter-spacing:.08em">CÓDIGO PARA LOS ALUMNOS</div>
            <div class="code" id="cc" style="font-size:1.5rem;text-align:center">${esc(D.cur)}</div>
            <p style="margin:8px 0 0"><button class="btn sm teal" id="cpc">Copiar código</button> <button class="btn sm alt" id="cpl">Copiar enlace</button></p>
            <p class="muted" style="font-size:.82rem;margin:8px 0 0">El enlace lleva el código ya escrito (funciona cuando la app esté publicada). ${esc(COLEGIOS[C.col])} · ${esc(C.prof || "")} ${C.mail ? "· " + esc(C.mail) : ""}</p></div>
          <div><b>Lista del curso:</b> ${C.lista.length} alumnos · <b>${claves.length}</b> con resultado.
            ${sinCodigo.length && claves.length ? `<p class="muted" style="font-size:.88rem;margin:6px 0 0"><b>Sin vincular aún:</b> ${sinCodigo.map(esc).join(", ")}</p>` : ""}
            ${editLista ? `<textarea class="field" id="lt" aria-label="Lista del curso, un nombre por línea" style="min-height:170px;margin-top:8px" placeholder="Un nombre por línea">${esc(C.lista.join("\n"))}</textarea><p style="margin:8px 0 0"><button class="btn sm" id="lg2">Guardar lista</button> <button class="btn sm alt" id="lc">Cancelar</button></p>` : `<p style="margin:8px 0 0"><button class="linkb" id="edl">Editar lista</button></p>`}</div></div>` : ""}
      </div>
      ${C && !editando ? `
      ${`<div class="card mt">${nube ? '<p class="muted" style="margin-top:0">¿Un alumno siguió en otro computador y su avance no llega? Pide su código y pégalo aquí. Queda guardado solo en este computador.</p>' : ""}<textarea class="field" id="ta" aria-label="Códigos de resultado" placeholder="DV7-LinceAzul42-${esc(D.cur)}-10010000-3322…-XXXX"></textarea>
        <p style="margin-bottom:0"><button class="btn sm" id="add">Cargar códigos de resultado</button></p></div>`}
      <div class="card mt" style="display:flex;flex-wrap:wrap;gap:14px;align-items:end">
        <label>Evaluar<br><select class="field" id="amb" style="width:auto">${AMB.map(([v, n]) => `<option value="${v}" ${D.ambito === v ? "selected" : ""}>${n}</option>`).join("")}</select></label>
        <label>Exigencia %<br><input class="field" id="ex" type="number" min="30" max="80" value="${D.ex}" style="width:80px"></label>
        <button class="btn sm alt" id="csv">Descargar CSV de este curso</button>
        <span style="flex:1"></span>
        <div><b>Asignar puntos a los ${sel.size} seleccionados:</b><br><input class="field" id="ap" type="number" value="1" style="width:80px;display:inline-block"> <input class="field" id="am" placeholder="Motivo (opcional)" style="width:220px;display:inline-block"> <button class="btn sm" id="aplicar" ${sel.size ? "" : "disabled"}>Aplicar</button></div>
      </div>
      <table class="mt"><tr><th><input type="checkbox" id="todos"></th><th>Alumno</th><th>Niveles<br>(un renglón por barrio)</th><th>Puntos app</th><th>Ajuste (±)</th><th>Total</th><th>Nota</th><th>Última<br>actualización</th><th></th></tr>${filas || `<tr><td colspan="9" class="muted">Aún no hay resultados de este curso. ${nube ? "Llegarán solos cuando los alumnos entren con el código del curso." : "Pega códigos arriba."}</td></tr>`}</table>
      ${difHTML(claves)}
      <p class="muted mt" style="font-size:.86rem">Nota = escala lineal con la exigencia indicada (4,0 al alcanzarla; 7,0 con todos los puntos), sobre los puntos de la app más tus ajustes del ámbito elegido. Los puntos que asignas valen solo para el ámbito seleccionado al asignarlos. El código de resultado no es una protección fuerte contra trampas.</p>` : ""}
    </div>`;
    $("#volver").onclick = e => { e.preventDefault(); salirPanel(); location.hash = ""; };
    if ($("#out")) $("#out").onclick = () => Nube.salir();
    if ($("#cur")) $("#cur").onchange = e => { D.cur = e.target.value; editLista = false; sel.clear(); grabar(); if (nube) subCurso(); pinta(); };
    $("#nuevoC").onclick = () => { editando = !editando; pinta(); };
    if ($("#delC")) $("#delC").onclick = async () => {
      if (!confirm("¿Eliminar este curso y todos sus resultados" + (nube ? " de la nube" : " de este computador") + "? No se puede deshacer.")) return;
      const id = D.cur;
      if (nube) { await Nube.borrarCurso(id); } else { Object.keys(D.al).filter(k => D.al[k].curso === id).forEach(k => delete D.al[k]); delete D.cursos[id]; D.cur = Object.keys(D.cursos)[0] || ""; }
      delete D.listas[id]; [D.vinc, D.loc].forEach(o => Object.keys(o).filter(k => k.startsWith(id + "|")).forEach(k => delete o[k])); grabar(); pinta();
    };
    if ($("#crear")) $("#crear").onclick = async () => {
      const col = $("#nc").value, nom = $("#nn").value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4);
      if (!nom) return pinta("Escribe un nombre corto para el curso (por ejemplo 7A).");
      const id = nuevoCodigo(col, nom), prof = $("#np").value.trim(), mail = $("#nm").value.trim(), lista = $("#nl").value.split(/\n/).map(x => x.trim()).filter(Boolean);
      D.listas[id] = lista;
      try {
        if (nube) await Nube.crearCurso(id, { col, nombre: nom, prof });
        else D.cursos[id] = { col, nombre: nom, prof, mail, lista, creado: Date.now() };
      } catch (e) { delete D.listas[id]; return pinta("No se pudo crear el curso (" + (e.message || e) + ")."); }
      D.cur = id; editando = false; grabar(); if (nube) subCurso(); pinta("Curso creado. Entrega el código " + id + " a tus alumnos.");
    };
    if ($("#edl")) $("#edl").onclick = () => { editLista = true; pinta(); $("#lt").focus(); };
    if ($("#lt")) {
      $("#lg2").onclick = () => { C.lista = $("#lt").value.split(/\n/).map(x => x.trim()).filter(Boolean); D.listas[D.cur] = C.lista; editLista = false; grabar(); pinta(); };
      $("#lc").onclick = () => { editLista = false; pinta(); };
    }
    if ($("#cpc")) {
      $("#cpc").onclick = () => navigator.clipboard.writeText(D.cur).then(() => toast("Código copiado"), () => toast("Selecciona el código y presiona Ctrl+C"));
      $("#cpl").onclick = () => { const u = location.href.split("#")[0] + "#curso=" + D.cur; navigator.clipboard.writeText(u).then(() => toast("Enlace copiado"), () => prompt("Copia el enlace:", u)); };
    }
    if (!C || editando) return;
    if ($("#add")) $("#add").onclick = () => {
      const l = $("#ta").value.split(/\s+/).filter(Boolean); let ok = 0; const mal = [];
      l.forEach(c => {
        const r = leerCodigo(c); if (r.error) { mal.push(`${esc(c.slice(0, 20))}… (${r.error})`); return; }
        if (r.curso !== D.cur) { mal.push(`${esc(r.alias)} es del curso ${esc(etiquetaCurso(r.curso))}${r.curso === "SC" ? " (sin curso)" : ""}, no de este`); return; }
        if (nube) { D.loc[kAl(D.cur, r.alias)] = { codigo: c, fecha: Date.now() }; ok++; return; }
        const k = kAl(D.cur, r.alias), a = D.al[k] || (D.al[k] = { curso: D.cur, aj: [] }); a.codigo = c; a.fecha = Date.now(); ok++;
      });
      if (nube) rearma();
      grabar(); pinta(`${ok} código(s) cargado(s).` + (mal.length ? " No cargados: " + mal.join("; ") + "." : ""));
    };
    $("#dif").ontoggle = e => { verDif = e.target.open; };
    $("#amb").onchange = e => { D.ambito = e.target.value; grabar(); pinta(); };
    $("#ex").onchange = e => { D.ex = Math.min(80, Math.max(30, +e.target.value || 60)); grabar(); pinta(); };
    $("#todos").onchange = e => { claves.forEach(k => e.target.checked ? sel.add(k) : sel.delete(k)); pinta(); };
    $("#aplicar").onclick = async () => {
      const p = parseInt($("#ap").value, 10); if (!p) return; const m = $("#am").value.trim(), n = sel.size;
      for (const k of [...sel]) await addAj(k, { p, m, f: Date.now(), amb: D.ambito });
      pinta(`${p > 0 ? "+" : ""}${p} punto(s) asignado(s) a ${n} alumno(s).`);
    };
    document.querySelectorAll("[data-s]").forEach(c => c.onchange = () => { c.checked ? sel.add(c.dataset.s) : sel.delete(c.dataset.s); pinta(); });
    document.querySelectorAll("[data-nom]").forEach(i => i.onchange = () => { const k = i.dataset.nom; D.al[k].nombre = i.value; D.vinc[k] = i.value; grabar(); pinta(); });
    document.querySelectorAll("[data-q]").forEach(b => b.onclick = () => addAj(b.dataset.q, { p: +b.dataset.v, m: "", f: Date.now(), amb: D.ambito }));
    document.querySelectorAll("[data-h]").forEach(b => b.onclick = () => { abiertos.has(b.dataset.h) ? abiertos.delete(b.dataset.h) : abiertos.add(b.dataset.h); pinta(); });
    document.querySelectorAll("[data-ea]").forEach(b => b.onclick = () => delAj(b.dataset.ea, +b.dataset.i));
    document.querySelectorAll("[data-x]").forEach(b => b.onclick = async () => {
      if (!confirm("¿Quitar a este alumno de la lista (con sus ajustes)?")) return; const k = b.dataset.x;
      delete D.loc[k];
      if (nube) await Nube.delResultado(D.cur, k.split("|")[1]); else delete D.al[k];
      delete D.vinc[k]; sel.delete(k); if (nube) rearma(); grabar(); pinta();
    });
    $("#csv").onclick = () => {
      const rows = [["Colegio", "Curso", "Profesor", "Nombre", "Alias", "Ámbito", "Puntos app", "Ajuste", "Total", "Máximo", "Porcentaje", "Nota"]];
      claves.forEach(k => { const a = D.al[k], c = calc(a); if (c) rows.push([COLEGIOS[C.col], C.nombre, C.prof || "", a.nombre || "", c.r.alias, AMB.find(z => z[0] === D.ambito)[1], c.app, c.aj, c.tot, c.max, Math.round(c.pc * 100), c.nota.toFixed(1).replace(".", ",")]); });
      const csv = "﻿" + rows.map(r => r.map(x => '"' + String(x).replace(/"/g, '""') + '"').join(";")).join("\r\n");
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = `resultados-${C.nombre}.csv`; a.click();
    };
  };

  if (nube) {
    Nube.listo.then(() => {
      if (!Nube.activa) { $("#root").innerHTML = `<div class="center"><div class="card intro"><h3>Sin conexión con la nube</h3><p>${esc(Nube.error)}</p></div></div>`; return; }
      if (!vivo) return;
      offU = Nube.onUsuario(u => {
        user = u; offs.forEach(f => f()); offs = []; if (offC) { offC(); offC = null; }
        if (u) {
          offC = Nube.onCursos(list => {
            D.cursos = {}; list.forEach(c => { D.cursos[c.id] = { col: c.col, nombre: c.nombre, prof: c.prof, mail: c.ownerEmail, lista: (D.listas[c.id] = D.listas[c.id] || []) }; });
            if (!D.cursos[D.cur]) D.cur = Object.keys(D.cursos)[0] || "";
            subCurso(); repinta();
          });
        } else { D.cursos = {}; D.al = {}; }
        repinta();
      });
    });
    $("#root").innerHTML = '<div class="center"><div class="card intro">Conectando con la nube…</div></div>';
  } else pinta();
}
