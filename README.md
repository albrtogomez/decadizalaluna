# De Cádiz a la Luna

Blog de viajes en familia desde Cádiz. La fase actual es el **prototipo de portada**: una página principal completa que valida la propuesta editorial antes de construir el resto del sitio.

- Alcance editorial: [docs/alcance-prototipo-pagina-principal.md](docs/alcance-prototipo-pagina-principal.md)
- Decisiones de diseño: [docs/diseno-prototipo-pagina-principal.md](docs/diseno-prototipo-pagina-principal.md)
- Decisiones de arquitectura: [docs/adr/](docs/adr/)
- Glosario del dominio: [CONTEXT.md](CONTEXT.md)

## Cómo ejecutarlo

```bash
npm install
npm run dev        # servidor de desarrollo en http://localhost:4321
npm run build      # build estática autocontenida en dist/ (ADR 0003)
npm run preview    # sirve la build
```

Verificación visual (requiere Microsoft Edge):

```bash
npm run dev
node scripts/capturar-portada.mjs   # capturas de cada sección en capturas/
```

## Qué incluye el prototipo

La portada completa con sus nueve momentos: hero, rutas principales, *Empieza por aquí*, Cádiz como territorio propio, franja de Laura, *Últimas paradas*, invitación a colaborar, conexión con redes y pie de página. El sistema de movimiento (línea de ruta dibujada con el scroll, entrada del hero, revelados) usa GSAP/ScrollTrigger con variante completa para `prefers-reduced-motion`.

## Decisiones provisionales del prototipo

- **Fotografía**: aún no existe archivo fotográfico; cada imagen es una *escena* SVG ([src/data/escenas.ts](src/data/escenas.ts)) que traduce la intención de la foto prevista (al pasar el cursor se muestra la nota de intención). Se sustituirán por fotografía real servida desde Directus/MinIO.
- **Contenido**: los datos de portada viven en [src/data/portada.ts](src/data/portada.ts) y anticipan el contrato del futuro fetch a Directus en tiempo de build (ADR 0001).
- **Enlaces**: las páginas interiores quedan fuera del alcance; los enlaces de navegación apuntan a las secciones de la portada que las representan y los demás accesos son marcadores (`#`).
- **Redes**: los identificadores de Instagram y TikTok están por confirmar antes de publicar.
- **Tipografías**: Fraunces (serif editorial variable) e Inter (sans), autoalojadas; la selección definitiva de familias sigue abierta según el documento de diseño.
