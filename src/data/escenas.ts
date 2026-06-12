/**
 * Escenas editoriales: marcadores de posición de la fotografía real.
 *
 * El prototipo aún no cuenta con el archivo fotográfico definitivo, así que
 * cada escena traduce a vector la intención de la foto prevista siguiendo la
 * dirección fotográfica del documento de diseño: luz dorada contenida, azules
 * profundos, verdes apagados, espacio negativo y grano muy sutil. Ninguna
 * escena muestra personas; la presencia familiar protegida se mantiene también
 * en los marcadores de posición (Laura aparece de espaldas, sin rostro).
 *
 * Cuando exista fotografía real servida desde Directus/MinIO (ADR 0001/0002),
 * estas escenas se sustituirán por imágenes optimizadas en el build.
 */

const AZUL = '#173B4D';
const AZUL_PROFUNDO = '#1C4459';
const CALIZA = '#F3EDE1';
const CALIZA_LUZ = '#FBF6EA';
const CORAL = '#E9785D';
const ARENA = '#D9B978';

const CIELO_ALTO = '#F4E7CD';
const CIELO_MEDIO = '#F2D5A8';
const HORIZONTE = '#ECB98D';
const SOL = '#FBEFD3';
const SOMBRA = 'rgba(23,59,77,0.20)';

type Paradas = [number, string][];

const grad = (id: string, paradas: Paradas, x1 = 0, y1 = 0, x2 = 0, y2 = 1) =>
  `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">` +
  paradas.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('') +
  '</linearGradient>';

const grano = (id: string) =>
  `<filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>`;

const marco = (clave: string, defs: string, cuerpo: string) =>
  `<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">` +
  `<defs>${defs}${grano(`grano-${clave}`)}</defs>${cuerpo}` +
  `<rect width="800" height="600" filter="url(#grano-${clave})" opacity="0.05"/></svg>`;

const sol = (x: number, y: number, r: number) =>
  `<circle cx="${x}" cy="${y}" r="${r * 1.9}" fill="${SOL}" opacity="0.28"/>` +
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${SOL}" opacity="0.95"/>`;

