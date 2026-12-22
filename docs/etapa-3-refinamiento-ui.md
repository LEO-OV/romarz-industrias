# Etapa 3 · Refinamiento UI y movimiento

Referencia de esta intervención · [Brief](../ROMARZ_BRIEF.md), [auditoría UX/UI](auditoria-ux-ui.md), [Etapa 1](etapa-1-correcciones-ux-ui.md), [sistema de diseño](design-system.md) y [Etapa 2](etapa-2-design-system.md).

## Diagnóstico inicial

Recorrí la compilación aprobada en 1440 × 900 y 390 × 844 antes de editar. La fotografía y los cambios de superficie ya construían una identidad clara. Los pendientes de fotografía en Nosotros, Servicios y una tarjeta todavía daban a esos puntos aspecto provisional. El formato cuadrado de Nosotros y las celdas de Clientes alargaban el recorrido móvil. Sobre escritorio amplio, Proyectos vinculaba cada píxel de desplazamiento horizontal a uno vertical, incluso al crecer los monitores. Servicios podía solapar transiciones de 800 ms al cambiar rápido. La escena de Contacto tenía un blur de fondo variable y el navbar seguía visible sobre ella hasta llegar al footer.

## Refinamientos por sección

| Sección | Intervención y criterio |
|---|---|
| Hero | Ajusté el punto focal en móvil y moderé el reflejo superior y la sombra inferior. Se conservan la foto inicial visible, el enlace sincronizado, el control de pausa y los tiempos de 5 s y 2 s. Los siguientes fondos viven en plantillas inertes y se preparan de uno en uno durante la permanencia. El cambio espera la decodificación; una imagen fallida se omite y se conserva un fondo válido. |
| Nosotros | Reequilibré el ancho editorial de ambas columnas, acoté el ancho de lectura y cambié el cuadrado provisional por un plano 5:4. Texto y medio tienen entradas diferenciadas. El placeholder identificado conserva el espacio para la futura fotografía autorizada. |
| Proyectos | Reduje la diferencia de escala y oscuridad entre tarjetas, aceleré el indicador de acción y lo mantuve visible en hover y foco. El recorrido vertical se desacopló del ancho horizontal, con acceso a las cuatro tarjetas y al catálogo. |
| Filosofía | Moderé la iluminación azul de fondo y las texturas más densas. El Bento, las geometrías de Misión y Visión y las animaciones reversibles conservaron sus funciones. |
| Metodología | La retícula ambiental cede a los planos. Los grupos de texto entran por etapa con un intervalo de 60 ms. La línea y la construcción de planos siguen respondiendo al scroll. |
| Servicios | Acoté el paso a 220–300 px, amplié la histéresis a 30 px y reduje las transiciones a 440 ms. El texto de la ficha saliente cede inmediatamente, y los saltos de varias fichas o cambios separados por menos de 360 ms asientan la escena sin arrastrar transiciones. El selector, los enlaces directos y la lista accesible siguen operativos. |
| Trayectoria | Ajusté la separación entre planos, fachada y sombra del edificio mediante valores existentes de su paleta. La cronología conserva una única lista de proyectos visible y el recorrido reversible mantiene su distancia. |
| Clientes | Reduje la altura de la retícula y acoté el tamaño óptico de las marcas. Las filas aparecen conforme entran al viewport. Enter y Espacio alternan el nombre y el modo táctil mantiene el cierre automático a los 2,5 s. |
| Contacto y footer | Ajusté el encuadre móvil y el peso de los canales. El hero de cierre conserva la foto, el Glass ambiental, el fundido a negro y el parallax reversible. El blur de fondo es fijo. La barra se oculta en Contacto y el footer y reaparece al volver. Los enlaces de cierre tienen 24 px de alto. |

Los cambios de superficie siguen guiando el recorrido. El medio 5:4 libera espacio entre Hero, Nosotros y Proyectos. El inicio de Filosofía suaviza el paso desde Carbon y conduce a la escena abierta de Metodología. El corte hacia Servicios y el paso a la división clara/marina de Trayectoria distinguen capítulos. La retícula más compacta reduce la pausa antes de Contacto y el negro final mantiene el remate cinematográfico.

