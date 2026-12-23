// Avatar del detective (SVG dibujado en código, sin imágenes).
// av = [piel, estiloPelo, colorPelo, sombrero, colorSombrero, lupa, abrigo, género]
const AV = {
  piel: ["#f6d5b8", "#ecc19a", "#d9a073", "#b57b52", "#8a5636", "#5e3a24"],
  pelo: ["#2b1d12", "#6b3f1d", "#c58a2b", "#b8321f", "#9aa0aa", "#3b6fb6"],
  nPelo: ["Negro", "Castaño", "Rubio", "Pelirrojo", "Canoso", "Azul"],
  estilo: ["Corto", "Largo", "Rizado", "Coleta", "Rapado"],
  sombrero: ["Sin sombrero", "Gorra de Sherlock", "Sombrero fedora", "Boina", "Bombín"],
  cSomb: ["#7a5230", "#2b2b33", "#b3261e", "#1f7a74", "#c58a12", "#5a4bb0"],
  nSomb: ["Café", "Negro", "Rojo", "Verde azulado", "Dorado", "Violeta"],
  lupa: ["Lupa dorada", "Lupa plateada", "Lupa cuadrada negra", "Lupa grande roja"],
  abrigo: ["#9a7b4a", "#3b4a6b", "#2f2f36", "#7a2b2b", "#2f6b4a"],
  nAbrigo: ["Gabardina beige", "Azul noche", "Negro", "Granate", "Verde bosque"],
  genero: ["Chico", "Chica"],
  // rango mínimo para usar cada opción (0 Aprendiz, 1 Detective, 2 Inspector, 3 Jefe)
  lockSomb: [0, 0, 1, 2, 2],
  lockLupa: [0, 1, 2, 3]
};
const AV_DEF = [1, 0, 0, 1, 0, 0, 0, 0];
const AV_MAX = [AV.piel.length, AV.estilo.length, AV.pelo.length, AV.sombrero.length, AV.cSomb.length, AV.lupa.length, AV.abrigo.length, 2];

function avOscuro(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = k => Math.max(0, Math.min(255, Math.round(((n >> k) & 255) * f)));
  return "#" + [16, 8, 0].map(k => c(k).toString(16).padStart(2, "0")).join("");
}

