# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**De Cádiz a la Luna** is a family travel blog targeting families with children, primarily travelling by motorhome, based in Cádiz. The current phase is **prototipo de portada** (homepage prototype), which validates the editorial proposal before implementing the rest of the site.

## Architecture

The stack is decided in the ADRs under [docs/adr/](docs/adr/):

- **Astro 5** (`output: 'static'`) — public frontend, generates a fully self-contained static build on each publish.
- **Directus** (headless CMS, self-hosted) over **PostgreSQL** — content editing and preview. Not yet wired; data lives in `src/data/portada.ts` as placeholder that mirrors the future fetch contract.
- **MinIO** (self-hosted, S3-compatible) — media storage decoupled from the CMS container lifecycle.

At build time Astro fetches content from Directus. The published static site is independent of CMS availability.

## Implementation state

The homepage prototype is **fully implemented** (all 9 sections, GSAP animation system, responsive layout, `prefers-reduced-motion` variant). `npm run build` produces 0 errors. Visual verification script at `scripts/capturar-portada.mjs` (requires Microsoft Edge + `npm run dev`).

### Source map

| Path | Purpose |
|---|---|
| `src/pages/index.astro` | Homepage assembly — imports and orders all section components |
| `src/layouts/Base.astro` | HTML shell, font imports, calls `iniciarAnimaciones()` |
| `src/styles/global.css` | Design tokens (CSS custom properties), reset, utility classes |
| `src/scripts/animaciones.ts` | GSAP/ScrollTrigger: route line, hero entry, reveals, parallax, Cádiz velo |
| `src/data/portada.ts` | TypeScript interfaces + placeholder content (mirrors future Directus fetch) |
| `src/data/escenas.ts` | 18 SVG editorial scenes used as photo placeholders |
| `src/components/Escena.astro` | Renders a named SVG scene with hover tooltip showing photo intent |
| `src/components/Logotipo.astro` | "De Cádiz a la Luna" with SVG gesture; accepts `tono: 'azul' \| 'caliza'` |
| `src/components/Etiqueta.astro` | Section kicker with a mini route gesture (SVG): `variante: 'hito'` (default — dashed plan ending in a caliza/coral milestone) or `'recorrido'` (hero only — travelled coral stroke + viajero + plan ahead); trace inherits `currentColor`, drawn on reveal by `dibujarEtiquetas` |
| `src/components/LineaDeRuta.astro` | SVG overlay for the route line: dashed "plan" path (route ahead; an inverse mask hides it under the travelled part), solid coral "recorrido" revealed on scroll, hito markers and travelling viajero dot; hidden on mobile |
| `src/components/Cabecera.astro` | Fixed header; transparent → compact on scroll; hamburger mobile nav |
| `src/components/Hero.astro` | Full-height hero with GSAP stagger entry sequence |
| `src/components/RutasPrincipales.astro` | Three expanding editorial panels |
| `src/components/EmpiezaPorAqui.astro` | Magazine grid: 1 principal + 3 numbered; photo cross-fade on hover |
| `src/components/SeccionCadiz.astro` | Full-bleed azul section with abstract province map and photo collage |
| `src/components/FranjaLaura.astro` | Editorial strip with arch portrait, blockquote, link to Nosotros |
| `src/components/UltimasParadas.astro` | Three compact recent-post cards |
| `src/components/InvitacionColaborar.astro` | Arena-gold section; no logos, stats, or rates |
| `src/components/ConexionRedes.astro` | Typographic prefooter; Instagram + TikTok only |
| `src/components/PieDePagina.astro` | Dark-blue footer; route line ends as crescent moon |

### Animation system (`src/scripts/animaciones.ts`)