## Movimiento

Un observador compartido activa entradas convencionales una vez por bloque. El contenido renderizado es visible y las entradas usan opacidad de 0,82 a 1 y traslado corto. La regla de foco aplica el estado final de inmediato. El sistema usa 520 ms y 10 px para contenido, 760 ms y 16 px para medios, y 60 ms para escalonar grupos relacionados. Las ilustraciones con scroll mantienen su reloj reversible. JavaScript desactivado y movimiento reducido conservan todo el contenido. [Reglas reutilizables](design-system.md#revelación-progresiva)

## Distancias de scroll

Mediciones en CSS px tomadas en Chromium. Proyectos limita el tramo vertical al menor valor entre el ancho sobrante, 1,8 veces el alto de la ventana y 2.100 px. El avance horizontal sigue alcanzando ambos extremos. El total equivale a la altura del documento menos el viewport.

| Viewport | Proyectos antes → después | Servicios antes → después | Trayectoria | Portada antes → después |
|---|---:|---:|---:|---:|
| 1024 × 768 | 1.692 → 1.382 | 909 → 869 | 1.129 | 9.568 → 9.026 |
| 1280 × 720 | 2.118 → 1.296 | 869 → 869 | 1.058 | 10.069 → 9.132 |
| 1440 × 900 | 2.377 → 1.620 | 1.067 → 960 | 1.323 | 11.693 → 10.703 |
| 1920 × 1080 | 2.766 → 1.944 | 1.280 → 1.153 | 1.588 | 13.384 → 12.310 |
| 2560 × 1440 | 3.673 → 2.100 | 1.422 → 1.185 | 2.117 | 16.352 → 14.416 |

A 390 × 844, el recorrido total pasó de 9.953 a 9.661 px. Nosotros pasó de 848 a 754 px y Clientes de 1.201 a 997 px de alto. El arrastre horizontal movió 195 px dentro de la galería sin desplazar la página. El gesto vertical siguiente avanzó 225 px por la portada. En escritorio se verificó la secuencia de cuatro tarjetas de ida y vuelta y el foco de la última, además de la estabilidad del servicio tras un ajuste de 10 px y del salto a la última ficha con scroll rápido. [Mediciones de partida](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3/scroll-antes.json) · [Mediciones finales](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3/scroll-despues.json)

## Archivos

- **Portada y secciones.** [index.astro](../src/pages/index.astro), [Hero](../src/components/sections/Hero.astro), [Nosotros](../src/components/sections/About.astro), [Filosofía](../src/components/sections/Philosophy.astro), [Metodología](../src/components/sections/Methodology.astro), [Servicios](../src/components/sections/Services.astro), [edificio de Trayectoria](../src/components/sections/TimelineBuilding.astro), [Clientes](../src/components/sections/Clients.astro) y [Contacto](../src/components/sections/Contact.astro).
- **Controles y estilos.** [ProjectCard](../src/components/projects/ProjectCard.astro), [Header](../src/components/layout/Header.astro), [SiteNavigation](../src/components/layout/SiteNavigation.astro), [Footer](../src/components/layout/Footer.astro) y [global.css](../src/styles/global.css).
- **Comportamiento.** [reveal.ts](../src/scripts/reveal.ts), [hero-playback.ts](../src/scripts/hero-playback.ts), [project-exhibit.ts](../src/scripts/project-exhibit.ts) y [services-motion.ts](../src/scripts/services-motion.ts).
- **Documentación.** [Brief](../ROMARZ_BRIEF.md), [sistema de diseño](design-system.md) e [informe de etapa](etapa-3-refinamiento-ui.md).

## Comparación y validación

- **Capturas.** El antes está a la izquierda. Se revisaron 26 pares de estados de portada, menú, catálogo y ficha, en escritorio y móvil. Los cambios más visibles son el formato de Nosotros, la densidad de Clientes, el encuadre móvil y la ausencia de navbar sobre el cierre. [Comparación de escritorio](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3/comparacion-escritorio.png) · [Comparación móvil](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3/comparacion-movil.png)
- **Responsive.** Se recorrió la portada en 12 configuraciones, incluidos 320, 390 y 430 px, tablet en ambas orientaciones, escritorio bajo, 1440, 1920 y 2560 px. Se comprobó el ancho del documento durante el recorrido y la ficha larga en 320 y 1440 px. El zoom nativo a 125%, 150% y 200% conservó el reflujo y el retorno de foco del menú. Servicios mantuvo el selector al 125% y pasó a lista completa al 150% y 200%. [Registro responsive](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3/responsive.json) · [Captura al 200%](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3/zoom-200.png)
- **Contraste de cierre.** En 320, 390 y 1440 px, la muestra mínima de texto de Contacto fue 9,65:1 sobre la foto y sus capas. El mínimo de los canales fue 11,66:1. Se comparó la tinta con una muestra del fondo en las cajas de texto. En 320 px el nombre de «Laboratorio de Referencia Aplicada» cabe en dos líneas con separación respecto a su logo. La barra se oculta en el cierre y reaparece al invertir el recorrido. [Muestras de contraste](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3/contraste-contacto.json) · [Nombre largo en Clientes](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3/cliente-largo-320.png)
- **Regresión funcional.** Se verificaron pausa, toque y destino sincronizado del Hero en 102 muestras; las cuatro fichas de Servicios desde navbar, menú y ancla directa; una sola lista activa de Trayectoria en 15 posiciones; y los nombres y descripciones de las tarjetas. Se probaron teclado, foco, gesto táctil sintetizado, reversibilidad, movimiento reducido y JavaScript desactivado. La entrada de Nosotros se ejecutó una vez al volver a cruzar su posición. [Registro de interacciones](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3/regresion-etapa-1.json)
- **Compilación y tipos.** `npm run build` generó 24 páginas. Astro Check revisó 43 archivos con 0 errores, advertencias o sugerencias. Pasó `git diff --check`.

## Rendimiento de laboratorio

Lighthouse 13.9.0 sobre compilaciones estáticas servidas en loopback mediante Python, con los mismos perfiles móvil y desktop de la auditoría. Se repitió la muestra de partida con la compilación de Etapa 2 y se comparó con la compilación final de esta etapa. Las cifras son de laboratorio. INP de usuarios reales queda pendiente.

| Métrica | Móvil antes → después | Escritorio antes → después |
|---|---:|---:|
| Rendimiento | 98 → 98 | 100 → 100 |
| Accesibilidad automática | 100 → 100 | 100 → 100 |
| FCP y LCP | 1,802 → 1,802 s | 0,402 → 0,402 s |
| CLS | 0,00115 → 0,00115 | 0,00361 → 0,00361 |
| TBT | 0 → 0 ms | 0 → 0 ms |
| Transferencia inicial | 430.506 → 387.047 B | 707.360 → 574.256 B |
| Imágenes en la muestra inicial | 6 → 5 | 6 → 5 |

Se transfirió un 10,1% menos en móvil y un 18,8% menos en escritorio. La mejora procede principalmente de diferir el tercer fondo del Hero. La primera fotografía conserva prioridad alta y las dimensiones reservadas de las imágenes fuera del viewport siguen presentes. El radio fijo de Contacto evita recalcular el blur en cada punto del recorrido. [Registro comparativo de Lighthouse](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3/lighthouse-resumen.json)

## Pendientes

La validación usó Chromium local. Quedan pendientes Safari/iOS, trackpad y táctil físicos, y lector de pantalla. El placeholder del equipo, las fotografías de servicios y la portada faltante conservan el estado provisional. Al recibir medios autorizados se podrán revisar encuadres y repetir la validación de contraste y rendimiento con el contenido definitivo.