function avatarSVG(av, px) {
  av = av && av.length === 8 ? av : AV_DEF;
  const piel = AV.piel[av[0]], pelo = AV.pelo[av[2]], hat = AV.cSomb[av[4]], coat = AV.abrigo[av[6]], chica = av[7] === 1;
  const sombra = avOscuro(piel, .88), hatD = avOscuro(hat, .72), coatD = avOscuro(coat, .78), peloD = avOscuro(pelo, .75);
  let back = "", front = "", hatS = "";
  // pelo
  if (av[1] === 1) back = `<path d="M27 58 Q22 112 40 116 L80 116 Q98 112 93 58Z" fill="${pelo}"/>`;
  if (av[1] === 3) back = `<path d="M90 50 Q116 62 104 100 Q96 76 86 62Z" fill="${pelo}"/><circle cx="92" cy="48" r="7" fill="${peloD}"/>`;
  if (av[1] === 2) front = [[34, 40], [46, 31], [60, 28], [74, 31], [86, 40], [30, 54], [90, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${pelo}"/>`).join("");
  else if (av[1] === 4) front = `<path d="M33 52 Q34 32 60 31 Q86 32 87 52 Q80 38 60 37 Q40 38 33 52Z" fill="${pelo}" opacity=".55"/>`;
  else front = `<path d="M30 58 Q28 24 60 24 Q92 24 90 58 Q86 40 66 38 Q46 44 30 58Z" fill="${pelo}"/>`;
  // sombrero
  if (av[3] === 1) hatS = `<path d="M29 48 Q32 12 60 12 Q88 12 91 48 Q60 38 29 48Z" fill="${hat}"/><path d="M33 44 Q60 54 87 44 L85 51 Q60 61 35 51Z" fill="${hatD}"/><path d="M29 48 Q23 64 31 72 L36 60Z" fill="${hatD}"/><path d="M91 48 Q97 64 89 72 L84 60Z" fill="${hatD}"/><circle cx="60" cy="11" r="3.6" fill="${hatD}"/><path d="M45 20 L45 42 M60 17 L60 40 M75 20 L75 42" stroke="${hatD}" stroke-width="1.4" opacity=".5"/>`;
  if (av[3] === 2) hatS = `<path d="M38 42 Q36 12 60 12 Q84 12 82 42Z" fill="${hat}"/><rect x="37" y="32" width="46" height="8" fill="${hatD}"/><ellipse cx="60" cy="43" rx="42" ry="9" fill="${hat}"/><ellipse cx="60" cy="43" rx="42" ry="9" fill="none" stroke="${hatD}" stroke-width="1.5"/>`;
  if (av[3] === 3) hatS = `<ellipse cx="55" cy="30" rx="35" ry="14" fill="${hat}" transform="rotate(-9 55 30)"/><rect x="52" y="12" width="6" height="8" rx="2" fill="${hatD}" transform="rotate(-9 55 16)"/>`;
  if (av[3] === 4) hatS = `<path d="M37 42 Q35 10 60 10 Q85 10 83 42Z" fill="${hat}"/><rect x="31" y="39" width="58" height="7" rx="3.5" fill="${hat}"/><rect x="37" y="33" width="46" height="6" fill="${hatD}"/>`;
  // lupa
  const l = av[5]; let lupa;
  if (l === 2) lupa = `<line x1="88" y1="112" x2="104" y2="134" stroke="#3a2a1a" stroke-width="6" stroke-linecap="round"/><rect x="66" y="84" width="30" height="28" rx="7" fill="rgba(190,225,250,.5)" stroke="#222" stroke-width="4"/>`;
  else if (l === 3) lupa = `<line x1="92" y1="112" x2="108" y2="134" stroke="#7a1a14" stroke-width="8" stroke-linecap="round"/><circle cx="80" cy="96" r="18" fill="rgba(190,225,250,.5)" stroke="#b3261e" stroke-width="5"/><circle cx="80" cy="96" r="12" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/>`;
  else { const c = l === 1 ? "#a8afba" : "#c58a12", r = l === 1 ? 17 : 14; lupa = `<line x1="${80 + r * .7}" y1="${98 + r * .7}" x2="106" y2="132" stroke="#5a3a1c" stroke-width="6" stroke-linecap="round"/><circle cx="80" cy="97" r="${r}" fill="rgba(190,225,250,.5)" stroke="${c}" stroke-width="4"/><path d="M${72} 90 Q76 86 82 87" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>`; }
  return `<svg viewBox="0 0 120 150" width="${px || 120}" height="${(px || 120) * 1.25}" role="img" aria-label="Avatar del detective">
  ${back}
  <path d="M16 150 Q16 108 45 100 L75 100 Q104 108 104 150Z" fill="${coat}"/>
  <path d="M45 100 L60 130 L40 150 L16 150 Q16 108 45 100Z" fill="${coatD}" opacity=".55"/>
  <path d="M75 100 L60 130 L80 150 L104 150 Q104 108 75 100Z" fill="${coatD}" opacity=".35"/>
  <rect x="52" y="82" width="16" height="22" rx="4" fill="${sombra}"/>
  <path d="M48 100 L60 126 L72 100Z" fill="#fff"/>
  <path d="M57 108 L63 108 L61.5 124 L58.5 124Z" fill="${chica ? '#c4422f' : '#b3261e'}"/>
  <circle cx="31" cy="64" r="5" fill="${piel}"/><circle cx="89" cy="64" r="5" fill="${piel}"/>
  <ellipse cx="60" cy="60" rx="28" ry="31" fill="${piel}"/>
  ${front}
  <ellipse cx="50" cy="63" rx="3" ry="3.7" fill="#222"/><ellipse cx="70" cy="63" rx="3" ry="3.7" fill="#222"/>
  <circle cx="51" cy="61.8" r="1" fill="#fff"/><circle cx="71" cy="61.8" r="1" fill="#fff"/>
  <path d="M44 55 Q50 51 56 55 M64 55 Q70 51 76 55" stroke="${peloD}" stroke-width="2" fill="none" stroke-linecap="round"/>
  ${chica ? '<path d="M46 60 L43 57 M74 60 L77 57" stroke="#222" stroke-width="1.6" stroke-linecap="round"/>' : ''}
  <circle cx="44" cy="72" r="4.5" fill="#e88" opacity=".25"/><circle cx="76" cy="72" r="4.5" fill="#e88" opacity=".25"/>
  <path d="M52 76 Q60 84 68 76" stroke="${chica ? '#b0303a' : '#7a2e2e'}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  ${hatS}
  ${lupa}
  <circle cx="96" cy="118" r="6" fill="${piel}"/>
</svg>`;
}