const aves = (x: number, y: number, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${AZUL}" stroke-width="3" stroke-linecap="round" opacity="0.5">` +
  `<path d="M0 8 Q8 0 16 8 Q24 0 32 8"/><path d="M46 24 Q52 18 58 24 Q64 18 70 24"/></g>`;

const autocaravana = (x: number, y: number, s = 1, color = AZUL_PROFUNDO) =>
  `<g transform="translate(${x} ${y}) scale(${s})">` +
  `<path d="M8 46 Q0 46 0 38 V26 Q0 17 9 13 L26 5 Q31 2 38 2 H126 Q136 2 136 12 V38 Q136 46 128 46 Z" fill="${color}"/>` +
  `<path d="M7 24 L26 9 H34 V24 Z" fill="${CALIZA}" opacity="0.85"/>` +
  `<rect x="46" y="10" width="24" height="13" rx="2" fill="${CALIZA}" opacity="0.85"/>` +
  `<rect x="80" y="10" width="18" height="13" rx="2" fill="${CALIZA}" opacity="0.55"/>` +
  `<circle cx="32" cy="46" r="9" fill="${AZUL}"/><circle cx="32" cy="46" r="3.5" fill="${CALIZA}"/>` +
  `<circle cx="104" cy="46" r="9" fill="${AZUL}"/><circle cx="104" cy="46" r="3.5" fill="${CALIZA}"/></g>`;

export const escenas: Record<string, string> = {
  /* Hero: llegada al final del día, mucha luz y espacio para el mensaje. */
  hero: marco(
    'hero',
    grad('hero-cielo', [[0, CIELO_ALTO], [0.55, CIELO_MEDIO], [1, HORIZONTE]]) +
      grad('hero-mar', [[0, '#3A6A82'], [1, '#27506A']]) +
      grad('hero-duna', [[0, '#EBD2A4'], [1, '#DDBB85']]),
    `<rect width="800" height="340" fill="url(#hero-cielo)"/>
     ${sol(560, 322, 44)}
     <rect y="328" width="800" height="84" fill="url(#hero-mar)"/>
     <path d="M0 332 H800" stroke="${CALIZA}" stroke-width="2" opacity="0.35"/>
     <path d="M0 600 V442 Q180 402 420 434 Q640 462 800 432 V600 Z" fill="url(#hero-duna)"/>
     <ellipse cx="528" cy="442" rx="84" ry="8" fill="${SOMBRA}"/>
     ${autocaravana(456, 388, 1)}
     <g stroke="${AZUL_PROFUNDO}" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.5">
       <path d="M150 470 q4 -16 -2 -26"/><path d="M162 474 q6 -14 2 -24"/><path d="M680 478 q4 -16 -2 -26"/>
     </g>
     ${aves(150, 110)}${aves(620, 84, 0.75)}`
  ),

  /* Rutas principales */
  'ruta-autocaravana': marco(
    'rauto',
    grad('rauto-cielo', [[0, CIELO_ALTO], [0.6, CIELO_MEDIO], [1, HORIZONTE]]) +
      grad('rauto-campo', [[0, '#93B0A0'], [1, '#7FA191']]),
    `<rect width="800" height="280" fill="url(#rauto-cielo)"/>
     ${sol(220, 226, 36)}
     <path d="M0 600 V300 Q220 258 460 282 Q650 300 800 276 V600 Z" fill="url(#rauto-campo)"/>
     <path d="M0 322 Q260 286 800 300" stroke="#6E927F" stroke-width="3" fill="none" opacity="0.5"/>
     <g fill="#6E927F" opacity="0.7">
       <circle cx="150" cy="330" r="13"/><circle cx="186" cy="338" r="9"/><circle cx="660" cy="318" r="11"/>
     </g>
     <path d="M268 600 Q330 430 392 336 Q428 286 452 268 L478 268 Q454 304 432 344 Q392 424 386 600 Z" fill="#CDB9A0"/>
     <path d="M334 600 Q380 420 444 290" stroke="${CALIZA}" stroke-width="4" stroke-dasharray="18 22" stroke-linecap="round" fill="none" opacity="0.8"/>
     <ellipse cx="368" cy="448" rx="66" ry="7" fill="${SOMBRA}"/>
     ${autocaravana(308, 398, 0.85)}`
  ),

  'ruta-ninos': marco(
    'rninos',
    grad('rninos-cielo', [[0, CIELO_ALTO], [1, CIELO_MEDIO]]) +
      grad('rninos-mar', [[0, '#4A7890'], [1, '#39637C']]),
    `<rect width="800" height="320" fill="url(#rninos-cielo)"/>
     <rect y="312" width="800" height="78" fill="url(#rninos-mar)"/>
     <path d="M0 384 Q200 376 420 384 T800 380" stroke="${CALIZA}" stroke-width="4" fill="none" opacity="0.7"/>
     <rect y="388" width="800" height="22" fill="#EAD8B0"/>
     <rect y="408" width="800" height="192" fill="#E8CF9F"/>
     <g transform="translate(520 96) rotate(14)">
       <path d="M0 -44 L30 0 L0 44 L-30 0 Z" fill="${CORAL}"/>
       <path d="M0 -44 V44 M-30 0 H30" stroke="${CALIZA}" stroke-width="3" opacity="0.7"/>
     </g>
     <path d="M520 142 Q470 220 408 252 Q358 278 332 330" stroke="${AZUL}" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round" fill="none" opacity="0.6"/>
     <g transform="translate(300 470)">
       <path d="M0 0 H56 L48 44 Q47 50 40 50 H16 Q9 50 8 44 Z" fill="${CORAL}"/>
       <path d="M6 0 Q28 -18 50 0" stroke="${AZUL}" stroke-width="4" fill="none" stroke-linecap="round"/>
       <g transform="translate(78 6) rotate(24)">
         <rect x="-3" y="0" width="6" height="34" rx="3" fill="${AZUL}"/>
         <path d="M-10 34 H10 L7 54 H-7 Z" fill="${AZUL}"/>
       </g>
     </g>
     <ellipse cx="330" cy="524" rx="60" ry="6" fill="${SOMBRA}"/>
     ${aves(170, 130, 0.8)}`
  ),

  'ruta-disney': marco(
    'rdisney',
    grad('rdisney-cielo', [[0, '#2E5A74'], [0.5, '#7E8FA0'], [0.82, '#E8B183'], [1, CIELO_MEDIO]]),
    `<rect width="800" height="600" fill="url(#rdisney-cielo)"/>
     <g fill="${CALIZA}" opacity="0.8">
       <circle cx="180" cy="90" r="2.4"/><circle cx="300" cy="60" r="1.8"/><circle cx="250" cy="160" r="1.6"/>
       <circle cx="540" cy="70" r="2"/><circle cx="620" cy="150" r="1.7"/><circle cx="430" cy="110" r="1.5"/>
     </g>
     <path d="M584 92 A34 34 0 1 0 584 162 A42 42 0 0 1 584 92 Z" fill="${SOL}" opacity="0.9"/>
     <path d="M0 600 V506 Q400 478 800 506 V600 Z" fill="${AZUL_PROFUNDO}"/>
     <g fill="${AZUL}">
       <rect x="318" y="412" width="164" height="100"/>
       <rect x="338" y="356" width="28" height="156"/><path d="M334 360 L352 318 L370 360 Z"/>
       <rect x="434" y="356" width="28" height="156"/><path d="M430 360 L448 318 L466 360 Z"/>
       <rect x="384" y="300" width="34" height="212"/><path d="M378 304 L401 240 L424 304 Z"/>
       <path d="M401 244 V218"/><path d="M401 222 L420 228 L401 236 Z" fill="${AZUL}"/>
     </g>
     <path d="M401 246 V216 M401 220 L422 227 L401 235" stroke="${AZUL}" stroke-width="3" fill="none"/>
     <g fill="${CALIZA}" opacity="0.5">
       <rect x="396" y="330" width="10" height="18" rx="5"/><rect x="348" y="380" width="8" height="14" rx="4"/>
       <rect x="444" y="380" width="8" height="14" rx="4"/>
     </g>
     <g stroke="${CALIZA}" stroke-width="2.5" stroke-linecap="round" opacity="0.85">
       <path d="M300 230 v14 M293 237 h14"/><path d="M520 300 v10 M515 305 h10"/>
     </g>`
  ),

  /* Empieza por aquí */
  'aparcar-bahia': marco(
    'bahia',
    grad('bahia-cielo', [[0, CIELO_ALTO], [0.7, CIELO_MEDIO], [1, HORIZONTE]]) +
      grad('bahia-mar', [[0, '#3A6A82'], [1, '#2C5A70']]),
    `<rect width="800" height="306" fill="url(#bahia-cielo)"/>
     ${sol(190, 240, 34)}
     <g fill="${AZUL}" opacity="0.75">
       <path d="M560 306 V286 H586 V306 Z M592 306 V278 H606 V306 Z"/>
       <path d="M614 306 V280 Q632 258 650 280 V306 Z"/>
       <path d="M656 306 V290 H700 V306 Z M704 306 V272 H716 V306 Z"/>
     </g>
     <rect y="304" width="800" height="130" fill="url(#bahia-mar)"/>
     <g stroke="${AZUL_PROFUNDO}" fill="${AZUL_PROFUNDO}">
       <path d="M236 374 Q256 388 280 374 L274 366 H242 Z" stroke="none"/>
       <path d="M258 372 V310" stroke-width="3"/>
       <path d="M258 314 L286 362 H260" fill="${CALIZA}" opacity="0.9" stroke="none"/>
       <path d="M408 356 Q424 368 444 356 L439 349 H413 Z" stroke="none"/>
       <path d="M426 354 V306" stroke-width="2.5"/>
       <path d="M426 309 L448 350 H428" fill="${CALIZA}" opacity="0.85" stroke="none"/>
     </g>
     <rect y="430" width="800" height="170" fill="#D8C49B"/>
     <g fill="${AZUL}" opacity="0.55">
       <rect x="60" y="446" width="10" height="16" rx="5"/><rect x="220" y="446" width="10" height="16" rx="5"/>
       <rect x="380" y="446" width="10" height="16" rx="5"/><rect x="540" y="446" width="10" height="16" rx="5"/>
       <rect x="700" y="446" width="10" height="16" rx="5"/>
     </g>
     <ellipse cx="560" cy="556" rx="88" ry="9" fill="${SOMBRA}"/>
     ${autocaravana(486, 500, 1.05)}
     ${aves(320, 110, 0.9)}`
  ),

  'playas-ninos': marco(
    'playas',
    grad('playas-cielo', [[0, CIELO_ALTO], [1, CIELO_MEDIO]]) +
      grad('playas-mar', [[0, '#4A7890'], [1, '#3A647D']]),
    `<rect width="800" height="330" fill="url(#playas-cielo)"/>
     <rect y="324" width="800" height="62" fill="url(#playas-mar)"/>
     <path d="M0 378 Q220 370 430 378 T800 374" stroke="${CALIZA}" stroke-width="4" fill="none" opacity="0.75"/>
     <rect y="384" width="800" height="216" fill="#E8CF9F"/>
     <g transform="translate(520 300)">
       <path d="M0 130 V14" stroke="${AZUL}" stroke-width="5" stroke-linecap="round"/>
       <path d="M-78 22 Q0 -44 78 22 Q52 8 26 16 Q0 -10 -26 16 Q-52 8 -78 22 Z" fill="${CORAL}"/>
       <path d="M-26 16 Q0 -34 26 16 Q0 -10 -26 16 Z" fill="${CALIZA_LUZ}"/>
     </g>
     <ellipse cx="540" cy="448" rx="110" ry="14" fill="${SOMBRA}"/>
     <g transform="translate(280 470)">
       <path d="M0 0 H44 L38 34 Q37 39 31 39 H13 Q7 39 6 34 Z" fill="${AZUL}"/>
       <path d="M5 0 Q22 -14 39 0" stroke="${AZUL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
     </g>
     ${aves(180, 120, 0.8)}${aves(640, 170, 0.6)}`
  ),

  'comer-disney': marco(
    'comer',
    grad('comer-fondo', [[0, '#F2DFC0'], [1, '#E9CB9B']]),
    `<rect width="800" height="600" fill="url(#comer-fondo)"/>
     <path d="M40 70 Q400 130 760 64" stroke="${AZUL}" stroke-width="2.5" fill="none" opacity="0.5"/>
     <g opacity="0.9">
       <path d="M150 88 L168 122 L186 92 Z" fill="${CORAL}"/>
       <path d="M310 106 L328 140 L346 110 Z" fill="#7FA69A"/>
       <path d="M470 108 L488 142 L506 110 Z" fill="${CORAL}"/>
       <path d="M620 90 L638 124 L656 94 Z" fill="#7FA69A"/>
     </g>
     <path d="M0 414 Q400 366 800 414 V600 H0 Z" fill="${CALIZA_LUZ}"/>
     <ellipse cx="330" cy="470" rx="120" ry="34" fill="${CALIZA}"/>
     <path d="M268 462 Q300 428 352 446 Q396 462 366 478 Q316 494 268 462 Z" fill="#C89A5F"/>
     <path d="M286 460 Q316 440 350 452 M296 470 Q326 452 358 462" stroke="#A87B43" stroke-width="2.5" fill="none" opacity="0.7"/>
     <g transform="translate(540 410)">
       <rect x="0" y="0" width="74" height="58" rx="10" fill="${CALIZA}"/>
       <path d="M74 14 Q102 18 96 38 Q92 52 72 48" fill="none" stroke="${CALIZA}" stroke-width="9"/>
       <ellipse cx="37" cy="6" rx="33" ry="7" fill="#7A4F37"/>
       <path d="M22 -14 q6 -10 0 -20 M40 -12 q6 -12 0 -24" stroke="${AZUL}" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.5"/>
     </g>
     <g transform="translate(150 470) rotate(-7)">
       <rect width="86" height="112" rx="6" fill="${CALIZA}"/>
       <path d="M14 22 H72 M14 40 H72 M14 58 H56" stroke="${AZUL}" stroke-width="3" opacity="0.35"/>
       <circle cx="28" cy="88" r="9" fill="none" stroke="${CORAL}" stroke-width="3"/>
     </g>`
  ),

  'area-campillos': marco(
    'campillos',
    grad('campillos-cielo', [[0, CIELO_ALTO], [1, '#EFC09B']]) +
      grad('campillos-lago', [[0, '#8FB0BC'], [1, '#7FA0AE']]),
    `<rect width="800" height="312" fill="url(#campillos-cielo)"/>
     ${sol(610, 250, 38)}
     <path d="M0 312 Q300 296 800 308 V330 H0 Z" fill="#84A38F" opacity="0.8"/>
     <rect y="318" width="800" height="128" fill="url(#campillos-lago)"/>
     <path d="M560 350 H664" stroke="${SOL}" stroke-width="5" opacity="0.55"/>
     <g>
       <ellipse cx="330" cy="392" rx="17" ry="12" fill="#E59A82"/>
       <path d="M344 388 Q360 376 354 362 Q350 354 342 358" stroke="#E59A82" stroke-width="5" fill="none" stroke-linecap="round"/>
       <path d="M326 402 V430 M336 402 V428" stroke="${AZUL_PROFUNDO}" stroke-width="2.5"/>
       <ellipse cx="402" cy="404" rx="15" ry="11" fill="#E59A82"/>
       <path d="M414 400 Q428 390 424 376 Q420 369 413 372" stroke="#E59A82" stroke-width="4.5" fill="none" stroke-linecap="round"/>
       <path d="M398 413 V438" stroke="${AZUL_PROFUNDO}" stroke-width="2.5"/>
     </g>
     <rect y="442" width="800" height="158" fill="#D9C490"/>
     <g fill="#84A38F">
       <circle cx="150" cy="470" r="26"/><circle cx="196" cy="482" r="18"/>
       <path d="M148 492 v26 M194 498 v20" stroke="#6E927F" stroke-width="5"/>
     </g>
     <ellipse cx="600" cy="556" rx="84" ry="8" fill="${SOMBRA}"/>
     ${autocaravana(528, 502, 0.95)}`
  ),

  /* Collage de Cádiz */
  'cadiz-caleta': marco(
    'caleta',
    grad('caleta-cielo', [[0, CIELO_ALTO], [0.7, CIELO_MEDIO], [1, HORIZONTE]]) +
      grad('caleta-mar', [[0, '#3F7088'], [1, '#2C5A70']]),
    `<rect width="800" height="270" fill="url(#caleta-cielo)"/>
     ${sol(250, 212, 30)}
     <g fill="${AZUL}" opacity="0.7">
       <path d="M580 270 V250 H600 V270 Z"/>
       <path d="M604 270 V244 Q622 222 640 244 V270 Z"/>
       <path d="M646 270 V254 H690 V270 Z M694 270 V240 H706 V270 Z"/>
     </g>
     <rect y="266" width="800" height="180" fill="url(#caleta-mar)"/>
     <path d="M330 330 Q346 342 368 330 L363 323 H336 Z" fill="${AZUL_PROFUNDO}"/>
     <path d="M0 600 V470 Q260 414 520 452 Q680 474 800 452 V600 Z" fill="#E8D2A6"/>
     <path d="M0 478 Q260 424 520 460" stroke="${CALIZA_LUZ}" stroke-width="5" fill="none" opacity="0.7"/>
     <g transform="translate(210 488)">
       <path d="M0 16 Q40 -8 96 6 Q70 30 18 28 Q4 26 0 16 Z" fill="${CORAL}"/>
       <path d="M10 14 Q46 -2 86 8" stroke="${CALIZA}" stroke-width="3" fill="none" opacity="0.6"/>
     </g>
     <g transform="translate(420 510)">
       <path d="M0 14 Q34 -6 82 5 Q60 26 16 24 Q4 22 0 14 Z" fill="${AZUL_PROFUNDO}"/>
     </g>
     ${aves(520, 110, 0.85)}`
  ),

  'cadiz-pueblo': marco(
    'pueblo',
    grad('pueblo-cielo', [[0, CIELO_ALTO], [1, CIELO_MEDIO]]),
    `<rect width="800" height="600" fill="url(#pueblo-cielo)"/>
     <path d="M0 600 V380 Q240 322 480 348 Q660 366 800 340 V600 Z" fill="#74998C"/>
     <path d="M0 600 V440 Q260 380 560 414 Q700 430 800 412 V600 Z" fill="#8FAE9C"/>
     <g fill="#6E927F" opacity="0.8">
       <circle cx="150" cy="470" r="12"/><circle cx="210" cy="500" r="9"/><circle cx="620" cy="460" r="11"/><circle cx="680" cy="492" r="8"/>
     </g>
     <path d="M340 600 Q368 520 396 470" stroke="${CALIZA_LUZ}" stroke-width="5" stroke-dasharray="14 16" stroke-linecap="round" fill="none" opacity="0.8"/>
     <g>
       <g fill="${CALIZA_LUZ}">
         <rect x="350" y="356" width="44" height="56"/><rect x="398" y="368" width="56" height="48"/>
         <rect x="458" y="352" width="40" height="60"/><rect x="392" y="318" width="30" height="52"/>
         <rect x="310" y="380" width="36" height="40"/>
       </g>
       <g fill="#D9CFBA">
         <rect x="386" y="356" width="8" height="56"/><rect x="446" y="368" width="8" height="48"/><rect x="414" y="318" width="8" height="52"/>
       </g>
       <path d="M390 318 H424 L407 300 Z" fill="${CALIZA_LUZ}"/>
       <rect x="402" y="306" width="10" height="12" fill="${CALIZA_LUZ}"/>
       <g fill="${AZUL}" opacity="0.6">
         <rect x="362" y="372" width="8" height="12"/><rect x="412" y="382" width="8" height="12"/>
         <rect x="470" y="368" width="8" height="12"/><rect x="324" y="392" width="7" height="10"/>
       </g>
     </g>
     ${aves(190, 150, 0.8)}`
  ),

  'cadiz-salinas': marco(
    'salinas',
    grad('salinas-cielo', [[0, CIELO_ALTO], [1, CIELO_MEDIO]]),
    `<rect width="800" height="240" fill="url(#salinas-cielo)"/>
     ${sol(620, 150, 30)}
     <rect y="236" width="800" height="70" fill="#A8C2B8"/>
     <path d="M0 304 H800" stroke="${AZUL}" stroke-width="3" opacity="0.35"/>
     <rect y="306" width="800" height="80" fill="#E5BCA4"/>
     <g>
       <path d="M280 384 L312 338 L344 384 Z" fill="${CALIZA_LUZ}"/>
       <path d="M312 338 L344 384 H324 Z" fill="#DCCFB6"/>
       <path d="M420 384 L446 348 L472 384 Z" fill="${CALIZA_LUZ}"/>
       <path d="M446 348 L472 384 H452 Z" fill="#DCCFB6"/>
     </g>
     <path d="M0 386 H800" stroke="${AZUL}" stroke-width="3" opacity="0.35"/>
     <rect y="388" width="800" height="96" fill="#9FB9B0"/>
     <g>
       <ellipse cx="170" cy="440" rx="12" ry="9" fill="${CALIZA_LUZ}"/>
       <path d="M178 434 Q190 424 188 414" stroke="${CALIZA_LUZ}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
       <path d="M166 448 V478 M174 448 V476" stroke="${AZUL}" stroke-width="2"/>
       <path d="M162 438 Q170 444 178 438" stroke="${AZUL}" stroke-width="2.5" fill="none"/>
     </g>
     <path d="M0 486 H800" stroke="${AZUL}" stroke-width="3" opacity="0.3"/>
     <rect y="488" width="800" height="112" fill="#8FA89C"/>`
  ),

  /* Laura, de espaldas frente al mar: retrato sin rostro. */
  laura: marco(
    'laura',
    grad('laura-cielo', [[0, CIELO_ALTO], [0.6, CIELO_MEDIO], [1, HORIZONTE]]) +
      grad('laura-mar', [[0, '#3A6A82'], [1, '#2C5A70']]),
    `<rect width="800" height="360" fill="url(#laura-cielo)"/>
     ${sol(400, 250, 52)}
     <rect y="352" width="800" height="78" fill="url(#laura-mar)"/>
     <path d="M0 356 H800" stroke="${CALIZA}" stroke-width="2" opacity="0.35"/>
     <rect y="424" width="800" height="176" fill="#E2D3B4"/>
     <rect y="424" width="800" height="14" fill="#D4C19C"/>
     <path d="M340 424 Q346 330 400 322 Q454 330 460 424 Z" fill="${AZUL_PROFUNDO}"/>
     <circle cx="400" cy="282" r="34" fill="${AZUL_PROFUNDO}"/>
     <path d="M400 240 Q452 244 462 262 Q464 270 452 270 L348 270 Q336 270 338 262 Q348 244 400 240 Z" fill="${ARENA}"/>
     <path d="M352 256 Q400 234 448 256" stroke="#C9A75D" stroke-width="3" fill="none" opacity="0.7"/>
     <path d="M452 340 Q486 350 504 376 Q510 388 498 386 Q470 376 452 360" fill="${CORAL}" opacity="0.9"/>
     ${aves(200, 120, 0.8)}${aves(580, 90, 0.7)}`
  ),

  /* Últimas paradas */
  'parada-pueblos': marco(
    'ppueblos',
    grad('ppueblos-cielo', [[0, CIELO_ALTO], [1, CIELO_MEDIO]]),
    `<rect width="800" height="600" fill="url(#ppueblos-cielo)"/>
     <path d="M0 600 V360 Q300 312 800 344 V600 Z" fill="#8FAE9C"/>
     <g fill="${CALIZA_LUZ}">
       <rect x="480" y="300" width="34" height="40"/><rect x="518" y="310" width="42" height="34"/>
       <rect x="564" y="296" width="30" height="44"/><rect x="524" y="272" width="22" height="40"/>
     </g>
     <path d="M522 272 H548 L535 258 Z" fill="${CALIZA_LUZ}"/>
     <g fill="#D9CFBA"><rect x="508" y="300" width="6" height="40"/><rect x="556" y="310" width="6" height="34"/></g>
     <path d="M200 600 Q300 480 480 360" stroke="${CALIZA_LUZ}" stroke-width="6" stroke-dasharray="16 18" stroke-linecap="round" fill="none" opacity="0.85"/>
     <g fill="#6E927F" opacity="0.8">
       <circle cx="180" cy="430" r="13"/><circle cx="240" cy="466" r="10"/><circle cx="660" cy="420" r="12"/>
     </g>
     ${sol(170, 160, 30)}`
  ),

  'parada-torunos': marco(
    'torunos',
    grad('torunos-cielo', [[0, CIELO_ALTO], [1, '#EFC9A2']]) +
      grad('torunos-agua', [[0, '#8FB0BC'], [1, '#7FA0AE']]),
    `<rect width="800" height="300" fill="url(#torunos-cielo)"/>
     ${sol(560, 230, 34)}
     <rect y="296" width="800" height="304" fill="url(#torunos-agua)"/>
     <path d="M0 360 H800 M0 440 H800" stroke="${CALIZA}" stroke-width="2" opacity="0.25"/>
     <path d="M640 600 L520 310 L560 310 L700 600 Z" fill="#C9A87A"/>
     <g stroke="#A8865A" stroke-width="4">
       <path d="M560 560 L668 560 M548 500 L644 500 M540 450 L626 450 M533 406 L612 406 M528 370 L596 370 M524 340 L582 340"/>
     </g>
     <path d="M538 310 L596 600" stroke="#B69468" stroke-width="5"/>
     <g stroke="#5E8278" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.85">
       <path d="M150 520 q-6 -38 4 -64 M170 526 q2 -42 14 -60 M190 530 q-4 -36 8 -58"/>
       <path d="M330 480 q-4 -30 4 -50 M348 484 q2 -34 12 -48"/>
     </g>
     ${aves(260, 130, 0.85)}`
  ),

  'parada-vejer': marco(
    'vejer',
    grad('vejer-cielo', [[0, CIELO_MEDIO], [1, HORIZONTE]]),
    `<rect width="800" height="600" fill="url(#vejer-cielo)"/>
     <rect x="330" y="130" width="140" height="400" fill="#EFDFC0"/>
     <path d="M376 530 V420 Q376 396 400 396 Q424 396 424 420 V530 Z" fill="${AZUL_PROFUNDO}"/>
     <rect x="362" y="300" width="26" height="34" fill="${AZUL}" opacity="0.55"/>
     <path d="M0 40 L330 140 V530 L0 600 Z" fill="${CALIZA_LUZ}"/>
     <path d="M800 20 L470 130 V530 L800 600 Z" fill="#F0E2C5"/>
     <path d="M800 20 L470 130 V210 L800 110 Z" fill="#E4D2AC" opacity="0.6"/>
     <path d="M0 600 L330 530 H470 L800 600 Z" fill="#DCC79C"/>
     <path d="M120 574 L680 574 M210 556 L590 556 M270 544 L530 544" stroke="#C9B188" stroke-width="3" opacity="0.7"/>
     <g fill="#D86A50">
       <circle cx="80" cy="120" r="14"/><circle cx="116" cy="104" r="11"/><circle cx="106" cy="140" r="12"/>
       <circle cx="146" cy="126" r="9"/><circle cx="64" cy="152" r="10"/><circle cx="134" cy="158" r="8"/>
     </g>
     <g fill="${CORAL}">
       <circle cx="96" cy="100" r="9"/><circle cx="130" cy="142" r="10"/><circle cx="70" cy="134" r="8"/>
     </g>
     <g fill="#6E927F"><circle cx="156" cy="148" r="6"/><circle cx="58" cy="108" r="6"/><circle cx="118" cy="170" r="5"/></g>
     <g transform="translate(620 220)" stroke="${AZUL}" stroke-width="3" fill="none" stroke-linecap="round">
       <path d="M0 0 H26 M13 0 V14"/><rect x="3" y="14" width="20" height="28" rx="4"/><path d="M13 46 V52"/>
     </g>`
  ),

  /* Invitación a colaborar: detalle de preparación de una ruta. */
  colabora: marco(
    'colabora',
    grad('colabora-fondo', [[0, '#EAD9B0'], [1, '#E2CD9E']]),
    `<rect width="800" height="600" fill="url(#colabora-fondo)"/>
     <circle cx="640" cy="430" r="36" fill="none" stroke="#C9A75D" stroke-width="7" opacity="0.35"/>
     <g transform="translate(400 290) rotate(-4)">
       <rect x="-160" y="-120" width="156" height="240" rx="8" fill="${CALIZA_LUZ}"/>
       <rect x="4" y="-120" width="156" height="240" rx="8" fill="${CALIZA}"/>
       <path d="M0 -120 V120" stroke="#C9B188" stroke-width="4"/>
       <path d="M-118 76 Q-80 10 -28 -16 Q30 -44 96 -58" stroke="${CORAL}" stroke-width="4" stroke-dasharray="3 13" stroke-linecap="round" fill="none"/>
       <circle cx="-118" cy="76" r="8" fill="${AZUL}"/>
       <circle cx="96" cy="-58" r="8" fill="none" stroke="${AZUL}" stroke-width="4"/>
       <path d="M-120 -70 q10 -16 24 -4 q12 10 24 -2" stroke="${AZUL}" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.5"/>
       <path d="M30 30 H120 M30 52 H120 M30 74 H92" stroke="${AZUL}" stroke-width="3" opacity="0.25"/>
       <path d="M58 -86 A14 14 0 1 0 58 -58 A18 18 0 0 1 58 -86 Z" fill="${AZUL}" opacity="0.55"/>
     </g>
     <g transform="translate(530 470) rotate(18)">
       <rect width="120" height="12" rx="6" fill="${AZUL}"/>
       <path d="M120 0 L144 6 L120 12 Z" fill="${ARENA}"/>
       <path d="M138 4.5 L144 6 L138 7.5 Z" fill="${AZUL}"/>
     </g>
     <g transform="translate(170 130)" stroke="${AZUL}" stroke-width="4" fill="none" stroke-linecap="round">
       <rect x="0" y="10" width="96" height="64" rx="10"/>
       <circle cx="48" cy="42" r="18"/>
       <path d="M24 10 L32 -2 H64 L72 10"/>
       <circle cx="82" cy="24" r="3" fill="${AZUL}" stroke="none"/>
     </g>`
  ),
};

export type EscenaNombre = keyof typeof escenas;
