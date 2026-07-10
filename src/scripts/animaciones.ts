/**
 * Sistema de movimiento de la portada.
 *
 * GSAP y ScrollTrigger se reservan para las secuencias narrativas: la entrada
 * del hero, el dibujo de la línea de ruta sincronizado con el desplazamiento,
 * los revelados de sección y la transición cromática de Cádiz. Las
 * microinteracciones (enlaces, paneles, imágenes de la selección editorial)
 * se resuelven con CSS en cada componente.
 *
 * La portada conserva todo su sentido sin animación: con
 * `prefers-reduced-motion` los trazos aparecen completos y el contenido queda
 * visible sin desplazamientos.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Puntos que ancla la línea de ruta a las secciones: fracción horizontal de
 *  la página y fracción vertical dentro de cada sección. Los puntos con
 *  `hito` reciben un marcador que brota cuando el trazo los alcanza; el
 *  resto son puntos de paso que solo dan forma a la curva. */
const PUNTOS_RUTA: Array<{ sel: string; xf: number; yf: number; hito?: boolean }> = [
  { sel: '#inicio', xf: 0.3, yf: 0.97 }, // origen: coincide con el cue del hero
  { sel: '#rutas', xf: 0.035, yf: 0.1, hito: true },
  { sel: '#rutas', xf: 0.93, yf: 0.96 },
  { sel: '#empieza', xf: 0.97, yf: 0.4, hito: true },
  { sel: '#empieza', xf: 0.5, yf: 1.02 },
  { sel: '#cadiz', xf: 0.035, yf: 0.55, hito: true },
  { sel: '#laura', xf: 0.035, yf: 0.62, hito: true },
  { sel: '#paradas', xf: 0.96, yf: 0.5, hito: true },
  { sel: '#colabora', xf: 0.035, yf: 0.55, hito: true },
  { sel: '#redes', xf: 0.5, yf: 0.8, hito: true },
];

const ANCHO_MINIMO_LINEA = 896; // en móvil, la línea global se simplifica (se oculta)

/** Franjas de fondo oscuro donde la tinta azul del plan pasa a caliza. */
const FRANJAS_OSCURAS = ['#cadiz'];

const TINTA_PLAN = '#173B4D';
const TINTA_PLAN_OSCURA = '#F3EDE1';
const OPACIDAD_PLAN = 0.35;
const OPACIDAD_PLAN_OSCURA = 0.5;

const SVG_NS = 'http://www.w3.org/2000/svg';

type Punto = { x: number; y: number; hito?: boolean };
type Hito = { marca: SVGCircleElement; longitud: number; activo: boolean };

let dibujoLinea: gsap.core.Tween | null = null;
let pulsoViajero: gsap.core.Tween | null = null;
let hitos: Hito[] = [];

