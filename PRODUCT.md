# Product

<!-- impeccable:product-schema 1 -->

> Escrito sin ronda de preguntas: Cristian pidió expresamente que se decidiera sin consultarle. Todo lo de aquí sale de sus instrucciones en sesiones anteriores y del contenido ya publicado; lo inferido va marcado como (inferido).

## Platform

web

## Users

- Personas que pueden contratar a un desarrollador junior en Alicante, en Madrid o en remoto: responsables técnicos, reclutadores y empresas que ofrecen prácticas (FCT) o un primer puesto. Llegan desde LinkedIn, GitHub o un enlace en el CV y deciden en poco tiempo.
- Gente de su círculo cercano (familia, amigos) que abre la web desde el móvil por curiosidad. Tiene que entenderse sin saber de programación.
- Posibles clientes pequeños (negocios locales) que vean las webs que ha hecho (inferido: Cristian prepara webs para negocios, pero aún no cobra por ello).

## Product Purpose

Portfolio personal de Cristian Corroto, desarrollador junior (DAM, formación superada; FCT pendiente). Enseña lo que ha construido y cómo trabaja. Éxito: que quien lo visite recuerde la web, entienda qué ha hecho Cristian y le escriba.

## Positioning

Desarrolla con IA y lo dice desde el principio: en cada proyecto cuenta qué hizo la IA y qué hizo él. Ningún portfolio vecino puede copiar esa transparencia sin hacerla de verdad.

## Operating Context

Se ve en móvil y en escritorio. Se publica como sitio estático en Cloudflare Pages (cristiancorroto.com) con GitHub Actions. Repo público en GitHub (cristian-corroto/portfolio).

## Capabilities and Constraints

- Next.js 15 (export estático), React 19, Tailwind 4, Framer Motion. Sin servidor.
- Proyectos reales: SafeRouteAI (app Android + API, publicada como APK), web de SafeRouteAI (publicada), JothanPh Fotografía (web completa de su hermano, en su dominio jothanfotografia.es con clientes reales), Tu Cuidadora Canina (web para una clienta real, en tucuidadoracanina.pages.dev), REDLINE/26 (web animada sobre el Mundial de MotoGP 2026, publicada en redline.cristiancorroto.com, con datos oficiales en tiempo real que trae GitHub Actions y sirve Cloudflare). Hay además una web hecha para un negocio real que no se muestra hasta tener el permiso del cliente; su ficha está fuera de este repo.
- Formación: SMR (2021–2023), DAM (2024–2026). Prácticas en el Hospital de Villalba (2023) y en un despacho de abogados (2025).

## Brand Commitments

- Honestidad ante todo: nada de «experto», «dominio», «avanzado» o «sólido» en React, Next.js, Node, Kotlin o Python; esas tecnologías van siempre «con apoyo de IA». No afirmar el título hasta tener la FCT.
- Sin frases vacías («apasionado», «proactivo»…).
- Sin foto del autor. Sin «busco prácticas» ni nada que caduque.
- No nombrar marcas concretas de IA en el texto.
- A Cristian le encanta la animación y quiere una web única, que no parezca una página convencional.
- Le gusta cómo presenta los trabajos dmrstudio.dev (tarjetas grandes con captura, panel que se despliega al pasar el ratón).

## Evidence on Hand

- Portadas y capturas reales: `public/proyectos/` (SafeRouteAI, su web, JothanPh, REDLINE/26).
- No hay testimonios, clientes de pago ni cifras de uso. No inventarlos.
- Datos de SafeRouteAI: simulados (10.000 registros, 6 zonas). Decirlo siempre.

## Product Principles

1. Cada afirmación se puede comprobar.
2. Lo que hizo la IA y lo que hizo Cristian se distinguen siempre.
3. Que se recuerde: la web es en sí una muestra de lo que sabe hacer.
4. Entendible para alguien que no programa.

## Accessibility & Inclusion

Respetar `prefers-reduced-motion` en todas las animaciones; contraste AA; navegable con teclado.
