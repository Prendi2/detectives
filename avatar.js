/* ============================================================
   AVATAR DEL DETECTIVE (dibujado con código, sin imágenes)
   av = [piel, pelo, color pelo, sombrero, color sombrero, lupa, color abrigo, género,
         abrigo, guantes, lapicera, medalla, rostro, compañero, fondo]
   Cada valor es un dígito del código DV7. Los códigos antiguos traen solo los 8 primeros: siguen sirviendo.
   No cambies el orden de las opciones; las nuevas se agregan al final (máximo 10 por fila).
   ============================================================ */
const AV = {
  piel: ["#f3cfae", "#e6b98f", "#cf9468", "#ad744c", "#82502f", "#5a3621"],
  pelo: ["#1d1512", "#5a3319", "#c08a35", "#a8321a", "#a3a9b5", "#2f62ad"],
  nPelo: ["Negro", "Castaño", "Rubio", "Pelirrojo", "Plateado", "Azul"],
  estilo: ["Corto", "Largo", "Rizado", "Coleta", "Rapado"],
  sombrero: ["Sin sombrero", "Gorra de Sherlock", "Fedora", "Boina", "Bombín", "Ala ancha", "Sombrero de copa", "Capucha"],
  cSomb: ["#6b4526", "#23232c", "#94211a", "#1b6a65", "#b27c12", "#4c3f9c", "#d9d2c0", "#1b57b8"],
  nSomb: ["Café", "Negro", "Rojo", "Verde azulado", "Dorado", "Violeta", "Hueso", "Azul eléctrico"],
  lupa: ["Lupa dorada", "Lupa plateada", "Lupa cuadrada", "Gran lupa roja", "Lupa de cristal", "Lupa del Jefe"],
  abrigo: ["#8a6b3e", "#2c3a5c", "#25252d", "#6b2222", "#275a3f", "#b8241c", "#d8d2c4", "#3d2f7d"],
  nAbrigo: ["Arena", "Azul noche", "Negro", "Granate", "Verde bosque", "Rojo fuego", "Blanco", "Violeta"],
  genero: ["Hombre", "Mujer"],
  modelo: ["Gabardina", "Cuello alto", "Capa", "Blindado", "Gala del Jefe"],
  guantes: ["Sin guantes", "Cuero negro", "Cuero café", "Blancos", "Guanteletes de acero", "Guanteletes de oro"],
  lapicera: ["Sin lapicera", "Lápiz", "Pluma fuente", "Pluma de ave", "Pluma de fuego"],
  medalla: ["Sin medalla", "Placa de plata", "Medalla de la Verdad", "Medalla de los Principios", "Medalla de los Silogismos", "Medalla de las Falacias", "Gran estrella"],
  rostro: ["Descubierto", "Cicatriz", "Monóculo", "Antifaz", "Pañuelo", "Gafas de aviador"],
  comp: ["Sin compañero", "Cuervo", "Gato negro", "Búho", "Dron espía"],
  fondo: ["Noche", "Luna llena", "Tormenta", "Llamas", "Resplandor dorado"]
};
/* filas del vestidor: [clave, título, posición en av, opciones, condición de cada opción, zona que se muestra] */
const AV_FILAS = [
  ["genero", "Detective", 7, AV.genero, []], ["piel", "Piel", 0, AV.piel.map((_, i) => "Tono " + (i + 1)), []], ["pelo", "Pelo", 1, AV.estilo, []], ["cpelo", "Color de pelo", 2, AV.nPelo, []],
  ["rostro", "Rostro", 12, AV.rostro, [0, 0, "n2", "n5", "racha", "r2"]],
  ["sombrero", "Sombrero", 3, AV.sombrero, [0, 0, 0, 0, "n1", "r1", "r2", "b2"]], ["csomb", "Color del sombrero", 4, AV.nSomb, [0, 0, 0, 0, "n2", "n3", "r2", "b2"]],
  ["modelo", "Chaquetón", 8, AV.modelo, [0, "n1", "n4", "r2", "r3"]], ["cabrigo", "Color del chaquetón", 6, AV.nAbrigo, [0, 0, 0, 0, 0, "n2", "n6", "r2"]],
  ["lupa", "Lupa", 5, AV.lupa, [0, "n1", "n3", "r2", "perf", "r3"]], ["guantes", "Guantes", 9, AV.guantes, [0, 0, "n1", "n3", "r2", "r3"]],
  ["lapicera", "Lapicera", 10, AV.lapicera, [0, 0, "n2", "dial1", "dial2"]], ["medalla", "Medallas", 11, AV.medalla, [0, "n1", "b1", "b2", "b3", "b4", "b*"]],
  ["comp", "Compañero", 13, AV.comp, [0, "n3", "racha", "b1", "est5"]], ["fondo", "Fondo", 14, AV.fondo, [0, "n1", "n4", "b4", "r3"]]
];
const AV_DEF = [1, 0, 0, 2, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0];
const AV_MUJER = [1, 1, 1, 2, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0]; /* detective inicial si se elige mujer */
const avInicial = g => (g ? AV_MUJER : AV_DEF).slice();
const AV_N = AV_DEF.length;
const AV_MAX = AV_DEF.map((_, i) => AV_FILAS.find(f => f[2] === i)[3].length);
/* completa un avatar antiguo (8 datos) con las piezas nuevas en cero */
const avCompleto = av => { const a = Array.isArray(av) && av.length >= 8 ? av.slice(0, AV_N) : AV_DEF.slice(); while (a.length < AV_N) a.push(0); return a; };

function avOscuro(hex, f) {
  const n = parseInt(hex.slice(1), 16), t = f > 1 ? 255 : 0, k = f > 1 ? f - 1 : 1 - f;
  return "#" + [16, 8, 0].map(d => { const v = (n >> d) & 255; return Math.max(0, Math.min(255, Math.round(v + (t - v) * k))).toString(16).padStart(2, "0"); }).join("");
}

