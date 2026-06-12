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
 *  la página y fracción vertical dentro de cada sección. Las secciones con
 *  fondo sólido la ocultan a su paso. */
const PUNTOS_RUTA: Array<{ sel: string; xf: number; yf: number }> = [
  { sel: '#inicio', xf: 0.3, yf: 0.92 },
  { sel: '#rutas', xf: 0.06, yf: 0.1 },
  { sel: '#rutas', xf: 0.93, yf: 0.96 },
  { sel: '#empieza', xf: 0.97, yf: 0.4 },
  { sel: '#empieza', xf: 0.5, yf: 1.02 },
  { sel: '#cadiz', xf: 0.05, yf: 0.55 },
  { sel: '#laura', xf: 0.06, yf: 0.62 },
  { sel: '#paradas', xf: 0.96, yf: 0.5 },
  { sel: '#colabora', xf: 0.5, yf: 0.55 },
  { sel: '#redes', xf: 0.5, yf: 0.62 },
];

const ANCHO_MINIMO_LINEA = 896; // en móvil, la línea global se simplifica (se oculta)

let dibujoLinea: gsap.core.Tween | null = null;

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

function construirLineaRuta(sinMovimiento: boolean) {
  const svg = document.getElementById('linea-ruta');
  const trazo = document.getElementById('linea-ruta-trazo');
  const revelado = document.getElementById('linea-ruta-revelado');
  const pagina = document.querySelector('main.pagina');
  if (!svg || !trazo || !revelado || !pagina) return;

  dibujoLinea?.scrollTrigger?.kill();
  dibujoLinea?.kill();
  dibujoLinea = null;

  if (window.innerWidth < ANCHO_MINIMO_LINEA) {
    trazo.removeAttribute('d');
    revelado.removeAttribute('d');
    return;
  }

  const base = pagina.getBoundingClientRect();
  const ancho = base.width;
  const alto = base.height;
  svg.setAttribute('viewBox', `0 0 ${Math.round(ancho)} ${Math.round(alto)}`);

  const puntos = PUNTOS_RUTA.flatMap(({ sel, xf, yf }) => {
    const elemento = document.querySelector(sel);
    if (!elemento) return [];
    const marco = elemento.getBoundingClientRect();
    return [{ x: ancho * xf, y: marco.top - base.top + marco.height * yf }];
  });

  const camino = trazar(puntos);
  trazo.setAttribute('d', camino);
  revelado.setAttribute('d', camino);

  const longitud = (revelado as unknown as SVGPathElement).getTotalLength();
  if (sinMovimiento) {
    gsap.set(revelado, { strokeDasharray: 'none', strokeDashoffset: 0 });
    return;
  }

  gsap.set(revelado, { strokeDasharray: longitud, strokeDashoffset: longitud });
  dibujoLinea = gsap.to(revelado, {
    strokeDashoffset: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: pagina,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
    },
  });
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