- **`construirLineaRuta`** — Catmull-Rom → cubic Bézier through 10 section anchors (origin snaps to the hero cue's `[data-origen-ruta]` dot); scrub with ScrollTrigger; recalculates on resize (220 ms debounce) and `load`. Hidden below 896 px. Travel-map metaphor: the full route is a faint dashed *plan* whose vertical gradient turns the ink caliza across `FRANJAS_OSCURAS` (`#cadiz`), so the line crosses dark sections instead of hiding; the travelled part draws solid coral via mask; a *viajero* (coral dot + pulsing halo) rides the tip; anchors flagged `hito: true` get markers that pop (`back.out`) when the tip reaches them and retract on reverse scroll. Left-margin hitos use `xf: 0.035` to sit in the margin channel outside the 84rem container. Stacking contract: `.linea-ruta` at `z-index: 1`, above section backgrounds but below `.seccion > .contenedor` and hero content (`z-index: 2`); `.seccion` and `.hero` must NOT create stacking contexts (no z-index).
- **`entradaHero`** — GSAP stagger (`y: 26, autoAlpha: 0`) on `[data-hero-seq]` elements.
- **`revelados`** — fade-up on `[data-revela]` as sections enter viewport at 86%.
- **`parallax`** — gentle `yPercent` scrub on `[data-parallax]` (Empieza principal photo).
- **`veloCadiz`** — caliza overlay fades out as the Cádiz section enters, creating the chromatic transition.
- **`prepararDibujos`** — draws SVG paths with `data-dibuja` (province map contour, footer moon) on viewport entry.
- **`dibujarEtiquetas`** — reveals each kicker's mini route gesture (`[data-etiqueta-gesto]`, rendered by `Etiqueta.astro`) with a left-to-right clip wipe on viewport entry (86%); its brotes (`[data-etiqueta-brote]`: milestone or viajero) pop (`back.out(2.4)`) at the instant the eased wipe front reaches them; the hero gesture waits 0.6 s for the entry sequence.
- **`prefers-reduced-motion`** — all content immediately visible; the route line appears fully drawn with all hitos shown and the viajero hidden; kicker gestures appear complete; no GSAP timelines run.

### Photo placeholders

No real photography yet. Each image position is filled by an SVG scene in `src/data/escenas.ts` that translates the intended photo's artistic direction (golden hour, deep blues, negative space, Laura from behind) into vector form. Hover a scene to see its photo intent note. Replace with real photography served from Directus/MinIO.

## Domain language

CONTEXT.md is the authoritative glossary. Key terms:

| Use | Avoid |
|---|---|
| **Familia viajera** | público general, usuario |
| **Prototipo de portada** | web completa, MVP técnico |
| **Colaborador** | anunciante |
| **Presencia familiar protegida** | fotografías familiares |
| **Voz del proyecto** (Laura, first-person plural) | autora individual |
| **Contenido destacado** | últimas publicaciones, contenido patrocinado |
| **Invitación a colaborar** | media kit, oferta comercial |
| **Conexión con redes** | feed social |

## Design system

Full visual specification in [docs/diseno-prototipo-pagina-principal.md](docs/diseno-prototipo-pagina-principal.md). Summary:

**Concept:** *cuaderno de ruta atlántico contemporáneo* — editorial, warm, Atlantic-inspired without literal nautical clichés.

**Palette:**
| Role | Name | Hex |
|---|---|---|
| Background | Caliza cálida | `#F3EDE1` |
| Text/contrast | Azul atlántico profundo | `#173B4D` |
| Action | Coral de poniente | `#E9785D` |
| Secondary surfaces | Arena dorada | `#D9B978` |
| Accent | Verde salina | `#7FA69A` |

**Typography:** **Fraunces Variable** (editorial serif, `font-variation-settings: 'opsz', 'SOFT', 'WONK'`) for headlines + **Inter Variable** for body/nav. Both self-hosted via `@fontsource-variable`. No script/manuscript as a recurring third voice.

**Layout:** *asimetría controlada* — large-scale headlines, off-centre rhythms, photography that breaks the grid at moments; rigid grid for routes, data, CTAs.

**Signature motion element:** an illustrated *línea de ruta* that draws as the user scrolls, connecting editorial moments. It can become a crescent moon or wave marker. GSAP/ScrollTrigger for sequences; CSS for simple interactions. No custom cursor, no scroll-hijacking. Full `prefers-reduced-motion` variant required.

**No Three.js** in the first prototype unless a concrete visual need justifies the cost.

## Homepage structure (prototype scope)

1. **Hero** — "La próxima aventura empieza aquí" / CTA "Encuentra tu próximo viaje". Landscape photo, no people, golden hour, motorhome integrated in scene.
2. **Rutas principales** — three editorial panels: *Viajar en autocaravana*, *Planes con niños*, *Disney y viajes especiales*.
3. **Empieza por aquí** — magazine-style featured selection (1 main + 3 numbered editorial).
4. **Cádiz** — single full-bleed dark-blue section (only dark moment in the page).
5. **Laura** — brief editorial strip with portrait, quote, link to *Nosotros*.
6. **Últimas paradas** — three compact recent posts.
7. **Invitación a colaborar** — arena-gold background, no logos/stats/rates.
8. **Prefooter** — social connection (Instagram + TikTok only).
9. **Footer** — dark blue, logotipo caliza, route line ends as crescent moon.

## Navigation labels

`Viajar` / `Descubrir Cádiz` / `Con niños` / `Disney` / `Nosotros` / `Colabora`

*Colabora* is visually separated from the editorial group (text link with coral underline, not a solid button).

## Photography rules

- No identifiable children.
- Laura does not appear in the hero; she appears in the dedicated editorial strip after the Cádiz section.
- Natural light, moderate contrast, slightly open shadows, subtle film grain. No Polaroid frames, no heavy vintage treatment.

## Provisional decisions (to resolve before publishing)

- **Social handles** — Instagram and TikTok identifiers are TODO in `src/data/portada.ts`.
- **Photography** — Replace SVG placeholders with real photos once the archive exists.
- **Interior page links** — Navigation links point to homepage sections or `#` markers; real routes pending.
- **Typography** — Fraunces + Inter selected as working fonts; final family choice remains open per the design doc.
- **Content** — Texts in `src/data/portada.ts` are editorial drafts; confirm with Laura before publishing.