let _avId = 0;
/* zona: "cara" (retrato chico), "torso", "todo" */
function avatarSVG(av0, px, zona) {
  const av = avCompleto(av0), u = "a" + (++_avId), D = avOscuro;
  zona = zona || (px && px < 90 ? "cara" : "todo");
  const piel = AV.piel[av[0]], pelo = AV.pelo[av[2]], hat = AV.cSomb[av[4]], coat = AV.abrigo[av[6]], chica = av[7] === 1;
  const est = av[1], som = av[3], mod = av[8], gu = av[9], lap = av[10], med = av[11], ros = av[12], com = av[13], fon = av[14];
  const lg = (id, a, b, c, dir = "0 0 1 1") => { const [x1, y1, x2, y2] = dir.split(" "); return `<linearGradient id="${u}${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`; };
  const f = id => `url(#${u}${id})`;
  const guC = [piel, "#1c1c24", "#5d3a1e", "#ece7da", "#8c97a8", "#d29a27"][gu];
  const oro = f("oro"), OSC = "#0a0c1c";

  /* ---- cabeza ---- */
  const cara = chica
    ? "M89 82C88 54 102 42 120 42C138 42 152 54 151 82C151 101 145 114 135 125Q127 134 120 135Q113 134 105 125C95 114 89 101 89 82Z"
    : "M88 82C87 54 101 42 120 42C139 42 153 54 152 82C152 98 149 110 143 120L131 134Q120 139 109 134L97 120C91 110 88 98 88 82Z";
  const ojo = (x, s) => `<path d="M${x - 9 * s} 90Q${x - 2 * s} 83.5 ${x + 9 * s} 87.5Q${x + 5 * s} 95 ${x - 2 * s} 94.6Q${x - 7 * s} 94 ${x - 9 * s} 90Z" fill="#f4f1ea"/><circle cx="${x}" cy="89.6" r="4.2" fill="${["#4b7fb8", "#5b8a4a", "#8a5a2a"][(av[0] + av[2]) % 3]}"/><circle cx="${x}" cy="89.6" r="2" fill="#0b0b12"/><circle cx="${x - 1.4}" cy="88" r="1.2" fill="#fff"/><path d="M${x - 10 * s} 90.5Q${x - 2 * s} 82 ${x + 10.5 * s} ${chica ? 85.6 : 87}" fill="none" stroke="#120d0d" stroke-width="${chica ? 2.8 : 2.2}" stroke-linecap="round"/>`;
  const pesta = chica ? `<path d="M96.5 87.5L91 83.5M98.5 85.5L94.5 81M143.5 87.5L149 83.5M141.5 85.5L145.5 81" stroke="#120d0d" stroke-width="1.7" stroke-linecap="round"/><circle cx="88" cy="103" r="2.6" fill="${oro}"/><circle cx="152" cy="103" r="2.6" fill="${oro}"/>` : "";
  const ceja = `<path d="M94 ${chica ? 79 : 78}Q103 ${chica ? 74 : 75} 113.5 82" transform="translate(${chica ? 0 : 0},0)" fill="none" stroke="${D(pelo, .8)}" stroke-width="${chica ? 3 : 4.6}" stroke-linecap="round"/><path d="M146 ${chica ? 79 : 78}Q137 ${chica ? 74 : 75} 126.5 82" fill="none" stroke="${D(pelo, .8)}" stroke-width="${chica ? 3 : 4.6}" stroke-linecap="round"/>`;
  const rasgos = `${ojo(105, -1)}${ojo(135, 1)}${pesta}${ceja}
    <path d="M121 88Q124 100 126.5 106Q123 110.5 116 108.5" fill="none" stroke="${D(piel, .62)}" stroke-width="2" stroke-linecap="round"/>
    ${chica ? `<path d="M110 120Q116 116.5 120 118.4Q124 116.5 131 119.4Q121 126.5 110 120Z" fill="#a83a40"/><path d="M110 120Q120 121.6 131 119.4" stroke="#5c1a22" stroke-width="1.2" fill="none"/>` : `<path d="M108 120.5Q119 123.5 131.5 117.8" fill="none" stroke="${D(piel, .42)}" stroke-width="2.6" stroke-linecap="round"/><path d="M114 127Q120 128.6 126 126.6" fill="none" stroke="${D(piel, .7)}" stroke-width="1.8" stroke-linecap="round"/>`}`;
  const cabeza = `<path d="${chica ? "M106 116h28v44q-14 14-28 0Z" : "M102 116h36v44q-18 16-36 0Z"}" fill="${D(piel, .68)}"/><ellipse cx="88" cy="92" rx="5" ry="10" fill="${D(piel, .88)}"/><ellipse cx="152" cy="92" rx="5" ry="10" fill="${D(piel, .7)}"/>
    <path d="${cara}" fill="${f("piel")}"/><clipPath id="${u}cc"><path d="${cara}"/></clipPath>
    <g clip-path="url(#${u}cc)"><path d="M126 36Q132 84 128 104Q142 112 128 142H160V36Z" fill="#1a0d22" opacity=".24"/><path d="M90 100Q97 112 108 128L96 130 84 104Z" fill="#1a0d22" opacity=".16"/>${som ? `<rect x="80" y="36" width="80" height="44" fill="${f("sh")}"/>` : ""}</g>
    ${rasgos}`;

  /* ---- pelo ---- */
  const pg = f("pelo"), mech = D(pelo, 1.35); let atras = "", frente = "";
  if (est === 0 && chica) atras = `<path d="M86 60C72 78 72 112 78 134Q90 142 102 134H138Q150 142 162 134C168 112 168 78 154 60Z" fill="${pg}"/><path d="M80 90Q76 112 82 132M160 90Q164 112 158 132" stroke="${mech}" stroke-width="1.6" fill="none" opacity=".5"/>`;
  if (est === 1 && chica) atras = `<path d="M88 52C66 74 72 112 64 146Q58 172 70 192Q92 200 102 176L104 130H136L138 176Q150 202 172 190Q182 170 176 146C168 112 174 74 152 52Z" fill="${pg}"/><path d="M78 84Q74 120 72 150Q68 172 76 188M162 84Q166 120 168 150Q172 172 164 188M86 110Q82 150 86 184M154 110Q158 150 154 184" stroke="${mech}" stroke-width="1.6" fill="none" opacity=".5"/>`;
  else if (est === 1) atras = `<path d="M84 74C74 116 74 158 62 196Q92 208 104 178H138Q150 210 180 194C164 158 168 112 156 74Z" fill="${pg}"/><path d="M80 110Q80 156 72 190M162 112Q162 156 172 188" stroke="${mech}" stroke-width="1.6" fill="none" opacity=".5"/>`;
  if (est === 3) atras = `<path d="M146 56C184 52 196 92 182 128Q178 154 190 172Q160 166 160 130C162 104 158 84 142 74Z" fill="${pg}"/><path d="M160 64Q182 84 172 124Q170 146 178 162" stroke="${mech}" stroke-width="1.6" fill="none" opacity=".5"/>`;
  if (est === 2) { atras = [[84, 66], [78, 84], [82, 102], [156, 66], [162, 84], [158, 102]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="${pg}"/>`).join(""); frente = [[90, 56], [102, 44], [118, 39], [134, 43], [148, 55], [108, 54], [128, 53]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${pg}"/><path d="M${x - 6} ${y - 3}a7 7 0 0 1 11-3" stroke="${mech}" stroke-width="1.5" fill="none" opacity=".6"/>`).join(""); }
  else if (est === 4) frente = `<path d="M88 80Q86 42 120 41Q154 42 152 80Q148 58 136 54Q120 49 104 54Q92 58 88 80Z" fill="${pelo}" opacity=".62"/>`;
  else if (est === 0) frente = `<path d="M87 88Q79 40 108 34Q104 26 118 30Q148 22 155 54Q158 70 153 88L148 70Q140 56 126 58L132 50Q112 62 98 62Q90 72 87 88Z" fill="${pg}"/><path d="M100 48Q116 36 140 44M96 56Q110 48 122 44" stroke="${mech}" stroke-width="1.8" fill="none" opacity=".55"/>`;
  else frente = `<path d="M86 96Q80 36 120 33Q160 36 154 96Q152 70 138 56Q116 72 94 70Q88 80 86 96Z" fill="${pg}"/><path d="M98 54Q116 42 138 50M94 62Q112 60 128 50" stroke="${mech}" stroke-width="1.8" fill="none" opacity=".5"/>`;

  /* ---- sombrero ---- */
  const hg = f("hat"), hD = D(hat, .55), hL = D(hat, 1.3); let ho = "", hoAtras = "";
  if (som === 1) ho = `<path d="M82 66Q82 16 120 14Q158 16 158 66Q120 48 82 66Z" fill="${hg}"/><path d="M104 18Q96 38 97 58M136 18Q144 38 143 58M120 14V54M86 40Q120 24 154 40" stroke="${hD}" stroke-width="2" fill="none" opacity=".7"/><path d="M78 64Q120 42 162 64Q166 74 156 76Q120 58 84 76Q74 74 78 64Z" fill="${hD}"/><path d="M80 62Q72 84 82 100L92 74ZM160 62Q168 84 158 100L148 74Z" fill="${hg}"/><path d="M112 12h16l-4 8h-8Z" fill="${hD}"/>`;
  if (som === 2) ho = `<path d="M84 56Q82 20 102 14Q112 22 122 18Q136 10 146 20Q158 30 156 56Z" fill="${hg}"/><path d="M110 17Q114 34 108 48" stroke="${hD}" stroke-width="3" fill="none" opacity=".6"/><path d="M84 46Q120 58 156 46V58Q120 70 84 58Z" fill="${OSC}"/><path d="M84 47Q120 59 156 47" stroke="#d29a27" stroke-width="1.4" fill="none"/><path d="M58 62Q66 52 84 56Q120 68 156 56Q176 50 184 58Q172 78 120 78Q72 78 58 62Z" fill="${hg}"/><path d="M58 62Q72 78 120 78Q172 78 184 58" stroke="${hL}" stroke-width="1.6" fill="none" opacity=".55"/>`;
  if (som === 3) ho = `<path d="M80 62Q66 40 96 26Q136 10 164 34Q176 50 154 62Q118 46 80 62Z" fill="${hg}"/><path d="M80 62Q118 46 154 62L152 70Q118 54 83 70Z" fill="${hD}"/><path d="M122 18l3-9" stroke="${hD}" stroke-width="5" stroke-linecap="round"/><path d="M90 40Q110 26 138 28" stroke="${hL}" stroke-width="2" fill="none" opacity=".5"/>`;
  if (som === 4) ho = `<path d="M86 58Q82 12 120 12Q158 12 154 58Z" fill="${hg}"/><path d="M86 46Q120 56 154 46V58Q120 68 86 58Z" fill="${OSC}"/><path d="M70 60Q72 50 84 56Q120 68 156 56Q168 50 170 60Q162 74 120 74Q78 74 70 60Z" fill="${hg}"/><path d="M98 24Q108 17 120 17" stroke="${hL}" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>`;
  if (som === 5) ho = `<path d="M86 54Q82 14 104 8Q120 18 136 8Q158 14 154 54Z" fill="${hg}"/><path d="M85 42Q120 54 155 42V56Q120 68 85 56Z" fill="#8f1d18"/><path d="M34 70Q58 46 86 54Q120 66 154 54Q184 44 208 54Q190 84 120 80Q62 80 34 70Z" fill="${hg}"/><path d="M34 70Q62 80 120 80Q190 84 208 54" stroke="${hL}" stroke-width="1.8" fill="none" opacity=".6"/><path d="M150 46Q172 20 184 2Q184 30 160 52Z" fill="#d8d2c4"/><path d="M152 48Q172 28 183 6" stroke="#8a8474" stroke-width="1.2" fill="none"/>`;
  if (som === 6) ho = `<path d="M90 54L86 -14Q120 -24 154 -14L150 54Z" fill="${hg}"/><path d="M86 -14Q120 -4 154 -14Q120 -24 86 -14Z" fill="${hD}"/><path d="M89 38Q120 50 151 38V54Q120 66 90 54Z" fill="#7a1a16"/><path d="M66 58Q70 46 88 53Q120 66 152 53Q170 46 174 58Q164 76 120 76Q76 76 66 58Z" fill="${hg}"/><circle cx="104" cy="46" r="9" fill="none" stroke="${oro}" stroke-width="4" stroke-dasharray="4 2.2"/><circle cx="104" cy="46" r="6" fill="none" stroke="${oro}" stroke-width="3"/><path d="M98 -8L100 34" stroke="${hL}" stroke-width="3" opacity=".35"/>`;
  if (som === 7) { hoAtras = `<path d="M120 10Q66 14 68 90Q66 150 50 206H190Q174 150 172 90Q174 14 120 10Z" fill="${D(hat, .42)}"/>`; ho = `<path fill-rule="evenodd" d="M120 8Q62 14 66 92Q66 150 50 208Q92 212 104 164Q86 128 87 88Q88 48 120 40Q152 48 153 88Q154 128 136 164Q148 212 190 208Q174 150 174 92Q178 14 120 8Z" fill="${hg}"/><path d="M120 40Q88 48 87 88Q86 128 104 164M120 40Q152 48 153 88Q154 128 136 164" stroke="${hD}" stroke-width="3" fill="none"/><path d="M120 9Q74 18 74 90Q74 140 62 190" stroke="${hL}" stroke-width="2" fill="none" opacity=".5"/>`; }
  if (som >= 5 && est === 2 && som !== 7) frente = "";
  if (som === 7) { frente = est === 4 ? frente : `<path d="M92 80Q96 58 122 56Q108 68 98 72Z" fill="${pg}"/>`; if (est !== 1) atras = ""; }
  else if (som && est !== 4) frente = `<path d="M87 60H153L153 90Q150 74 146 70L94 70Q90 76 87 92Z" fill="${pg}"/>` + (est === 2 ? [[88, 74], [87, 86], [152, 74], [153, 86]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${pg}"/>`).join("") : "");

  /* ---- chaquetón ---- */
  const cg = f("coat"), cD = D(coat, .5), cL = D(coat, 1.32), camisa = `<path d="M98 158L120 214 142 158 134 150H106Z" fill="#e9e4d6"/><path d="M98 158L120 214 112 170Z" fill="#b9b3a4"/><path d="M114 166h12l-2 8 5 34-9 12-9-12 5-34Z" fill="${mod === 4 ? "#1b1b26" : "#8f1d18"}"/>`;
  const base = `<path d="M8 304C8 238 30 204 78 188Q94 182 100 166H140Q146 182 162 188C210 204 232 238 232 304Z" fill="${cg}"/><path d="M8 304C8 238 30 204 78 188" fill="none" stroke="#9fc0ff" stroke-width="2.4" opacity=".55"/><path d="M44 236Q54 268 50 304M196 236Q186 268 190 304" stroke="${cD}" stroke-width="3" fill="none" opacity=".8"/>`;
  const boton = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="${oro}" stroke="#3a2600" stroke-width=".8"/>`;
  const solapas = `<path d="M100 154L78 186 92 206 82 216 118 262 120 214Z" fill="${cL}" stroke="${cD}" stroke-width="1.6"/><path d="M140 154L162 186 148 206 158 216 122 262 120 214Z" fill="${coat}" stroke="${cD}" stroke-width="1.6"/>`;
  let ropa;
  if (mod === 1) ropa = base + camisa + `<path d="M120 214L122 304" stroke="${cD}" stroke-width="3"/><path d="M104 150Q76 134 72 108Q62 150 74 190L108 232 120 214Z" fill="${cL}" stroke="${cD}" stroke-width="1.6"/><path d="M136 150Q164 134 168 108Q178 150 166 190L132 232 120 214Z" fill="${cg}" stroke="${cD}" stroke-width="1.6"/><path d="M72 108Q62 150 74 190" stroke="#9fc0ff" stroke-width="2" fill="none" opacity=".6"/>${boton(110, 252)}${boton(134, 252)}${boton(110, 280)}${boton(134, 280)}`;
  else if (mod === 2) ropa = base + camisa + solapas + `<path d="M98 158Q60 176 26 214Q2 250 -4 304H70Q64 236 104 176Z" fill="${cg}" stroke="${cD}" stroke-width="1.6"/><path d="M142 158Q180 176 214 214Q238 250 244 304H170Q176 236 136 176Z" fill="${D(coat, .75)}" stroke="${cD}" stroke-width="1.6"/><path d="M84 176Q40 220 30 304M156 176Q200 220 210 304" stroke="${cD}" stroke-width="2.4" fill="none"/><path d="M98 158Q60 176 26 214Q2 250 -4 304" stroke="#9fc0ff" stroke-width="2.2" fill="none" opacity=".5"/><path d="M96 170Q120 190 144 170" stroke="${oro}" stroke-width="4" fill="none"/><circle cx="96" cy="170" r="7" fill="${oro}"/><circle cx="144" cy="170" r="7" fill="${oro}"/>`;
  else if (mod === 3) ropa = base + `<path d="M98 152Q120 172 142 152L150 180Q120 200 90 180Z" fill="${cD}"/><path d="M70 196Q120 222 170 196L164 262Q120 292 76 262Z" fill="${f("ace")}" stroke="${OSC}" stroke-width="2"/><path d="M120 212V282M78 236Q120 258 162 236" stroke="${OSC}" stroke-width="2" fill="none" opacity=".7"/><path d="M12 246Q18 200 70 192Q74 222 56 240Q36 238 12 246ZM228 246Q222 200 170 192Q166 222 184 240Q204 238 228 246Z" fill="${f("ace")}" stroke="${OSC}" stroke-width="2"/><path d="M20 232Q36 206 66 202M176 202Q204 206 220 232" stroke="#fff" stroke-width="1.6" fill="none" opacity=".45"/><circle cx="120" cy="234" r="9" fill="#7fe7ff" opacity=".9"/><circle cx="120" cy="234" r="15" fill="#7fe7ff" opacity=".22"/>`;
  else if (mod === 4) ropa = base + camisa + solapas + `<path d="M100 154L78 186 92 206 82 216 118 262M140 154L162 186 148 206 158 216 122 262" stroke="${oro}" stroke-width="2.6" fill="none"/>${[[42, 214, -1], [198, 214, 1]].map(([x, y, s]) => `<path d="M${x - 26} ${y + 8}Q${x} ${y - 24} ${x + 26} ${y + 2 - s * 6}L${x + 22} ${y + 12}Q${x} ${y - 4} ${x - 22} ${y + 16}Z" fill="${oro}"/>${[-20, -12, -4, 4, 12, 20].map(d => `<path d="M${x + d} ${y + 6}v16" stroke="#e8b13a" stroke-width="3" stroke-linecap="round"/>`).join("")}`).join("")}<path d="M150 196Q186 226 200 262M146 204Q176 238 184 280" stroke="${oro}" stroke-width="2.4" fill="none"/>${boton(110, 276)}${boton(132, 276)}`;
  else ropa = base + camisa + solapas + `<path d="M38 214L74 194 82 204 44 228ZM202 214L166 194 158 204 196 228Z" fill="${cL}" stroke="${cD}" stroke-width="1.4"/>${boton(70, 206)}${boton(170, 206)}<path d="M28 276Q120 296 212 276V292Q120 312 28 292Z" fill="${D(coat, .4)}"/><rect x="108" y="280" width="26" height="20" rx="3" fill="none" stroke="${oro}" stroke-width="4"/>${boton(104, 266)}${boton(138, 266)}`;

  /* ---- medalla ---- */
  let meda = "";
  if (med) {
    const mx = 74, my = mod === 3 ? 250 : 246, col = [0, "#cfd6e2", "#2fae9f", "#d8443a", "#7b68e0", "#e0559f", "#f0c35a"][med];
    const pol = (n, R, r, gx, gy) => Array.from({ length: n * 2 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r : R; return (gx + q * Math.cos(a)).toFixed(1) + "," + (gy + q * Math.sin(a)).toFixed(1); }).join(" ");
    meda = med === 1 ? `<path d="M${mx} ${my - 18}L${mx + 15} ${my - 11}V${my + 4}Q${mx + 13} ${my + 15} ${mx} ${my + 21}Q${mx - 13} ${my + 15} ${mx - 15} ${my + 4}V${my - 11}Z" fill="${f("ace")}" stroke="#22283a" stroke-width="1.6"/><polygon points="${pol(5, 8, 3.4, mx, my)}" fill="#22283a"/>`
      : `<path d="M${mx - 10} ${my - 26}h20l-4 20h-12Z" fill="${med === 6 ? "#8f1d18" : col}"/><path d="M${mx - 3} ${my - 26}h6v20h-6Z" fill="#fff" opacity=".7"/>${med === 6 ? `<circle cx="${mx}" cy="${my + 6}" r="24" fill="#ffe08a" opacity=".2"/>` : ""}<polygon points="${pol(med === 6 ? 8 : 6, med === 6 ? 20 : 16, med === 6 ? 11 : 11, mx, my + 6)}" fill="${oro}" stroke="#4a3200" stroke-width="1"/><circle cx="${mx}" cy="${my + 6}" r="8" fill="${med === 6 ? "#fff3c4" : col}" stroke="#4a3200" stroke-width="1"/><polygon points="${pol(5, 5.5, 2.3, mx, my + 6)}" fill="${med === 6 ? "#b3261e" : "#fff"}"/>`;
  }

  /* ---- mano: puño con pulgar; guantelete si corresponde ---- */
  const mano = (x, y, s) => { const g = guC, o = D(g, .5), l = D(g, 1.25); return `<g transform="translate(${x},${y}) scale(${s},1)">${gu ? `<path d="M-15 12H15L19 38H-19Z" fill="${gu >= 4 ? f(gu === 5 ? "oro" : "ace") : D(g, .8)}" stroke="${OSC}" stroke-width="1.4"/>${gu >= 4 ? `<path d="M-17 22H17M-18 30H18" stroke="${OSC}" stroke-width="1.2" opacity=".6"/>` : `<path d="M-16 17H16" stroke="${l}" stroke-width="1.6" opacity=".6"/>`}` : ""}
      <path d="M-15 -8Q-16 -15 -8 -15H8Q15 -15 15 -7V8Q14 17 5 17H-6Q-15 17 -15 8Z" fill="${gu >= 4 ? f(gu === 5 ? "oro" : "ace") : g}" stroke="${o}" stroke-width="1.6"/>${[-7.5, 0, 7.5].map(d => `<path d="M${d - 7} -2h13" stroke="${o}" stroke-width="1.5" transform="translate(${d === 0 ? 0 : 0},${d})"/>`).join("")}<path d="M-14 6Q-4 -2 7 1" stroke="${o}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M-13 6Q-4 -1 6 1" stroke="${gu >= 4 ? (gu === 5 ? "#ffe08a" : "#d5dce8") : l}" stroke-width="4.4" stroke-linecap="round" fill="none"/></g>`; };
  const manga = (d, x) => `<path d="${d}" fill="${cg}" stroke="${cD}" stroke-width="2"/>`;

  /* ---- lupa (mano derecha de la imagen) ---- */
  const L = av[5], lx = 186, ly = 156, vid = `<circle cx="${lx}" cy="${ly}" r="25" fill="${f("vid")}"/><path d="M${lx - 16} ${ly - 8}Q${lx - 10} ${ly - 19} ${lx + 2} ${ly - 19}" stroke="#fff" stroke-width="3.4" fill="none" opacity=".85" stroke-linecap="round"/>`;
  const aro = (r, c, w) => `<circle cx="${lx}" cy="${ly}" r="${r}" fill="none" stroke="${OSC}" stroke-width="${w + 2.5}"/><circle cx="${lx}" cy="${ly}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const mango = c => `<path d="M${lx + 2} ${ly + 26}L${lx + 7} ${ly + 86}" stroke="${OSC}" stroke-width="12" stroke-linecap="round"/><path d="M${lx + 2} ${ly + 26}L${lx + 7} ${ly + 86}" stroke="${c}" stroke-width="8.5" stroke-linecap="round"/>`;
  const halo = c => `<circle class="av-luz" cx="${lx}" cy="${ly}" r="50" fill="${c}" opacity=".1"/><circle class="av-luz" cx="${lx}" cy="${ly}" r="38" fill="${c}" opacity=".18"/>`;
  const lupa = L === 1 ? halo("#dfe8ff") + mango("#39404f") + vid + aro(26, f("ace"), 5.5)
    : L === 2 ? halo("#ffd36b") + mango("#16161d") + `<rect x="${lx - 26}" y="${ly - 26}" width="52" height="52" rx="9" fill="${f("vid")}"/><path d="M${lx - 17} ${ly - 4}V${ly - 17}H${lx - 2}" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/><rect x="${lx - 26}" y="${ly - 26}" width="52" height="52" rx="9" fill="none" stroke="#17171f" stroke-width="8"/><rect x="${lx - 26}" y="${ly - 26}" width="52" height="52" rx="9" fill="none" stroke="#d29a27" stroke-width="2"/>`
      : L === 3 ? halo("#ff7a5c") + mango("#5a100c") + `<circle cx="${lx}" cy="${ly}" r="33" fill="${f("vid")}"/><path d="M${lx - 21} ${ly - 10}Q${lx - 13} ${ly - 25} ${lx + 3} ${ly - 25}" stroke="#fff" stroke-width="4" fill="none" opacity=".85" stroke-linecap="round"/>` + aro(33, "#c52a20", 7) + `<circle cx="${lx}" cy="${ly}" r="33" fill="none" stroke="#ff9d8a" stroke-width="1.6"/>`
        : L === 4 ? halo("#5fd8ff") + mango("#1c4f86") + `<polygon points="${[0, 1, 2, 3, 4, 5, 6, 7].map(i => (lx + 31 * Math.cos(i * Math.PI / 4 + .39)).toFixed(1) + "," + (ly + 31 * Math.sin(i * Math.PI / 4 + .39)).toFixed(1)).join(" ")}" fill="#5fd8ff" fill-opacity=".45" stroke="#c8f6ff" stroke-width="5"/><path d="M${lx - 28} ${ly - 12}L${lx} ${ly}L${lx + 12} ${ly - 28}M${lx} ${ly}L${lx + 28} ${ly + 12}M${lx} ${ly}L${lx - 12} ${ly + 28}" stroke="#e9fcff" stroke-width="1.6" opacity=".8" fill="none"/>`
          : L === 5 ? halo("#ffe08a") + mango("#7a1a16") + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${lx - 5} ${ly - 31}L${lx} ${ly - 45}L${lx + 5} ${ly - 31}Z" fill="${oro}" transform="rotate(${i * 45} ${lx} ${ly})"/>`).join("") + vid + aro(27, oro, 7) + `<circle cx="${lx}" cy="${ly - 27}" r="4" fill="#d8443a"/>`
            : halo("#ffd36b") + mango("#6b4020") + vid + aro(26, oro, 6);
  const brazoL = manga("M168 306Q166 256 176 240H212Q232 262 234 306Z") + lupa + mano(191, 226, 1) + (gu ? "" : `<path d="M174 240H212L214 252H172Z" fill="${cL}" stroke="${cD}" stroke-width="1.4"/>`);

  /* ---- lapicera (mano izquierda de la imagen) ---- */
  const px0 = 46, py0 = 238;
  const pluma = [``, `<path d="M${px0 + 14} ${py0 + 22}L${px0 - 16} ${py0 - 52}" stroke="${OSC}" stroke-width="9"/><path d="M${px0 + 14} ${py0 + 22}L${px0 - 13} ${py0 - 44}" stroke="#e0a92e" stroke-width="6.5"/><path d="M${px0 - 16} ${py0 - 42}L${px0 - 19} ${py0 - 60}L${px0 - 8} ${py0 - 46}Z" fill="#efd9b4"/><path d="M${px0 - 18} ${py0 - 54}l-1-6 4 4Z" fill="#222"/>`,
    `<path d="M${px0 + 14} ${py0 + 22}L${px0 - 13} ${py0 - 44}" stroke="${OSC}" stroke-width="11" stroke-linecap="round"/><path d="M${px0 + 14} ${py0 + 22}L${px0 - 13} ${py0 - 44}" stroke="#1d2a55" stroke-width="8" stroke-linecap="round"/><path d="M${px0 - 9} ${py0 - 34}l-4-10" stroke="${oro}" stroke-width="9"/><path d="M${px0 - 18} ${py0 - 44}L${px0 - 21} ${py0 - 66}L${px0 - 8} ${py0 - 48}Z" fill="${oro}" stroke="#3a2600"/>`,
    `<path d="M${px0 + 12} ${py0 + 24}Q${px0 - 6} ${py0 - 10} ${px0 - 16} ${py0 - 66}" stroke="#8a8474" stroke-width="3" fill="none"/><path d="M${px0 + 2} ${py0 - 4}Q${px0 - 34} ${py0 - 20} ${px0 - 26} ${py0 - 88}Q${px0 + 14} ${py0 - 56} ${px0 + 2} ${py0 - 4}Z" fill="#ece7da" stroke="#8a8474"/><path d="M${px0} ${py0 - 8}Q${px0 - 14} ${py0 - 40} ${px0 - 24} ${py0 - 82}M${px0 - 8} ${py0 - 28}l-14-8M${px0 - 12} ${py0 - 44}l-12-10M${px0 - 9} ${py0 - 34}l10-10M${px0 - 14} ${py0 - 52}l8-8" stroke="#a8a08c" stroke-width="1.4" fill="none"/>`,
    `<g class="av-luz"><circle cx="${px0 - 14}" cy="${py0 - 46}" r="34" fill="#ff7a2c" opacity=".25"/></g><path d="M${px0 + 12} ${py0 + 24}Q${px0 - 6} ${py0 - 10} ${px0 - 14} ${py0 - 40}" stroke="#3a1408" stroke-width="5" fill="none"/><path d="M${px0 + 2} ${py0 - 4}Q${px0 - 42} ${py0 - 24} ${px0 - 22} ${py0 - 62}Q${px0 - 24} ${py0 - 48} ${px0 - 16} ${py0 - 46}Q${px0 - 22} ${py0 - 78} ${px0 + 2} ${py0 - 94}Q${px0 - 6} ${py0 - 70} ${px0 + 8} ${py0 - 54}Q${px0 + 16} ${py0 - 28} ${px0 + 2} ${py0 - 4}Z" fill="#ff6a1f"/><path d="M${px0} ${py0 - 8}Q${px0 - 22} ${py0 - 26} ${px0 - 9} ${py0 - 48}Q${px0 - 4} ${py0 - 56} ${px0 - 3} ${py0 - 66}Q${px0 + 10} ${py0 - 34} ${px0} ${py0 - 8}Z" fill="#ffd84a"/>`][lap];
  const brazoP = lap || gu ? manga("M2 306Q4 268 24 252H64Q74 270 72 306Z") + (pluma || "") + mano(46, 240, -1) + (gu ? "" : `<path d="M26 254H66L68 266H22Z" fill="${cL}" stroke="${cD}" stroke-width="1.4"/>`) : "";

  /* ---- rostro ---- */
  const extra = ["", `<path d="M139 76L147 108M137.5 86l8-2M140 96l8-2" stroke="${D(piel, .5)}" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M140 77L148 108" stroke="#f3b8a8" stroke-width=".9" opacity=".8"/>`,
    `<circle cx="135" cy="90" r="13" fill="#cfeaff" fill-opacity=".28"/><circle cx="135" cy="90" r="13" fill="none" stroke="${OSC}" stroke-width="5"/><circle cx="135" cy="90" r="13" fill="none" stroke="${oro}" stroke-width="3"/><path d="M128 84q3-4 7-4" stroke="#fff" stroke-width="2" fill="none"/><path d="M147 95Q158 130 148 168" stroke="#e8b13a" stroke-width="1.8" fill="none" stroke-dasharray="3 1.6"/>`,
    `<path fill-rule="evenodd" d="M84 80Q104 72 120 82Q136 72 156 80Q156 100 138 101Q126 101 120 93Q114 101 102 101Q84 100 84 80ZM95 90Q104 82 113.5 90Q105 97 95 90ZM145 90Q136 82 126.5 90Q135 97 145 90Z" fill="#14141c" stroke="#d29a27" stroke-width="1.2"/>`,
    `<path d="M86 102Q120 94 154 102Q152 126 134 138L122 154 108 138Q90 126 86 102Z" fill="#8f1d18"/><path d="M92 108Q120 102 148 108M98 120Q120 114 142 120M108 132Q120 128 132 132" stroke="#5a0f0c" stroke-width="2" fill="none"/><path d="M88 104Q120 96 152 104" stroke="#e0685c" stroke-width="1.6" fill="none"/>`,
    `<path d="M84 84H156V94H84Z" fill="#2a1a10"/>${[105, 135].map(x => `<circle cx="${x}" cy="90" r="14" fill="${oro}" stroke="${OSC}" stroke-width="2"/><circle cx="${x}" cy="90" r="10" fill="#0e2b3a"/><path d="M${x - 7} 92a8 8 0 0 1 10-9" stroke="#7fe7ff" stroke-width="3" fill="none"/>`).join("")}<path d="M118 88h4" stroke="${OSC}" stroke-width="4"/>`][ros];

  /* ---- compañero, sobre el hombro izquierdo de la imagen ---- */
  const compa = ["", `<g><path d="M44 200Q18 190 22 160Q24 142 42 138Q58 134 62 148L78 152 62 157Q66 184 50 202L34 226 32 204Z" fill="#12131f" stroke="#5a6aa8" stroke-width="1.4"/><path d="M26 164Q40 172 44 196M30 156Q46 166 52 186" stroke="#39457a" stroke-width="1.8" fill="none"/><circle cx="52" cy="147" r="3.2" fill="#ffcf3f"/><circle cx="52.6" cy="147" r="1.4" fill="#000"/><path d="M62 148L78 152 62 156Z" fill="#4a4f66"/><path d="M42 202v10M50 201v9" stroke="#4a4f66" stroke-width="3"/></g>`,
    `<g><path d="M30 214Q14 176 34 160L30 138 44 148H56L70 138 67 160Q82 180 68 206Q50 222 30 214Z" fill="#15151f" stroke="#5a5f8a" stroke-width="1.4"/><path d="M36 206Q8 222 6 250Q4 262 12 262Q12 236 44 214Z" fill="#15151f"/><ellipse cx="43" cy="163" rx="5" ry="5.6" fill="#b7f04a"/><ellipse cx="58" cy="163" rx="5" ry="5.6" fill="#b7f04a"/><path d="M43 158v10M58 158v10" stroke="#0a0a10" stroke-width="2.4"/><path d="M48 172h5l-2.5 3Z" fill="#c77"/><path d="M36 172l-14-3M36 175l-14 2M65 172l12-3M65 175l12 2" stroke="#9aa0c8" stroke-width=".9"/></g>`,
    `<g><path d="M28 206Q16 160 30 142L28 128 42 136H56L70 128 68 142Q82 162 68 206Q48 220 28 206Z" fill="#7a5a36" stroke="#3a2814" stroke-width="1.6"/><path d="M36 176Q48 168 62 176Q62 202 48 208Q36 202 36 176Z" fill="#d9c199"/><path d="M40 182l4 4 4-4 4 4 4-4M42 192l4 4 4-4 4 4" stroke="#7a5a36" stroke-width="1.6" fill="none"/><circle cx="41" cy="152" r="9.5" fill="#efe2c4"/><circle cx="57" cy="152" r="9.5" fill="#efe2c4"/><circle cx="41" cy="152" r="6.4" fill="#ff9d1f"/><circle cx="57" cy="152" r="6.4" fill="#ff9d1f"/><circle cx="41" cy="152" r="3" fill="#111"/><circle cx="57" cy="152" r="3" fill="#111"/><path d="M46 158h6l-3 8Z" fill="#3a2814"/></g>`,
    `<g class="av-flota"><ellipse cx="40" cy="146" rx="30" ry="30" fill="#7fe7ff" opacity=".12"/><circle cx="40" cy="146" r="20" fill="${f("ace")}" stroke="${OSC}" stroke-width="2"/><path d="M20 146h40" stroke="${OSC}" stroke-width="1.4"/><circle cx="44" cy="146" r="9" fill="#0b1524"/><circle cx="44" cy="146" r="5" fill="#ff4a3c"/><circle cx="42.4" cy="144" r="1.6" fill="#fff"/><path d="M40 126V114M28 114h24" stroke="#cfd6e2" stroke-width="3" stroke-linecap="round"/><path d="M34 166l-5 11M46 166l5 11" stroke="#cfd6e2" stroke-width="3" stroke-linecap="round"/></g>`][com];

  /* ---- fondo ---- */
  const fondo = [`<circle cx="120" cy="110" r="150" fill="${f("aur")}"/>`,
    `<circle cx="120" cy="96" r="92" fill="#fff3c4" opacity=".12"/><circle cx="120" cy="96" r="78" fill="#f4e6b4"/><circle cx="86" cy="70" r="12" fill="#d8c78c" opacity=".7"/><circle cx="160" cy="118" r="15" fill="#d8c78c" opacity=".6"/><circle cx="150" cy="52" r="7" fill="#d8c78c" opacity=".7"/>`,
    `<circle cx="120" cy="110" r="150" fill="${f("aur")}"/><path d="M-6 30Q30 4 70 24Q110 -6 150 20Q196 0 248 34V-10H-6Z" fill="#39407a" opacity=".9"/><g class="av-rayo"><path d="M40 20L22 84 40 80 18 150 62 66 42 70 60 22Z" fill="#e8f3ff"/><path d="M206 10L190 66 206 62 196 104 226 50 210 54 222 12Z" fill="#a9c8ff"/></g>`,
    `<circle cx="120" cy="140" r="150" fill="#ff6a1f" opacity=".28"/><g class="av-llama"><path d="M-6 304Q-10 190 26 130Q28 168 46 172Q34 100 78 40Q74 90 100 100Q100 40 128 4Q126 58 152 92Q168 84 164 46Q206 100 196 170Q212 162 214 134Q250 196 246 304Z" fill="#d6401a" opacity=".85"/><path d="M14 304Q12 220 44 176Q50 206 64 206Q56 140 94 96Q98 130 118 134Q122 88 136 66Q144 118 166 130Q176 122 176 104Q200 156 190 206Q204 204 208 190Q230 236 226 304Z" fill="#ff9a2a" opacity=".85"/></g>`,
    `<circle cx="120" cy="104" r="150" fill="${f("orob")}"/><g class="av-gira">${Array.from({ length: 16 }, (_, i) => `<path d="M114 104L120 -60L126 104Z" fill="#ffe08a" opacity="${i % 2 ? .1 : .22}" transform="rotate(${i * 22.5} 120 104)"/>`).join("")}</g><circle cx="120" cy="92" r="72" fill="none" stroke="#ffe08a" stroke-width="2.5" opacity=".8"/>`][fon];

  const vb = /\d/.test(zona) ? zona : zona === "cara" ? "52 8 136 170" : zona === "torso" ? "0 130 240 170" : "0 -26 240 330", [, , vw, vh] = vb.split(" ").map(Number), w = px || 200;
  return `<svg class="avs" viewBox="${vb}" width="${w}" height="${Math.round(w * vh / vw)}" role="img" aria-label="Avatar ${chica ? "de la" : "del"} detective"><defs>
    <linearGradient id="${u}piel" x1="0" y1="0" x2="1" y2=".7"><stop offset="0" stop-color="${D(piel, 1.18)}"/><stop offset=".55" stop-color="${piel}"/><stop offset="1" stop-color="${D(piel, .7)}"/></linearGradient>
    ${lg("pelo", D(pelo, 1.28), pelo, D(pelo, .5))}${lg("hat", D(hat, 1.22), hat, D(hat, .45))}${lg("coat", D(coat, 1.22), coat, D(coat, .42))}
    ${lg("oro", "#fff0b8", "#dba431", "#7a4d08")}${lg("ace", "#eef3fb", "#8c97a8", "#39414f")}
    <linearGradient id="${u}sh" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#0d0716" stop-opacity=".75"/><stop offset="1" stop-color="#0d0716" stop-opacity="0"/></linearGradient>
    <radialGradient id="${u}vid" cx=".35" cy=".3"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".6" stop-color="#a9dcff" stop-opacity=".35"/><stop offset="1" stop-color="#ffd36b" stop-opacity=".35"/></radialGradient>
    <radialGradient id="${u}aur"><stop offset="0" stop-color="#7d6bff" stop-opacity=".55"/><stop offset="1" stop-color="#1a1f45" stop-opacity="0"/></radialGradient>
    <radialGradient id="${u}orob"><stop offset="0" stop-color="#ffe08a" stop-opacity=".8"/><stop offset="1" stop-color="#c58a12" stop-opacity="0"/></radialGradient></defs>
    ${fondo}<g transform="translate(0,15)">${hoAtras}${atras}</g>${chica ? `<g transform="translate(9.6,0) scale(.92,1)">${ropa}</g>` : ropa}<g transform="translate(0,15)">${cabeza}${frente}${extra}${ho}</g>${meda}${compa}${brazoP}${brazoL}</svg>`;
}
