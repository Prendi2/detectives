/* ============================================================
   NUBE (opcional): Firebase Auth + Firestore.
   - Sin firebase-config.js válido  → la app funciona en modo local (códigos que se pegan).
   - Con FIREBASE_CONFIG            → alumnos envían su avance solos; el profesor entra con Google
                                      (solo cuentas de los dominios permitidos) y lo ve en vivo.
   - FIREBASE_CONFIG = {simulada:true} → simula la nube en este navegador (solo para probar).
   Datos en la nube: alias, curso y puntajes. Sin nombres de alumnos, sin lista de curso.
   ============================================================ */
const DOMINIOS_DOCENTES = ["colegiosanbenito.org", "manquehue.org", "colegiosananselmo.org"];
const Nube = (() => {
  const cfg = (typeof FIREBASE_CONFIG !== "undefined" && FIREBASE_CONFIG) ? FIREBASE_CONFIG : null;
  const N = { activa: !!cfg, modo: !cfg ? null : cfg.simulada ? "sim" : "firebase", error: "" };
  if (!cfg) return N;
  const esDocente = email => !!email && DOMINIOS_DOCENTES.some(d => email.toLowerCase().endsWith("@" + d));

  /* ---------------- SIMULADA (solo pruebas, un solo navegador) ---------------- */
  if (cfg.simulada) {
    const K = "dv7_sim";
    const leer = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; } };
    const esc = s => { const d = leer(); d.cursos = d.cursos || {}; d.res = d.res || {}; d.aj = d.aj || {}; return d; };
    const grab = d => localStorage.setItem(K, JSON.stringify(d));
    const uidSim = () => { let u = sessionStorage.getItem("dv7_simuid"); if (!u) { u = "u" + Math.random().toString(36).slice(2, 10); sessionStorage.setItem("dv7_simuid", u); } return u; };
    const suscribe = (fn, cb) => { let ult = null; const t = () => { const v = JSON.stringify(fn()); if (v !== ult) { ult = v; cb(JSON.parse(v)); } }; t(); const id = setInterval(t, 600); return () => clearInterval(id); };
    let usuario = null; try { usuario = JSON.parse(sessionStorage.getItem("dv7_simusr")); } catch (e) { }
    const obs = []; const avisa = () => obs.forEach(f => f(usuario));
    N.listo = Promise.resolve();
    N.cursoInfo = async id => { const c = esc().cursos[id]; return c ? { col: c.col, nombre: c.nombre } : null; };
    N.enviar = async d => {
      const x = esc(), c = x.cursos[d.curso]; if (!c) return { error: "curso" };
      x.res[d.curso] = x.res[d.curso] || {}; const o = x.res[d.curso][d.alias];
      if (o && o.uid !== uidSim()) return { error: "ocupado" };
      x.res[d.curso][d.alias] = { alias: d.alias, uid: uidSim(), codigo: d.codigo, fecha: Date.now() }; grab(x); return { ok: true };
    };
    N.onUsuario = cb => { obs.push(cb); cb(usuario); return () => obs.splice(obs.indexOf(cb), 1); };
    N.entrar = async () => {
      const e = (prompt("SIMULACIÓN: escribe un correo de docente (ej. nombre@colegiosanbenito.org)") || "").trim();
      if (!esDocente(e)) { N.error = "Ese correo no es de un dominio permitido."; avisa(); return; }
      usuario = { email: e, nombre: e.split("@")[0], uid: "d_" + e }; sessionStorage.setItem("dv7_simusr", JSON.stringify(usuario)); N.error = ""; avisa();
    };
    N.salir = async () => { usuario = null; sessionStorage.removeItem("dv7_simusr"); avisa(); };
    N.onCursos = cb => suscribe(() => Object.entries(esc().cursos).filter(([, c]) => c.ownerUid === usuario.uid).map(([id, c]) => ({ id, ...c })), cb);
    N.crearCurso = async (id, c) => { const x = esc(); if (x.cursos[id]) throw new Error("existe"); x.cursos[id] = { ...c, ownerUid: usuario.uid, ownerEmail: usuario.email, creado: Date.now() }; grab(x); };
    N.borrarCurso = async id => { const x = esc(); delete x.cursos[id]; delete x.res[id]; delete x.aj[id]; grab(x); };
    N.onResultados = (id, cb) => suscribe(() => Object.values(esc().res[id] || {}), cb);
    N.delResultado = async (id, alias) => { const x = esc(); if (x.res[id]) delete x.res[id][alias]; x.aj[id] = (x.aj[id] || []).filter(a => a.alias !== alias); grab(x); };
    N.onAjustes = (id, cb) => suscribe(() => x_aj(id), cb);
    const x_aj = id => esc().aj[id] || [];
    N.addAjuste = async (id, a) => { const x = esc(); (x.aj[id] = x.aj[id] || []).push({ ...a, id: "a" + Math.random().toString(36).slice(2, 9) }); grab(x); };
    N.delAjuste = async (id, aid) => { const x = esc(); x.aj[id] = (x.aj[id] || []).filter(a => a.id !== aid); grab(x); };
    return N;
  }

  /* ---------------- FIREBASE ---------------- */
  const V = "https://www.gstatic.com/firebasejs/10.12.2/";
  let A, F, auth, db;
  N.listo = (async () => {
    try {
      const [{ initializeApp }, AU, FS] = await Promise.all([import(V + "firebase-app.js"), import(V + "firebase-auth.js"), import(V + "firebase-firestore.js")]);
      A = AU; F = FS; const app = initializeApp(cfg); auth = A.getAuth(app); db = F.getFirestore(app);
    } catch (e) { N.error = "No se pudo conectar con la nube (" + (e.message || e) + ")"; N.activa = false; }
  })();
  const anon = async () => { await N.listo; if (!auth) throw new Error("sin nube"); if (!auth.currentUser) await A.signInAnonymously(auth); return auth.currentUser; };
  N.cursoInfo = async id => {
    try { await anon(); const s = await F.getDoc(F.doc(db, "cursos", id)); return s.exists() ? { col: s.data().col, nombre: s.data().nombre } : null; }
    catch (e) { return undefined; /* sin conexión: no se puede verificar */ }
  };
  N.enviar = async d => {
    try {
      const u = await anon();
      await F.setDoc(F.doc(db, "cursos", d.curso, "resultados", d.alias), { alias: d.alias, uid: u.uid, codigo: d.codigo, fecha: F.serverTimestamp() });
      return { ok: true };
    } catch (e) { return { error: e.code === "permission-denied" ? "ocupado" : "red" }; }
  };
  N.onUsuario = cb => { let off = () => { }, vivo = true; N.listo.then(() => { if (!vivo || !auth) return cb(null); off = A.onAuthStateChanged(auth, u => { if (!u || u.isAnonymous) return cb(null); if (!esDocente(u.email) || !u.emailVerified) { N.error = "La cuenta " + u.email + " no es de un dominio permitido."; A.signOut(auth); return cb(null); } cb({ email: u.email, nombre: u.displayName || u.email, uid: u.uid }); }); }); return () => { vivo = false; off(); }; };
  N.entrar = async () => { await N.listo; N.error = ""; const p = new A.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" }); try { await A.signInWithPopup(auth, p); } catch (e) { N.error = e.code === "auth/popup-closed-by-user" ? "Cerraste la ventana de Google." : "No se pudo iniciar sesión (" + (e.code || e.message) + ")"; } };
  N.salir = async () => { await N.listo; await A.signOut(auth); };
  const u = () => auth.currentUser;
  N.onCursos = cb => F.onSnapshot(F.query(F.collection(db, "cursos"), F.where("ownerUid", "==", u().uid)), s => cb(s.docs.map(d => ({ id: d.id, ...d.data() }))), e => console.error(e));
  N.crearCurso = async (id, c) => { await F.setDoc(F.doc(db, "cursos", id), { col: c.col, nombre: c.nombre, prof: c.prof || "", ownerUid: u().uid, ownerEmail: u().email, creado: Date.now() }); };
  N.borrarCurso = async id => {
    for (const sub of ["resultados", "ajustes"]) { const s = await F.getDocs(F.collection(db, "cursos", id, sub)); for (const d of s.docs) await F.deleteDoc(d.ref); }
    await F.deleteDoc(F.doc(db, "cursos", id));
  };
  N.onResultados = (id, cb) => F.onSnapshot(F.collection(db, "cursos", id, "resultados"), s => cb(s.docs.map(d => { const x = d.data(); return { alias: x.alias, codigo: x.codigo, fecha: x.fecha && x.fecha.toMillis ? x.fecha.toMillis() : Date.now() }; })), e => console.error(e));
  N.delResultado = async (id, alias) => { await F.deleteDoc(F.doc(db, "cursos", id, "resultados", alias)); const s = await F.getDocs(F.query(F.collection(db, "cursos", id, "ajustes"), F.where("alias", "==", alias))); for (const d of s.docs) await F.deleteDoc(d.ref); };
  N.onAjustes = (id, cb) => F.onSnapshot(F.collection(db, "cursos", id, "ajustes"), s => cb(s.docs.map(d => ({ id: d.id, ...d.data() }))), e => console.error(e));
  N.addAjuste = async (id, a) => { await F.addDoc(F.collection(db, "cursos", id, "ajustes"), a); };
  N.delAjuste = async (id, aid) => { await F.deleteDoc(F.doc(db, "cursos", id, "ajustes", aid)); };
  return N;
})();
