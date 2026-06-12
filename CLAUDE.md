# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**De Cádiz a la Luna** is a family travel blog targeting families with children, primarily travelling by motorhome, based in Cádiz. The current phase is **prototipo de portada** (homepage prototype), which validates the editorial proposal before implementing the rest of the site.

## Architecture

The stack is decided in the ADRs under [docs/adr/](docs/adr/):

- **Astro** — public frontend, generates a fully self-contained static build on each publish.
- **Directus** (headless CMS, self-hosted) over **PostgreSQL** — content editing and preview.
- **MinIO** (self-hosted, S3-compatible) — media storage decoupled from the CMS container lifecycle.

At build time Astro fetches content from Directus. The published static site is independent of CMS availability.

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

**Typography:** expressive editorial serif for headlines + clean sans-serif for body/nav. No script/manuscript as a recurring third voice.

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
