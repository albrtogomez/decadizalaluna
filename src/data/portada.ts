/**
 * Contenido de la portada para el prototipo.
 *
 * En la plataforma definitiva estos datos se obtendrán de Directus en tiempo
 * de build (ADR 0001 y ADR 0003). La forma de estos objetos anticipa ese
 * contrato para que la sustitución sea directa: cada export se convertirá en
 * una consulta a una colección del CMS.
 *
 * Los textos editoriales fijos (hero, Cádiz, Laura, colaboraciones, redes)
 * proceden del documento de diseño del prototipo y viven en sus componentes.
 */

export interface RutaPrincipal {
  id: string;
  titulo: string;
  texto: string;
  accion: string;
  escena: string;
  notaFoto: string;
  /** La ruta de autocaravana tiene mayor peso visual (territorio diferencial). */
  dominante?: boolean;
}

export interface ContenidoDestacado {
  id: string;
  titulo: string;
  categoria: string;
  /** Explicación breve del valor práctico del contenido. */
  valor: string;
  escena: string;
  notaFoto: string;
}

export interface PublicacionReciente {
  id: string;
  titulo: string;
  categoria: string;
  fecha: string;
  fechaLegible: string;
  escena: string;
  notaFoto: string;
}

export const rutasPrincipales: RutaPrincipal[] = [
  {
    id: 'autocaravana',
    titulo: 'Viajar en autocaravana',
    texto: 'Desde elegir una ruta hasta encontrar dónde parar: te contamos cómo lo hacemos.',
    accion: 'Salir de ruta',
    escena: 'ruta-autocaravana',
    notaFoto: 'Foto prevista: carretera secundaria al atardecer con la autocaravana integrada en el paisaje',
    dominante: true,
  },
  {
    id: 'ninos',
    titulo: 'Planes con niños',
    texto: 'Ideas reales para compartir tiempo, descubrir lugares y evitar planes que solo funcionan en las fotos.',
    accion: 'Encontrar un plan',
    escena: 'ruta-ninos',
    notaFoto: 'Foto prevista: orilla con cometa y juegos de playa, sin niños identificables',
  },
  {
    id: 'disney',
    titulo: 'Disney y viajes especiales',
    texto: 'Consejos, decisiones y pequeños detalles para preparar esos viajes que se recuerdan durante años.',
    accion: 'Preparar la aventura',
    escena: 'ruta-disney',
    notaFoto: 'Foto prevista: silueta del castillo al anochecer, ambiente de víspera del viaje',
  },
];

export const contenidosDestacados: ContenidoDestacado[] = [
  {
    id: 'aparcar-bahia',
    titulo: 'Dónde aparcar en autocaravana por la Bahía de Cádiz',
    categoria: 'Autocaravana',
    valor: 'Las zonas donde aparcamos nosotros, qué permite cada una y cómo elegir según el plan que traigas.',
    escena: 'aparcar-bahia',
    notaFoto: 'Foto prevista: explanada junto a la bahía con la autocaravana aparcada y veleros al fondo',
  },
  {
    id: 'playas-ninos',
    titulo: '10 playas de Cádiz cómodas para ir con niños',
    categoria: 'Con niños',
    valor: 'Accesos fáciles, orilla tranquila y servicios cerca: las playas a las que volvemos una y otra vez.',
    escena: 'playas-ninos',
    notaFoto: 'Foto prevista: playa amplia en calma con sombrilla y cubo, sin personas reconocibles',
  },
  {
    id: 'comer-disney',
    titulo: 'Comer en Disneyland Paris: precios y consejos',
    categoria: 'Disney',
    valor: 'Lo que cuesta comer allí de verdad y cómo nos organizamos para que cada comida no sea un imprevisto.',
    escena: 'comer-disney',
    notaFoto: 'Foto prevista: detalle de mesa de desayuno con el parque desenfocado al fondo',
  },
  {
    id: 'area-campillos',
    titulo: 'Área de Campillos: nuestra experiencia real',
    categoria: 'Autocaravana',
    valor: 'Qué encontramos al llegar, qué funciona bien y qué nos habría gustado saber antes de pasar la noche.',
    escena: 'area-campillos',
    notaFoto: 'Foto prevista: área urbana asfaltada con varias autocaravanas aparcadas',
  },
];

export const publicacionesRecientes: PublicacionReciente[] = [
  {
    id: 'pueblos-blancos',
    titulo: 'Ruta por los pueblos blancos: tres días y dos paradas imprevistas',
    categoria: 'Autocaravana',
    fecha: '2026-06-02',
    fechaLegible: '2 jun 2026',
    escena: 'parada-pueblos',
    notaFoto: 'Foto prevista: pueblo blanco en ladera desde la carretera',
  },
  {
    id: 'torunos',
    titulo: 'Una tarde en los Toruños: marisma, bicis y merienda',
    categoria: 'Con niños',
    fecha: '2026-05-21',
    fechaLegible: '21 may 2026',
    escena: 'parada-torunos',
    notaFoto: 'Foto prevista: pasarela de madera sobre la marisma al caer la tarde',
  },
  {
    id: 'vejer',
    titulo: 'Escapada a Vejer: dónde aparcamos y qué nos sorprendió',
    categoria: 'Descubrir Cádiz',
    fecha: '2026-05-09',
    fechaLegible: '9 may 2026',
    escena: 'parada-vejer',
    notaFoto: 'Foto prevista: callejón encalado con luz dorada y buganvilla',
  },
];

/** Navegación principal. Las páginas interiores quedan fuera del prototipo:
 *  los enlaces apuntan a las secciones de la portada que las representan. */
export const navegacionEditorial = [
  { etiqueta: 'Viajar', href: '#rutas' },
  { etiqueta: 'Descubrir Cádiz', href: '#cadiz' },
  { etiqueta: 'Con niños', href: '#rutas' },
  { etiqueta: 'Disney', href: '#rutas' },
  { etiqueta: 'Nosotros', href: '#laura' },
];

export const enlaceColabora = { etiqueta: 'Colabora', href: '#colabora' };

/** TODO: confirmar los identificadores reales de los perfiles antes de publicar. */
export const redes = [
  { etiqueta: 'Instagram', href: 'https://www.instagram.com/decadizalaluna' },
  { etiqueta: 'TikTok', href: 'https://www.tiktok.com/@decadizalaluna' },
];
