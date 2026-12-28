/* ============================================================
   GRÁFICA ÉPICA: ciudad nocturna, emblemas de rango, celebraciones.
   Todo dibujado con SVG/CSS (sin imágenes externas).
   ============================================================ */
const _rnd = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

/* Ciudad nocturna con luna, faros, edificios con ventanas y un detective en la azotea. */
function skyline(p, w = 1200, h = 300, detective = true) {
  const R = _rnd(7 + p.length * 13), o = [];
  o.push(`<defs><linearGradient id="sk${p}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050816"/><stop offset=".5" stop-color="#1b1a4a"/><stop offset=".82" stop-color="#5b2f5e"/><stop offset="1" stop-color="#d0675a"/></linearGradient>
    <radialGradient id="mn${p}"><stop offset="0" stop-color="#fff3c4" stop-opacity=".9"/><stop offset=".25" stop-color="#fff3c4" stop-opacity=".25"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
    <linearGradient id="bm${p}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff3c4" stop-opacity=".5"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient>
    <linearGradient id="fg${p}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb0ff" stop-opacity="0"/><stop offset="1" stop-color="#c9b8ff" stop-opacity=".28"/></linearGradient></defs>`);
  o.push(`<rect width="${w}" height="${h}" fill="url(#sk${p})"/>`);
  for (let i = 0; i < 90; i++) o.push(`<circle class="tw" cx="${R() * w | 0}" cy="${R() * h * .62 | 0}" r="${(.5 + R() * 1.1).toFixed(1)}" fill="#fff" style="animation-delay:${(R() * 3).toFixed(1)}s"/>`);
  const mx = w * .78, my = h * .24;
  o.push(`<circle cx="${mx}" cy="${my}" r="${h * .5}" fill="url(#mn${p})"/><circle cx="${mx}" cy="${my}" r="${h * .105}" fill="#fff6d2"/><circle cx="${mx - h * .03}" cy="${my - h * .02}" r="${h * .02}" fill="#e8dcae"/><circle cx="${mx + h * .035}" cy="${my + h * .03}" r="${h * .014}" fill="#e8dcae"/>`);
  o.push(`<polygon class="beam" points="${w * .16},${h} ${w * .1},${h * .02} ${w * .24},${h * .02}" fill="url(#bm${p})" opacity=".55"/>`);
  const capa = (col, minH, maxH, ven, ang) => {
    let x = -20;
    while (x < w) {
      const bw = ang[0] + R() * ang[1] | 0, bh = minH + R() * (maxH - minH) | 0, y = h - bh;
      o.push(`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="${col}"/>`);
      if (R() > .6) o.push(`<rect x="${x + bw * .45}" y="${y - 14}" width="3" height="14" fill="${col}"/>`);
      for (let yy = y + 10; yy < h - 10; yy += 15) for (let xx = x + 8; xx < x + bw - 8; xx += 13) if (R() < ven) {
        const c = R() < .12 ? "#7fe7ff" : "#ffd36b";
        o.push(`<rect ${R() < .08 ? 'class="wn" ' : ""}x="${xx}" y="${yy}" width="5" height="7" fill="${c}" opacity="${(.45 + R() * .5).toFixed(2)}"/>`);
      }
      x += bw + 2 + R() * 6 | 0;
    }
  };
  capa("#17164a", h * .22, h * .5, .22, [38, 46]);
  capa("#0b0d27", h * .14, h * .38, .3, [44, 60]);
  if (detective) {
    const x = w * .62, y0 = h - h * .5;
    o.push(`<rect x="${x - 46}" y="${y0}" width="92" height="${h * .5}" fill="#06081c"/>`);
    o.push(`<g fill="#020310"><path d="M${x - 17} ${y0} L${x - 11} ${y0 - 44} Q${x} ${y0 - 52} ${x + 11} ${y0 - 44} L${x + 17} ${y0} Z"/><circle cx="${x}" cy="${y0 - 55}" r="7.5"/><ellipse cx="${x}" cy="${y0 - 61}" rx="17" ry="3.6"/><path d="M${x - 9} ${y0 - 61} Q${x} ${y0 - 78} ${x + 9} ${y0 - 61} Z"/></g>
      <circle cx="${x + 25}" cy="${y0 - 40}" r="7" fill="none" stroke="#ffd36b" stroke-width="2.4" style="filter:drop-shadow(0 0 6px #ffd36b)"/><line x1="${x + 20}" y1="${y0 - 35}" x2="${x + 14}" y2="${y0 - 28}" stroke="#ffd36b" stroke-width="2.4"/>`);
  }
  o.push(`<rect y="${h * .55}" width="${w}" height="${h * .45}" fill="url(#fg${p})"/>`);
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${o.join("")}</svg>`;
}

/* Emblema de rango (escudo con estrellas). */
const EMB_COL = [["#7a4a22", "#d9965a"], ["#7e8aa0", "#eef2fa"], ["#b98a1e", "#ffe08a"], ["#1f8fb3", "#c8f6ff"]];
function emblema(i, px = 64) {
  const [a, b] = EMB_COL[i] || EMB_COL[0], id = "em" + i + "_" + px + "_" + (Math.random() * 1e5 | 0);
  const n = i + 1, estrellas = Array.from({ length: n }, (_, k) => {
    const cx = 50 + (k - (n - 1) / 2) * 17, cy = 60, pts = [];
    for (let j = 0; j < 10; j++) { const r = j % 2 ? 4.2 : 9, t = -Math.PI / 2 + j * Math.PI / 5; pts.push((cx + r * Math.cos(t)).toFixed(1) + "," + (cy + r * Math.sin(t)).toFixed(1)); }
    return `<polygon points="${pts.join(" ")}" fill="${b}" stroke="#2a1b00" stroke-width=".6"/>`;
  }).join("");
  return `<svg class="emb" width="${px}" height="${px * 1.2}" viewBox="0 0 100 120" style="--gc:${b};filter:drop-shadow(0 0 8px ${b}88)"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${b}"/><stop offset=".55" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
    <path d="M50 4 L92 20 V58 C92 88 70 108 50 116 C30 108 8 88 8 58 V20 Z" fill="url(#${id})" stroke="#2a1b00" stroke-width="2"/>
    <path d="M50 14 L82 26 V58 C82 82 66 98 50 105 C34 98 18 82 18 58 V26 Z" fill="#0d1130" stroke="${b}" stroke-width="1.5"/>
    <text x="50" y="42" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="15" fill="${b}">DV</text>${estrellas}
    <circle cx="50" cy="84" r="8" fill="none" stroke="${b}" stroke-width="2.5"/><line x1="56" y1="90" x2="63" y2="97" stroke="${b}" stroke-width="2.5"/></svg>`;
}

/* Celebraciones */
function confeti(n = 90) {
  const cols = ["#f0c35a", "#ff8a7c", "#7fe7ff", "#9b8cff", "#7be0a6", "#fff"];
  for (let i = 0; i < n; i++) {
    const d = document.createElement("i"); d.className = "cf";
    d.style.cssText = `left:${Math.random() * 100}vw;background:${cols[i % cols.length]};--x:${(Math.random() * 240 - 120) | 0}px;--r:${(Math.random() * 900 - 450) | 0}deg;--d:${(2.2 + Math.random() * 2.2).toFixed(2)}s;animation-delay:${(Math.random() * .6).toFixed(2)}s;border-radius:${Math.random() < .4 ? "50%" : "2px"}`;
    document.body.appendChild(d); setTimeout(() => d.remove(), 5200);
  }
}
function ascenso(i) {
  const e = document.createElement("div"); e.className = "asc";
  e.innerHTML = `<div class="box" role="dialog" aria-label="Ascenso">${emblema(i, 150)}<h2>¡ASCENSO!</h2><p>Ahora eres <b>${esc(RANGOS[i].n)}</b></p><p><button class="btn" id="ascok">Seguir investigando →</button></p></div>`;
  document.body.appendChild(e); confeti(140);
  e.querySelector("#ascok").onclick = () => e.remove(); e.onkeydown = k => { if (k.key === "Escape") e.remove(); }; e.querySelector("#ascok").focus();
}
function celebra(id) {
  if (window._cerrado !== id) return;
  window._cerrado = null; confeti(); suena("fin");
  if (window._asc != null) { const i = window._asc; window._asc = null; setTimeout(() => ascenso(i), 700); }
}


/* ---- sonido (apagado al empezar, pensado para la sala de clases) ---- */
const sonidoOn = () => !!leerLS("dv7_son").on;
let _ac = null;
function suena(t) {
  if (!sonidoOn()) return;
  try {
    _ac = _ac || new (window.AudioContext || window.webkitAudioContext)();
    if (_ac.state === "suspended") _ac.resume();
    ({ ok: [[660, 0], [880, .09]], no: [[220, 0], [185, .12]], fin: [[523, 0], [659, .1], [784, .2], [1047, .3]] }[t] || []).forEach(([f, d]) => {
      const o = _ac.createOscillator(), g = _ac.createGain(), z = _ac.currentTime + d;
      o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(.12, z); g.gain.exponentialRampToValueAtTime(.001, z + .22);
      o.connect(g).connect(_ac.destination); o.start(z); o.stop(z + .24);
    });
  } catch (e) { }
}