/** Convierte la secuencia de puntos en una curva suave (Catmull-Rom → Bézier). */
function trazar(puntos: Array<{ x: number; y: number }>): string {
  if (puntos.length < 2) return '';
  let d = `M${puntos[0].x.toFixed(1)} ${puntos[0].y.toFixed(1)}`;
  for (let i = 0; i < puntos.length - 1; i++) {
    const p0 = puntos[Math.max(i - 1, 0)];
    const p1 = puntos[i];
    const p2 = puntos[i + 1];
    const p3 = puntos[Math.min(i + 2, puntos.length - 1)];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

/** Origen real de la ruta: el destello del cue del hero, si existe. Se
 *  descuenta el desplazamiento vertical de su entrada animada por si el
 *  recálculo llega con la secuencia del hero aún en marcha. */
function puntoDeOrigen(base: DOMRect): { x: number; y: number } | null {
  const destello = document.querySelector('[data-origen-ruta]');
  if (!destello) return null;
  const marco = destello.getBoundingClientRect();
  const cue = destello.closest('[data-hero-seq]');
  const desvio = cue ? Number(gsap.getProperty(cue, 'y')) || 0 : 0;
  return {
    x: marco.left + marco.width / 2 - base.left,
    y: marco.top + marco.height / 2 - base.top - desvio,
  };
}

/** Degradado vertical del plan: tinta azul sobre fondos claros, caliza al
 *  atravesar las franjas oscuras. */
function pintarTinta(base: DOMRect, alto: number) {
  const tinta = document.getElementById('linea-ruta-tinta');
  if (!tinta) return;
  tinta.setAttribute('x1', '0');
  tinta.setAttribute('y1', '0');
  tinta.setAttribute('x2', '0');
  tinta.setAttribute('y2', String(Math.round(alto)));

  const paradas: string[] = [];
  const parada = (posicion: number, color: string, opacidad: number) => {
    const offset = Math.min(Math.max(posicion, 0), 1).toFixed(4);
    paradas.push(`<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacidad}"/>`);
  };

  parada(0, TINTA_PLAN, OPACIDAD_PLAN);
  for (const sel of FRANJAS_OSCURAS) {
    const seccion = document.querySelector(sel);
    if (!seccion) continue;
    const marco = seccion.getBoundingClientRect();
    const desde = (marco.top - base.top) / alto;
    const hasta = (marco.bottom - base.top) / alto;
    parada(desde, TINTA_PLAN, OPACIDAD_PLAN);
    parada(desde, TINTA_PLAN_OSCURA, OPACIDAD_PLAN_OSCURA);
    parada(hasta, TINTA_PLAN_OSCURA, OPACIDAD_PLAN_OSCURA);
    parada(hasta, TINTA_PLAN, OPACIDAD_PLAN);
  }
  parada(1, TINTA_PLAN, OPACIDAD_PLAN);
  tinta.innerHTML = paradas.join('');
}

/** Crea los marcadores de hito y calcula a qué longitud del trazado brota
 *  cada uno (muestreando la curva, ya que los anclajes son vértices de ella). */
function crearHitos(
  grupo: Element,
  camino: SVGPathElement,
  puntos: Punto[],
  longitud: number,
  sinMovimiento: boolean
) {
  grupo.innerHTML = '';
  const marcados = puntos.filter((punto) => punto.hito);
  const mejores = marcados.map(() => ({ distancia: Infinity, longitud: 0 }));
  const muestras = 80 * puntos.length;
  for (let i = 0; i <= muestras; i++) {
    const parcial = (longitud * i) / muestras;
    const punto = camino.getPointAtLength(parcial);
    marcados.forEach((marcado, j) => {
      const distancia = (marcado.x - punto.x) ** 2 + (marcado.y - punto.y) ** 2;
      if (distancia < mejores[j].distancia) mejores[j] = { distancia, longitud: parcial };
    });
  }

  hitos = marcados.map((punto, j) => {
    const envoltura = document.createElementNS(SVG_NS, 'g');
    envoltura.setAttribute('transform', `translate(${punto.x.toFixed(1)} ${punto.y.toFixed(1)})`);
    const marca = document.createElementNS(SVG_NS, 'circle');
    marca.setAttribute('r', '5');
    marca.setAttribute('fill', '#F3EDE1');
    marca.setAttribute('stroke', '#E9785D');
    marca.setAttribute('stroke-width', '2.5');
    marca.setAttribute('opacity', '0.5');
    envoltura.appendChild(marca);
    grupo.appendChild(envoltura);
    if (!sinMovimiento) gsap.set(marca, { scale: 0, transformOrigin: 'center' });
    return { marca, longitud: mejores[j].longitud, activo: false };
  });
}

/** Activa el viajero y su halo pulsante. Con movimiento reducido queda oculto. */
function prepararViajero(sinMovimiento: boolean): Element | null {
  const viajero = document.getElementById('linea-ruta-viajero');
  const halo = document.getElementById('linea-ruta-halo');
  pulsoViajero?.kill();
  pulsoViajero = null;
  if (!viajero || !halo) return null;
  if (sinMovimiento) {
    gsap.set(viajero, { autoAlpha: 0 });
    return null;
  }
  gsap.set(viajero, { autoAlpha: 1 });
  pulsoViajero = gsap.fromTo(
    halo,
    { scale: 0.4, opacity: 0.45, transformOrigin: 'center' },
    { scale: 2.4, opacity: 0, duration: 1.7, repeat: -1, ease: 'power1.out' }
  );
  return viajero;
}

/** Sitúa el viajero en la punta del trazo y hace brotar (o retraerse, si el
 *  desplazamiento retrocede) los hitos ya alcanzados. */
function avanzarViaje(
  camino: SVGPathElement,
  viajero: Element | null,
  longitud: number,
  progreso: number
) {
  const recorrido = longitud * progreso;
  if (viajero) {
    const punta = camino.getPointAtLength(recorrido);
    gsap.set(viajero, { x: punta.x, y: punta.y });
  }
  for (const hito of hitos) {
    const alcanzado = recorrido >= hito.longitud - 1;
    if (alcanzado === hito.activo) continue;
    hito.activo = alcanzado;
    if (alcanzado) {
      gsap.to(hito.marca, { scale: 1, duration: 0.5, ease: 'back.out(2.4)', overwrite: 'auto' });
    } else {
      gsap.to(hito.marca, { scale: 0, duration: 0.3, ease: 'power2.in', overwrite: 'auto' });
    }
  }
}

function construirLineaRuta(sinMovimiento: boolean) {
  const svg = document.getElementById('linea-ruta');
  const plan = document.getElementById('linea-ruta-plan');
  const planFondo = document.getElementById('linea-ruta-plan-fondo');
  const trazo = document.getElementById('linea-ruta-trazo');
  const revelado = document.getElementById('linea-ruta-revelado');
  const oculto = document.getElementById('linea-ruta-oculto');
  const grupoHitos = document.getElementById('linea-ruta-hitos');
  const pagina = document.querySelector('main.pagina');
  if (!svg || !plan || !planFondo || !trazo || !revelado || !oculto || !grupoHitos || !pagina)
    return;

  dibujoLinea?.scrollTrigger?.kill();
  dibujoLinea?.kill();
  dibujoLinea = null;
  pulsoViajero?.kill();
  pulsoViajero = null;
  hitos = [];

  if (window.innerWidth < ANCHO_MINIMO_LINEA) {
    plan.removeAttribute('d');
    trazo.removeAttribute('d');
    revelado.removeAttribute('d');
    oculto.removeAttribute('d');
    grupoHitos.innerHTML = '';
    return;
  }

  const base = pagina.getBoundingClientRect();
  const ancho = base.width;
  const alto = base.height;
  svg.setAttribute('viewBox', `0 0 ${Math.round(ancho)} ${Math.round(alto)}`);

  const puntos: Punto[] = PUNTOS_RUTA.flatMap(({ sel, xf, yf, hito }) => {
    const elemento = document.querySelector(sel);
    if (!elemento) return [];
    const marco = elemento.getBoundingClientRect();
    return [{ x: ancho * xf, y: marco.top - base.top + marco.height * yf, hito }];
  });
  const origen = puntoDeOrigen(base);
  if (origen && puntos.length) puntos[0] = { ...puntos[0], ...origen };

  const camino = trazar(puntos);
  plan.setAttribute('d', camino);
  trazo.setAttribute('d', camino);
  revelado.setAttribute('d', camino);
  oculto.setAttribute('d', camino);
  planFondo.setAttribute('width', String(Math.round(ancho)));
  planFondo.setAttribute('height', String(Math.round(alto)));

  pintarTinta(base, alto);

  const caminoMedible = revelado as unknown as SVGPathElement;
  const longitud = caminoMedible.getTotalLength();

  crearHitos(grupoHitos, caminoMedible, puntos, longitud, sinMovimiento);

  if (sinMovimiento) {
    gsap.set([revelado, oculto], { strokeDasharray: 'none', strokeDashoffset: 0 });
    prepararViajero(true);
    return;
  }

  const viajero = prepararViajero(false);

  gsap.set([revelado, oculto], { strokeDasharray: longitud, strokeDashoffset: longitud });
  dibujoLinea = gsap.to([revelado, oculto], {
    strokeDashoffset: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: pagina,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
    },
    onUpdate: () => {
      if (dibujoLinea) avanzarViaje(caminoMedible, viajero, longitud, dibujoLinea.progress());
    },
  });
  avanzarViaje(caminoMedible, viajero, longitud, dibujoLinea.scrollTrigger?.progress ?? 0);
}

/** Gestos locales (mapa de Cádiz, luna del pie, prefooter) que se dibujan al entrar en pantalla. */
function prepararDibujos(sinMovimiento: boolean) {
  if (sinMovimiento) return;
  document.querySelectorAll<SVGPathElement>('svg path[data-dibuja]').forEach((camino) => {
    const longitud = camino.getTotalLength();
    gsap.set(camino, { strokeDasharray: longitud, strokeDashoffset: longitud });
    gsap.to(camino, {
      strokeDashoffset: 0,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: { trigger: camino.closest('svg'), start: 'top 82%' },
    });
  });
}

/** Etiquetas de sección: la traza en miniatura se revela al entrar en
 *  pantalla y sus brotes (hito o viajero) saltan cuando el frente del trazo
 *  los alcanza, como los hitos de la línea grande. En el hero espera a que
 *  la secuencia de entrada asiente la etiqueta. Con movimiento reducido el
 *  gesto queda completo desde el principio. */
function dibujarEtiquetas(sinMovimiento: boolean) {
  if (sinMovimiento) return;
  document.querySelectorAll<SVGSVGElement>('svg[data-etiqueta-gesto]').forEach((gesto) => {
    const traza = gesto.querySelector('[data-etiqueta-traza]');
    if (!traza) return;
    const brotes = gesto.querySelectorAll<SVGGraphicsElement>('[data-etiqueta-brote]');
    const ancho = gesto.viewBox.baseVal.width || 1;
    const duracionTraza = 0.8;

    gsap.set(traza, { clipPath: 'inset(-30% 100% -30% 0%)' });
    gsap.set(brotes, { scale: 0, transformOrigin: 'center' });

    const dibujo = gsap.timeline({
      delay: gesto.closest('[data-hero-seq]') ? 0.6 : 0,
      scrollTrigger: { trigger: gesto, start: 'top 86%' },
    });
    dibujo.to(traza, {
      clipPath: 'inset(-30% 0% -30% 0%)',
      duration: duracionTraza,
      ease: 'power2.out',
    });
    brotes.forEach((brote) => {
      const caja = brote.getBBox();
      const alcance = Math.min((caja.x + caja.width / 2) / ancho, 1);
      // Inversa de power2.out: instante en que el frente del trazo pasa por el brote.
      const momento = duracionTraza * (1 - Math.sqrt(1 - alcance));
      dibujo.to(brote, { scale: 1, duration: 0.5, ease: 'back.out(2.4)' }, momento);
    });
  });
}

/** Entrada secuencial del hero (~1,5 s en total). */
function entradaHero() {
  gsap.from('[data-hero-seq]', {
    y: 26,
    autoAlpha: 0,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.13,
    delay: 0.1,
  });
}

/** Aparición de bloques mediante desplazamientos cortos, sin animar letra a letra. */
function revelados() {
  document.querySelectorAll('[data-revela]').forEach((elemento) => {
    gsap.from(elemento, {
      y: 28,
      autoAlpha: 0,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: { trigger: elemento, start: 'top 86%' },
    });
  });
}

/** Parallax muy leve, únicamente en la fotografía de gran formato. */
function parallax() {
  document.querySelectorAll('[data-parallax]').forEach((marco) => {
    const interiores = marco.querySelectorAll('.escena-svg');
    if (!interiores.length) return;
    gsap.fromTo(
      interiores,
      { yPercent: -4, scale: 1.1 },
      {
        yPercent: 4,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: { trigger: marco, scrub: true, start: 'top bottom', end: 'bottom top' },
      }
    );
  });
}

/** Transición cromática al entrar (y al volver a salir) de la sección de Cádiz. */
function veloCadiz() {
  const velo = document.querySelector('[data-cadiz-velo]');
  if (!velo) return;
  gsap.fromTo(
    velo,
    { opacity: 1 },
    {
      opacity: 0,
      ease: 'none',
      scrollTrigger: { trigger: '#cadiz', start: 'top 80%', end: 'top 30%', scrub: true },
    }
  );
}

export function iniciarAnimaciones() {
  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  construirLineaRuta(sinMovimiento);
  prepararDibujos(sinMovimiento);
  dibujarEtiquetas(sinMovimiento);

  if (!sinMovimiento) {
    entradaHero();
    revelados();
    parallax();
    veloCadiz();
  }

  // La carga de fuentes y medios puede desplazar el trazado: se recalcula.
  window.addEventListener('load', () => {
    construirLineaRuta(sinMovimiento);
    ScrollTrigger.refresh();
  });

  let pausaReajuste: ReturnType<typeof setTimeout> | undefined;
  window.addEventListener('resize', () => {
    clearTimeout(pausaReajuste);
    pausaReajuste = setTimeout(() => construirLineaRuta(sinMovimiento), 220);
  });
}
