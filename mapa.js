/* ============================================================
   MAPA DE LA CIUDAD (isométrico, dibujado en SVG).
   - Cada barrio tiene su edificio emblemático y sus 3 niveles como marcadores.
   - Las ventanas de cada barrio se encienden según el avance del alumno.
   - El avatar aparece en el siguiente nivel pendiente.
   ============================================================ */
function escenaPlano() {
  const R = _rnd(4211), OX = 500, OY = 165, TW = 25, TH = 13;
  const P = (x, y, z = 0) => [+(OX + (x - y) * TW).toFixed(1), +(OY + (x + y) * TH - z).toFixed(1)];
  const poly = (pts, fill, extra = "") => `<polygon points="${pts.map(p => p.join(",")).join(" ")}" fill="${fill}" ${extra}/>`;
  const avance = BARRIOS.map(b => { const ids = piezasDe(b); return ids.filter(hecha).length / ids.length; });
  const cosas = []; /* {k: profundidad, s: svg} */
  const pon = (x, y, s) => cosas.push({ k: x + y, s });

  /* caja isométrica con ventanas; luz = proporción de ventanas encendidas */
  const caja = (x, y, w, d, h, c, luz = 0, z0 = 0, borde = "") => {
    const a = P(x, y, z0 + h), b = P(x + w, y, z0 + h), e = P(x + w, y + d, z0 + h), f = P(x, y + d, z0 + h);
    const e0 = P(x + w, y + d, z0), f0 = P(x, y + d, z0), b0 = P(x + w, y, z0);
    const st = borde ? `stroke="${borde}" stroke-width="1.3" stroke-linejoin="round"` : "";
    let s = poly([f, e, e0, f0], c[1], st) + poly([e, b, b0, e0], c[2], st) + poly([a, b, e, f], c[0], st);
    if (luz >= 0 && h > 14) {
      let on = "", off = "", cy = "";
      const cara = (A, B, largo) => {
        const n = Math.max(1, Math.floor(largo * 2.6)), filas = Math.floor((h - 7) / 10);
        for (let r = 0; r < filas; r++) for (let i = 0; i < n; i++) {
          const t0 = (i + .28) / n, t1 = (i + .72) / n, zz = 7 + r * 10;
          const px = t => A[0] + (B[0] - A[0]) * t, py = t => A[1] + (B[1] - A[1]) * t - zz;
          const q = `M${px(t0).toFixed(1)} ${py(t0).toFixed(1)}L${px(t1).toFixed(1)} ${py(t1).toFixed(1)}v-5L${px(t0).toFixed(1)} ${(py(t0) - 5).toFixed(1)}Z`;
          const u = R(), v = R(); if (u < luz) { if (v < .13) cy += q; else on += q; } else off += q;
        }
      };
      cara(f0, e0, w); cara(e0, b0, d);
      s += `<path d="${off}" fill="#080a22" opacity=".55"/><path d="${on}" fill="#ffd36b"/><path d="${cy}" fill="#7fe7ff"/>`;
    }
    return s;
  };
  /* techo a cuatro aguas */
  const techo = (x, y, w, d, z, alto, c1, c2, st = "") => {
    const t = P(x + w / 2, y + d / 2, z + alto), f = P(x, y + d, z), e = P(x + w, y + d, z), b = P(x + w, y, z), a = P(x, y, z);
    return poly([a, b, t], c2, st) + poly([a, f, t], c1, st) + poly([f, e, t], c1, st) + poly([e, b, t], c2, st);
  };
  const arbol = (x, y, e = 1) => { const [a, b] = P(x, y); pon(x, y, `<ellipse cx="${a}" cy="${b}" rx="${7 * e}" ry="${3 * e}" fill="#04060f" opacity=".5"/><rect x="${a - 1}" y="${b - 7 * e}" width="2" height="${7 * e}" fill="#4b3526"/><circle cx="${a}" cy="${b - 12 * e}" r="${7 * e}" fill="#1c5a4c"/><circle cx="${a - 2 * e}" cy="${b - 14 * e}" r="${4 * e}" fill="#2f8068"/>`); };
  const farol = (x, y) => { const [a, b] = P(x, y); pon(x, y, `<circle cx="${a}" cy="${b - 16}" r="13" fill="url(#mLuz)"/><path d="M${a} ${b}v-15" stroke="#060817" stroke-width="1.8"/><circle cx="${a}" cy="${b - 16}" r="2.4" fill="#fff0b8"/>`); };

  /* suelo: isla, manzanas y calles */
  const esq = [P(0, 0), P(18, 0), P(18, 18), P(0, 18)], baja = (p, n) => [p[0], p[1] + n];
  let suelo = `<ellipse cx="500" cy="425" rx="520" ry="255" fill="url(#mHalo)"/>`
    + poly([esq[3], esq[2], baja(esq[2], 26), baja(esq[3], 26)], "#2a2350") + poly([esq[2], esq[1], baja(esq[1], 26), baja(esq[2], 26)], "#1c1840")
    + `<path d="M${baja(esq[3], 27)} L${baja(esq[2], 27)} L${baja(esq[1], 27)}" fill="none" stroke="#7fa8ff" stroke-opacity=".5" stroke-width="2"/>`
    + poly(esq, "#14183d", 'stroke="#6f66c4" stroke-width="1.5"');
  const tramos = [[0, 5.4], [6.6, 11.4], [12.6, 18]], tinte = { "0,2": BARRIOS[0].color, "2,2": BARRIOS[1].color, "2,0": BARRIOS[2].color };
  tramos.forEach((tx, i) => tramos.forEach((ty, j) => {
    const q = [P(tx[0] + .15, ty[0] + .15), P(tx[1] - .15, ty[0] + .15), P(tx[1] - .15, ty[1] - .15), P(tx[0] + .15, ty[1] - .15)], t = tinte[i + "," + j];
    suelo += poly(q, i === 1 && j === 1 ? "#173f3f" : "#232858", 'stroke="#3d4486" stroke-width="1"') + (t ? poly(q, t, `fill-opacity=".3" stroke="${t}" stroke-width="2.5"`) : "");
  }));
  const calles = [[P(6, 0), P(6, 18)], [P(12, 0), P(12, 18)], [P(0, 6), P(18, 6)], [P(0, 12), P(18, 12)]];
  calles.forEach(([a, b]) => suelo += `<path d="M${a}L${b}" stroke="#d9c27a" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="7 8"/>`);
  calles.forEach(([a, b], i) => {
    suelo += `<circle class="auto" r="2.6" fill="#fff3c4"><animateMotion dur="${13 + i * 3}s" repeatCount="indefinite" path="M${a[0]} ${a[1] - 2}L${b[0]} ${b[1] - 2}"/></circle>`
      + `<circle class="auto" r="2.6" fill="#ff6a5c"><animateMotion dur="${16 + i * 2}s" repeatCount="indefinite" path="M${b[0]} ${b[1] + 2}L${a[0]} ${a[1] + 2}"/></circle>`;
  });

  /* edificios comunes: [x, y, ancho, fondo, alto, barrio] */
  const TON = [["#3a3f7d", "#262a5c", "#1b1e47"], ["#46407f", "#2f2a5e", "#211d48"], ["#33497f", "#22335e", "#182548"], ["#4d3d72", "#352853", "#261c40"]];
  const casas = [
    /* Barrio Verdad */[.5, 12.9, 1.3, 1.2, 34, 0], [2.1, 12.9, 1.3, 1.2, 48, 0], [3.7, 12.9, 1.4, 1.2, 38, 0], [3.8, 14.5, 1.2, 1.3, 24, 0],
    /* Barrio de los Principios */[12.9, 12.9, 1.3, 1.3, 44, 1], [14.6, 12.8, 1.3, 1.1, 34, 1], [16.3, 12.9, 1.1, 1.1, 26, 1], [12.8, 14.7, 1.1, 1.3, 32, 1], [12.9, 16.2, 1, .8, 18, 1],
    /* Barrio de los Argumentos */[12.9, .5, 1.2, 1.3, 40, 2], [12.9, 2.2, 1.2, 1.3, 52, 2], [12.9, 3.9, 1.2, 1.2, 34, 2], [14.5, 4, 1.3, 1.1, 24, 2],
    /* Agencia y centro */[.5, 3.8, 1.3, 1.3, 40, -1], [3.9, .5, 1.3, 1.3, 46, -1], [.5, .6, 1.2, 1.2, 56, -1], [4, 3.9, 1.1, 1.1, 26, -1],
    [6.9, .5, 1.4, 1.3, 52, -1], [8.6, .5, 1.2, 1.4, 70, -1], [10, .6, 1.1, 1.2, 44, -1], [6.9, 2.2, 1.3, 1.4, 38, -1], [8.6, 2.3, 1.2, 1.2, 50, -1], [10, 2.2, 1.1, 1.4, 32, -1], [7, 4, 1.4, 1.1, 24, -1], [9.6, 4, 1.4, 1.1, 28, -1],
    [.5, 9.9, 1.4, 1.2, 28, -1], [2.3, 10, 1.3, 1.1, 22, -1], [4, 9.9, 1.2, 1.2, 30, -1],
    [6.9, 12.9, 1.4, 1.2, 40, -1], [8.6, 12.9, 1.2, 1.3, 30, -1], [10, 12.9, 1.2, 1.2, 46, -1], [6.9, 14.6, 1.3, 1.2, 26, -1], [8.5, 14.6, 1.3, 1.2, 36, -1], [10.1, 14.6, 1.1, 1.2, 24, -1], [7, 16.3, 1.5, 1.1, 18, -1], [9.4, 16.3, 1.5, 1.1, 22, -1],
    [12.9, 6.9, 1.2, 1.4, 42, -1], [12.9, 8.6, 1.3, 1.2, 32, -1], [12.9, 10, 1.2, 1.1, 38, -1], [14.6, 6.9, 1.2, 1.3, 30, -1], [14.6, 8.5, 1.3, 1.3, 40, -1], [14.6, 10.1, 1.2, 1.1, 24, -1], [16.3, 7, 1.1, 1.5, 20, -1], [16.3, 9.4, 1.1, 1.5, 24, -1]
  ];
  casas.forEach(([x, y, w, d, h, b], i) => {
    const c = TON[i % TON.length], luz = b < 0 ? .45 : .08 + avance[b] * .8;
    let s = caja(x, y, w, d, h, c, luz);
    if (i % 4 === 1) s += techo(x, y, w, d, h, 12, "#5a3350", "#3d2140");
    else if (i % 4 === 2) { const [a, t] = P(x + w / 2, y + d / 2, h); s += `<path d="M${a} ${t}v-14" stroke="#7a78b8" stroke-width="1.3"/><circle class="tw" cx="${a}" cy="${t - 15}" r="1.8" fill="#ff5a4c"/>`; }
    else if (h > 36) s += caja(x + w * .3, y + d * .3, w * .4, d * .4, 7, c, -1, h);
    pon(x + w / 2, y + d / 2, s);
  });

  /* emblemas de los barrios y lugares */
  const lugar = (attr, nombre, x, y, s) => pon(x, y, `<g class="edif" ${attr} role="button" tabindex="0" aria-label="${esc(nombre)}"><title>${esc(nombre)}</title><g class="hv">${s}</g></g>`);
  const cB = BARRIOS.map(b => b.color), aB = i => `data-b="${BARRIOS[i].id}"`;
  { /* Barrio Verdad: el faro */
    const [a, b] = P(1.9, 15.6), T = b - 122;
    lugar(aB(0), BARRIOS[0].nombre, 2.3, 16, `<ellipse cx="${a}" cy="${b}" rx="34" ry="16" fill="#3b4270"/><ellipse cx="${a}" cy="${b - 5}" rx="28" ry="13" fill="#565e94"/>
      <path d="M${a - 17} ${b - 7}L${a - 10} ${T + 22}h20L${a + 17} ${b - 7}Q${a} ${b + 3} ${a - 17} ${b - 7}Z" fill="#efe7d6"/>
      <path d="M${a - 15.3} ${b - 29}l1.8-22h27l1.8 22q-15 7-30.6 0ZM${a - 12} ${b - 72}l1.7-22h20.6l1.7 22q-12 5-24 0Z" fill="#1f7a74"/>
      <path d="M${a + 4} ${b - 3}L${a + 3} ${T + 22}h7L${a + 17} ${b - 7}Z" fill="#10142f" opacity=".32"/><path d="M${a - 5} ${b - 4}v-14q5-6 10 0v14Z" fill="#10142f"/>
      <rect x="${a - 15}" y="${T + 17}" width="30" height="6" rx="2" fill="#10142f"/><rect x="${a - 9}" y="${T}" width="18" height="18" fill="#fff3b0"/><path d="M${a - 9} ${T}v18M${a} ${T}v18M${a + 9} ${T}v18" stroke="#10142f" stroke-width="1.8"/>
      <path d="M${a - 13} ${T}Q${a} ${T - 20} ${a + 13} ${T}Z" fill="#b3261e"/><circle cx="${a}" cy="${T - 12}" r="2.6" fill="#ffd36b"/>
      <circle cx="${a}" cy="${T + 9}" r="34" fill="url(#mLuz)"/>`);
  }
  const faro = (() => { const [a, b] = P(1.9, 15.6), y = b - 113; return `<g class="haz" style="transform-origin:${a}px ${y}px"><path d="M${a} ${y}L${a + 330} ${y - 42}V${y + 42}Z" fill="url(#mHaz)"/></g>`; })();
  { /* Barrio de los Principios: el tribunal de columnas */
    const x = 14.5, y = 14.5, st = 'stroke="#b8ab8c" stroke-width=".8"', oro = ["#efe6d0", "#d6c9ab", "#a99c82"];
    let s = caja(x - .2, y - .2, 2.6, 2.6, 5, oro, -1) + caja(x, y, 2.2, 2.2, 5, oro, -1, 5) + caja(x + .3, y + .3, 1.6, 1.6, 40, ["#6d3a3a", "#4a2430", "#371a28"], -1, 10);
    const col = (cx, cy) => { const [a, b] = P(cx, cy, 10); return `<rect x="${a - 3.4}" y="${b - 40}" width="6.8" height="41" fill="#f3ead4"/><rect x="${a + .8}" y="${b - 40}" width="2.6" height="41" fill="#b5a88b"/><rect x="${a - 5}" y="${b - 42}" width="10" height="4" fill="#fff8e6"/>`; };
    [.2, .8, 1.4].forEach(t => s += col(x + 2.05, y + t)); [.2, .8, 1.4].forEach(t => s += col(x + t, y + 2.05)); s += col(x + 2.05, y + 2.05);
    s += caja(x - .1, y - .1, 2.4, 2.4, 7, oro, -1, 50) + techo(x - .1, y - .1, 2.4, 2.4, 57, 32, "#b3261e", "#7d1913", st);
    const [a, b] = P(x + 1.1, y + 1.1, 89); s += `<circle cx="${a}" cy="${b - 6}" r="6" fill="#ffd36b"/><circle cx="${a}" cy="${b - 6}" r="22" fill="url(#mLuz)"/>`;
    lugar(aB(1), BARRIOS[1].nombre, 15.9, 15.9, s);
  }
  { /* Barrio de los Argumentos: la torre del reloj */
    const x = 15, y = 1.5, c = ["#8377d8", "#5a4bb0", "#40358a"];
    let s = caja(x - .4, y - .4, 2.2, 2.2, 22, c, .1 + avance[2] * .8) + caja(x, y, 1.4, 1.4, 92, c, .1 + avance[2] * .8, 22) + caja(x - .12, y - .12, 1.64, 1.64, 30, ["#efe6d0", "#d6c9ab", "#a99c82"], -1, 114) + techo(x - .2, y - .2, 1.8, 1.8, 144, 42, "#3b8f8a", "#24615f");
    const reloj = (A, B) => { const cx = (A[0] + B[0]) / 2, cy = (A[1] + B[1]) / 2 - 15, k = (B[1] - A[1]) / (B[0] - A[0]); return `<g transform="matrix(1 ${k.toFixed(3)} 0 1 ${cx} ${cy})"><circle r="10.5" fill="#fff6d2" stroke="#2a1b00" stroke-width="1.8"/><path d="M0 0V-7.5M0 0L5 3" stroke="#2a1b00" stroke-width="1.8" stroke-linecap="round"/></g>`; };
    const f = P(x - .12, y + 1.52, 114), e = P(x + 1.52, y + 1.52, 114), b = P(x + 1.52, y - .12, 114); s += reloj(f, e) + reloj(e, b);
    const [a, t] = P(x + .7, y + .7, 186); s += `<path d="M${a} ${t}v-12" stroke="#ffd36b" stroke-width="2"/><circle cx="${a}" cy="${t - 13}" r="3" fill="#ffd36b"/>`;
    lugar(aB(2), BARRIOS[2].nombre, 16, 2.5, s);
  }
  { /* La Agencia: rascacielos con lupa de neón */
    const c = ["#4b4a86", "#2c2c61", "#1e1e49"], x = 2, y = 2;
    let s = caja(x, y, 1.9, 1.9, 40, c, .75) + caja(x + .25, y + .25, 1.4, 1.4, 36, c, .75, 40) + caja(x + .5, y + .5, .9, .9, 24, c, .8, 76);
    const [a, b] = P(x + .95, y + .95, 100); s += `<circle cx="${a}" cy="${b - 18}" r="34" fill="url(#mLuz)"/><path d="M${a + 7} ${b - 11}l9 10" stroke="#ffd36b" stroke-width="4.5" stroke-linecap="round"/><circle cx="${a}" cy="${b - 19}" r="11" fill="#0d1130" fill-opacity=".6" stroke="#ffd36b" stroke-width="3.6"/>`;
    lugar('data-v="placa"', "La Agencia: mi placa", 3, 3, s);
  }
  { /* Escuela de Detectives */
    const c = ["#a8583f", "#8a4030", "#642c26"], x = 1.4, y = 7.1;
    let s = caja(x, y, 2.9, 1.7, 26, c, .8) + techo(x, y, 2.9, 1.7, 26, 20, "#33406f", "#232c54");
    const [a, b] = P(x + 1.45, y + .85, 46); s += `<path d="M${a} ${b}v-24" stroke="#e8e2f5" stroke-width="1.8"/><path d="M${a} ${b - 24}l17 5l-17 5Z" fill="#f0c35a"/>`;
    lugar('data-v="e:inicio"', "Escuela de Detectives", 2.9, 8, s);
  }
  { /* Plaza central */
    const [a, b] = P(9, 9);
    pon(9, 9, `<ellipse cx="${a}" cy="${b}" rx="36" ry="18" fill="#2c3168" stroke="#8b86d6" stroke-width="1.5"/><ellipse cx="${a}" cy="${b - 3}" rx="28" ry="13" fill="#2f86b8"/><ellipse cx="${a}" cy="${b - 3}" rx="18" ry="8" fill="#6fd0f0" opacity=".6"/><path d="M${a} ${b - 4}v-24" stroke="#d8d3ee" stroke-width="5"/><ellipse cx="${a}" cy="${b - 27}" rx="13" ry="5" fill="#d8d3ee"/><path d="M${a} ${b - 28}q-13-20-19 18M${a} ${b - 28}q13-20 19 18M${a} ${b - 28}v-13" stroke="#c4f0ff" stroke-width="1.8" fill="none" class="tw"/>`);
    [[7.2, 7.2], [8.6, 7.1], [10.7, 7.3], [7.1, 8.8], [7.3, 10.6], [10.8, 9.1], [10.7, 10.7], [9.1, 10.9]].forEach(q => arbol(q[0], q[1], 1.1));
  }
  [[.7, 7.3], [4.9, 8.7], [.8, 9.2], [.6, 14.9], [3.4, 16.2], [16.8, 5], [14.5, 1], [17.2, 14.6], [14.2, 16.9]].forEach(q => arbol(q[0], q[1]));
  [[5.7, 5.7], [12.3, 5.7], [5.7, 12.3], [12.3, 12.3], [9, 5.7], [5.7, 9], [12.3, 9], [9, 12.3]].forEach(q => farol(q[0], q[1]));

  /* niveles */
  const pos = [[[1.2, 17.3], [3.3, 17.3], [5.2, 17.3]], [[13.3, 17.3], [17.3, 17.3], [17.3, 13.3]], [[17.3, 5.2], [17.3, 3.3], [17.3, 1.2]]];
  let actual = null; BARRIOS.some((b, i) => b.niveles.some((n, k) => nivelAbierto(b, k) && !nivelHecho(n) ? (actual = [i, k]) : false));
  let rutas = "", marcas = "";
  BARRIOS.forEach((b, i) => {
    const pp = pos[i].map(q => P(q[0], q[1]));
    rutas += `<path d="M${pp.map(p => p.join(" ")).join("L")}" fill="none" stroke="#060817" stroke-width="7" stroke-linecap="round" opacity=".6"/><path class="senda" d="M${pp.map(p => p.join(" ")).join("L")}" fill="none" stroke="#ffe08a" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"/>`;
    b.niveles.forEach((n, k) => {
      const [x, y0] = pp[k], y = y0 - 24, h = nivelHecho(n), ab = nivelAbierto(b, k), act = actual && actual[0] === i && actual[1] === k;
      const ir_ = n.piezas.find(id => !hecha(id)) || n.piezas[0];
      marcas += `<g class="marca${ab ? "" : " cerr"}" ${ab ? `data-v="p:${ir_}"` : 'data-lock="1"'} role="button" tabindex="0" aria-label="${esc(b.nombre)}, ${esc(n.titulo)}${h ? ", superado" : ab ? "" : ", cerrado"}"><title>${esc(n.titulo)}${h ? " · superado" : ab ? "" : " · termina el nivel anterior"}</title>
        <ellipse cx="${x}" cy="${y0}" rx="13" ry="6" fill="#04060f" opacity=".6"/>${act ? `<ellipse class="onda" cx="${x}" cy="${y0}" rx="16" ry="8" fill="none" stroke="#ffe08a" stroke-width="2.5" style="transform-origin:${x}px ${y0}px"/>` : ""}
        <g class="pin"><path d="M${x} ${y0}L${x - 12} ${y + 10}h24Z" fill="${h ? "#2e8b57" : ab ? "#c58a12" : "#3b4175"}"/><circle cx="${x}" cy="${y}" r="18" fill="${h ? "#2e8b57" : ab ? "#f0c35a" : "#20264f"}" stroke="${h ? "#a9f5cb" : ab ? "#fff3c4" : "#5a61a0"}" stroke-width="3"/>
        ${ab ? `<text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20" font-weight="800" fill="${h ? "#fff" : "#241700"}">${h ? "✓" : k + 1}</text>` : `<rect x="${x - 7}" y="${y - 2}" width="14" height="11" rx="2" fill="#aeb3dd"/><path d="M${x - 4.5} ${y - 2}v-4a4.5 4.5 0 0 1 9 0v4" fill="none" stroke="#aeb3dd" stroke-width="2.6"/>`}</g></g>`;
      if (act) marcas += `<g class="peon" pointer-events="none"><path d="M${x} ${y - 21}l-8-11h16Z" fill="#ffe08a"/><circle cx="${x}" cy="${y - 54}" r="26" fill="#1a1f45" stroke="#ffe08a" stroke-width="3.5"/><clipPath id="mAv"><circle cx="${x}" cy="${y - 54}" r="24"/></clipPath><g clip-path="url(#mAv)"><g transform="translate(${x - 23},${y - 80})">${avatarSVG(S.av, 46)}</g></g></g>`;
    });
  });

  /* carteles */
  const cartel = (i, x, y) => {
    const b = BARRIOS[i], ids = piezasDe(b), p = ids.reduce((a, id) => a + sumP(id), 0), m = maxDe(ids), w = 282;
    return `<g class="edif" ${aB(i)}><g class="hv"><rect x="${x}" y="${y}" width="${w}" height="64" rx="12" fill="#0b0f2b" stroke="${b.color}" stroke-width="3"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="54" rx="8" fill="none" stroke="#f0c35a" stroke-opacity=".5"/>
      <text x="${x + w / 2}" y="${y + 28}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="20" fill="#fff">${esc(b.nombre)}</text>
      <rect x="${x + 20}" y="${y + 41}" width="150" height="9" rx="5" fill="#252b5c"/><rect x="${x + 20}" y="${y + 41}" width="${(150 * p / m).toFixed(1)}" height="9" rx="5" fill="#f0c35a"/>
      <text x="${x + w - 18}" y="${y + 51}" text-anchor="end" font-size="17" font-weight="700" fill="#ffe08a">${p} / ${m} pts</text></g></g>`;
  };
  const rotulo = (x, y, t, attr) => { const w = t.length * 9.4 + 22; return `<g class="edif" ${attr}><g class="hv"><rect x="${x - w / 2}" y="${y}" width="${w}" height="26" rx="13" fill="#0b0f2b" stroke="#f0c35a" stroke-opacity=".8" stroke-width="1.5"/><text x="${x}" y="${y + 18.5}" text-anchor="middle" font-size="16" font-weight="700" fill="#ffe9b0">${t}</text></g></g>`; };

  const estr = Array.from({ length: 80 }, (_, i) => `<circle ${i % 4 ? "" : 'class="tw"'} cx="${R() * 1000 | 0}" cy="${R() * 300 | 0}" r="${(.6 + R() * 1.2).toFixed(1)}" fill="#fff" opacity="${(.3 + R() * .6).toFixed(2)}"/>`).join("");
  let olas = ""; for (let i = 0; i < 70; i++) { const x = R() * 1000 | 0, y = 330 + R() * 390 | 0; olas += `M${x} ${y}q7-4 14 0t14 0`; }
  const rosa = `<g transform="translate(92,196)"><circle r="42" fill="#0b0f2b" fill-opacity=".75" stroke="#f0c35a" stroke-width="2"/><circle r="34" fill="none" stroke="#f0c35a" stroke-opacity=".4"/><path d="M0-32L7 0L0 32L-7 0Z" fill="#f0c35a"/><path d="M0-32L7 0H-7Z" fill="#b3261e"/><path d="M-32 0L0-6L32 0L0 6Z" fill="#cfc8e8" opacity=".75"/><text y="-47" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="17" fill="#ffe08a">N</text></g>`;
  const nube = (x, y, e, c) => `<g class="nube ${c}" pointer-events="none"><g transform="translate(${x},${y}) scale(${e})"><ellipse rx="120" ry="26" fill="url(#mNube)"/><ellipse cx="45" cy="-13" rx="70" ry="24" fill="url(#mNube)"/><ellipse cx="-48" cy="-9" rx="62" ry="20" fill="url(#mNube)"/></g></g>`;
  const pct = Math.round(avance.reduce((a, b) => a + b, 0) / avance.length * 100);

  return `<svg viewBox="0 0 1000 730" preserveAspectRatio="xMidYMid meet"><defs>
      <linearGradient id="mCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050816"/><stop offset=".4" stop-color="#1d1b4d"/><stop offset=".5" stop-color="#15265a"/><stop offset="1" stop-color="#071230"/></linearGradient>
      <radialGradient id="mHalo"><stop offset="0" stop-color="#6d62d6" stop-opacity=".55"/><stop offset="1" stop-color="#6d62d6" stop-opacity="0"/></radialGradient>
      <radialGradient id="mLuz"><stop offset="0" stop-color="#ffe9a6" stop-opacity=".75"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient>
      <radialGradient id="mNube"><stop offset="0" stop-color="#cfd3ff" stop-opacity=".2"/><stop offset="1" stop-color="#cfd3ff" stop-opacity="0"/></radialGradient>
      <linearGradient id="mHaz"><stop offset="0" stop-color="#fff3c4" stop-opacity=".6"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient></defs>
    <rect width="1000" height="730" fill="url(#mCielo)"/>${estr}
    <circle cx="868" cy="92" r="120" fill="url(#mLuz)" opacity=".6"/><circle cx="868" cy="92" r="38" fill="#fff6d2"/><circle cx="856" cy="82" r="7" fill="#e8dcae"/><circle cx="880" cy="104" r="5" fill="#e8dcae"/><circle cx="878" cy="76" r="3.5" fill="#e8dcae"/>
    <path d="${olas}" fill="none" stroke="#7fa8ff" stroke-opacity=".3" stroke-width="1.6"/>
    ${suelo}${rutas}${cosas.sort((a, b) => a.k - b.k).map(c => c.s).join("")}<g pointer-events="none">${faro}</g>
    ${marcas}${cartel(0, 12, 548)}${cartel(1, 359, 656)}${cartel(2, 706, 548)}
    ${rotulo(500, 80, "La Agencia", 'data-v="placa"')}${rotulo(292, 256, "Escuela", 'data-v="e:inicio"')}
    ${nube(230, 130, 1.1, "n1")}${nube(700, 190, .9, "n2")}${rosa}
    <text x="28" y="42" font-family="Georgia,serif" font-weight="700" font-size="25" fill="#ffe08a" letter-spacing="3">CIUDAD DE LA VERDAD</text><text x="28" y="68" font-size="17" fill="#c5c0e2">Ciudad iluminada: ${pct} %</text></svg>`;
}
