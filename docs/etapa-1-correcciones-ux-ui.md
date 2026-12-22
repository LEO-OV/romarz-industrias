# Etapa 1 · Correcciones funcionales y de accesibilidad

19 de diciembre de 2026 · [Auditoría de referencia](auditoria-ux-ui.md)

## Cambios y comparación

Las cuatro correcciones conservan la composición Dark Architectural Premium, el contraste editorial Bodoni Moda/Inter, las superficies Glass y la construcción axonométrica. Las capturas comparan la compilación previa a la etapa con la compilación corregida. En cada par, el antes aparece a la izquierda.

| Hallazgo | Antes | Después |
|---|---|---|
| UX-01 · Trayectoria | En el punto medio del pin se mezclaban las listas de 2022 y 2023. | Solo se muestra la lista del año activo. El nuevo grupo entra en 220 ms mientras el eje y el edificio siguen respondiendo de forma continua y reversible. Se conservaron fechas y nombres. |
| UX-02 · Hero | El enlace desaparecía momentáneamente junto con los metadatos. | La foto permanece 5 s y el fundido dura 2 s. En el punto medio del fundido se actualizan juntos nombre, datos y destino. El enlace conserva su visibilidad y su posición en el orden de foco. El control de pausa y reanudación funciona por teclado y toque. |
| UX-03 · Servicios | Tab desde `/#servicios` saltaba a Clientes. Durante el pin, las cuatro fichas seguían en el árbol accesible. | Tab desde el ancla lleva al primer segmento. Enter y Espacio seleccionan cada ficha y el foco se conserva en el selector. Solo se expone la ficha activa durante el pin. En la variante de lista se exponen las cuatro. Se conservaron la sensibilidad, la histéresis y la transición visual. |
| UX-04 · Proyectos | Los cuatro enlaces de portada se anunciaban solo con el título. | Cada tarjeta tiene un enlace cuyo nombre procede de «Ver proyecto» y del título visible. Los metadatos siguen como descripción accesible. La composición y los estilos de las tarjetas se conservaron. |

## Archivos modificados

| Archivos | Decisión |
|---|---|
| [Timeline.astro](../src/components/sections/Timeline.astro), [timeline-motion.ts](../src/scripts/timeline-motion.ts) | La lista y el estado actual dependen del mismo índice de progreso. |
| [Hero.astro](../src/components/sections/Hero.astro), [hero-playback.ts](../src/scripts/hero-playback.ts) | Se mantienen las capas de imagen y se separa el movimiento de los metadatos. Un enlace persistente recibe el destino sincronizado. La pausa es local a la visita y la reproducción sigue siendo automática por defecto. |
| [Services.astro](../src/components/sections/Services.astro), [services-motion.ts](../src/scripts/services-motion.ts) | La entrada de teclado mueve el foco al selector sin que el desplazamiento automático del navegador cambie la selección. Las fichas inactivas usan `inert` solo durante el pin. |
| [ProjectCard.astro](../src/components/projects/ProjectCard.astro), [ButtonSecondary.astro](../src/components/ui/ButtonSecondary.astro), [ImagePlaceholder.astro](../src/components/ui/ImagePlaceholder.astro) | El texto del indicador visual participa en el nombre nativo del enlace. La descripción se conserva mediante `aria-describedby`. El marcador decorativo deja de aportar un nombre propio dentro del enlace. |
| [ROMARZ_BRIEF.md](../ROMARZ_BRIEF.md), [informe de etapa](etapa-1-correcciones-ux-ui.md) | Se actualizaron las reglas permanentes de interacción y se registró la validación. |

## Validación

- **Compilación y tipos.** `npm run build` generó 24 páginas. Astro Check revisó 41 archivos con 0 errores, advertencias o sugerencias. Se utilizó el ejecutable de la caché local. `git diff --check` pasó.
- **Diseño y reflujo.** Se compararon capturas a 1440 × 900 y 390 × 844. Proyectos y Servicios coincidieron píxel a píxel en los estados de escritorio capturados. En Hero el cambio visible es la incorporación del botón de pausa junto a la acción. En Trayectoria desaparece la segunda lista sin mover el edificio. También se probaron móvil de 320 × 568, escritorio bajo de 1280 × 480 y entrada por menú a 1024 × 768. Zoom nativo de Chrome al 125%, 150% y 200%, con recorrido completo, apertura/cierre de menú y reflujo sin desbordamiento horizontal. Con zoom al 125%, Tab llega al primer segmento de Servicios. Al 150% y 200%, están disponibles las cuatro fichas en lista.
- **Interacciones.** En Trayectoria se muestrearon 15 posiciones de ida y vuelta y la única lista visible coincidió con el año activo en todas. En Hero se comprobó la visibilidad y el destino del enlace en 102 muestras al recorrer los tres proyectos, además de pausa, reanudación y apertura de la ficha con Enter. En Servicios se seleccionaron las cuatro fichas mediante Tab, Enter y Espacio tras entrar por el navbar, el menú del Hero y el enlace directo. Se comprobó la salida por Tab en ambas direcciones, el retroceso con rueda, la lectura de un enlace directo a la ficha de Instalaciones y la lista con JavaScript desactivado o movimiento reducido.
- **Proyectos.** El chequeo focalizado de coincidencia entre etiqueta visible y nombre accesible de axe pasó de cuatro incidencias a cero en las cards de portada.
- **Resultados de navegador.** La comprobación completa terminó sin errores de consola o de página. [Registro de interacciones](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-1/resultados.json)
- **Capturas antes y después.** [Hero en escritorio](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-1/comparacion-hero.png) · [Hero en móvil](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-1/comparacion-hero-movil.png) · [Trayectoria](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-1/comparacion-trayectoria.png) · [Servicios](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-1/comparacion-servicios.png) · [Proyectos](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-1/comparacion-proyectos.png)

## Pendientes

Las pruebas usaron Chromium local, árbol de accesibilidad nativo y toque emulado. Queda pendiente corroborar en Safari/iOS, hardware táctil y con lector de pantalla. Continúa pendiente la validación corporativa de nombres, fechas y recursos provisionales señalados en la auditoría. La estandarización del sistema de diseño queda pendiente de aprobación.
