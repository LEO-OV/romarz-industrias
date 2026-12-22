# Etapa 3.3 — Refinamiento visual y GSAP

## Trayectoria

| Alternativa evaluada | Resultado |
| --- | --- |
| Representación arquitectónica | El SVG era ligero y reversible, pero exigía una segunda composición de gran tamaño. Su relación con el año era conceptual. En móvil, la ilustración competía con las obras. |
| Cronología fotográfica | Las fotos verificadas aportan evidencia directa, pero la cobertura de dos años sobre ocho haría desigual una galería centrada en imágenes. También duplicaría la función de Proyectos y aumentaría el coste de carga. |
| Cronología editorial | Los nombres de las obras sostienen todos los años con la misma jerarquía. La fotografía puede acompañar los registros disponibles. El selector conserva altura natural, desplazamiento táctil y navegación por teclado. |

Se adoptó la tercera alternativa. EY Antara (2020) y Ampliación CF Actinver Montes Urales (2026) coinciden por nombre y año con sus fichas. L’Oréal figura en 2020 en la cronología y Torre Mitika en 2021 en la ficha, por lo que esa fotografía queda pendiente de validación para este uso. Los registros corporativos se conservaron íntegros.

La selección comienza en 2026. Pestañas, botones de año anterior y siguiente, flechas de teclado, Inicio y Fin comparten el mismo estado. Los paneles ocupan una única área de cuadrícula para reservar espacio. Solo el activo es visible e interactivo. Los seis años sin foto aprovechan el ancho con su contenido tipográfico. Sin JavaScript se leen los ocho registros.

## Movimiento y refinamiento visual

- GSAP y ScrollTrigger se registran en `motion.ts`. El runtime se solicita al aproximarse al contenido. ScrollTrigger agrupa entradas por composición y las ejecuta una vez. Los cuerpos de texto conservan opacidad parcial durante la entrada. Se eliminaron el observador que activaba las animaciones anteriores, sus keyframes, variables y demoras duplicadas.
- La configuración comparte 240 ms para controles, 740 ms para texto, 1050 ms para medios, 80 ms de escalonado, 20 px de desplazamiento, escala 1,08 y curva `power3.out`. Los contextos se revierten al cambiar la preferencia de movimiento o al abandonar la página. En Trayectoria se revierten también al cambiar de año para evitar animaciones acumuladas. El recorte y la escala de las fotos de Trayectoria se aplican a elementos distintos.
- Hero conserva el fundido, la permanencia, la pausa y el enlace sincronizado. Proyectos y Servicios conservan sus recorridos, umbrales, sensibilidad, controles y alternativas. Sus propiedades de profundidad y transición siguen bajo el control existente. Se neutralizaron sus fondos y superficies secundarias.
- Sobre nosotros, Filosofía y Metodología conservan las composiciones aprobadas. Entradas agrupadas acompañan el texto y el marco de Nosotros. Los planos, iconos, líneas de progreso y geometrías reversibles conservan su lógica de desplazamiento. Las superficies Glass de Filosofía y los planos neutros de Metodología dejan el azul para guías y progreso.
- Clientes conserva hover y toque. El logotipo entra dentro de un lote discreto. El fondo y el Glass se mantienen neutros. Contacto incorpora apertura de la fotografía y del texto, preserva el parallax con su propietario anterior y conecta con el footer oscuro.
- Se retiraron el edificio conceptual y la variante mixta del navbar asociada a ese fondo. El azul permanece en indicadores, foco, iconografía puntual y acciones de marca. La tipografía editorial, las familias existentes y la composición de las demás secciones se conservaron.

## Visor fotográfico

El visor amplía el lienzo negro y sitúa nombre, cliente, ubicación, superficie y enlace a la ficha en una franja inferior. La información sale de los datos de la tarjeta y se actualiza en la misma operación que la foto. Se conservan el botón de cierre con foco inicial, el retorno al activador, la View Transition compartida, la previa desde `currentSrc`, la promoción tras decodificar y la protección frente a resultados tardíos. Los controles de navegación y zoom permanecen disponibles con teclado y tacto.

## Validación

| Prueba | Resultado |
| --- | --- |
| 320×568, 390×844, 768×1024, 1024×768, 1280×480, 1440×900, 1920×1080 y 2560×1440 | Un panel activo, selección directa y por flechas, ancho del documento ajustado al viewport y cero errores de página. |
| Altura de Trayectoria antes → después | 684 → 405 px a 320 px, 662 → 405 px a 390 px, 652 → 617 px a 1440 px, 677 → 642 px a 2560 px. A 1024 px, 489 → 496 px. |
| Zoom nativo 125 %, 150 % y 200 % | Verificado en Chrome for Testing con cambio real de zoom por extensión. |
| Teclado, reducción de movimiento y sin JavaScript | Pestañas y paneles sincronizados, cuatro servicios seleccionables desde el ancla, un panel estático con movimiento reducido y ocho listas sin JavaScript. |
| Scroll reversible | Proyectos recorre los cuatro estados y vuelve al inicial. Trayectoria conserva flujo vertical libre y sus cambios se disparan por selección. |
| Visor | Apertura repetida, Escape, retorno de foco, zoom, navegación, deslizamiento y pellizco. La foto previa se conserva ante un 503 y una descarga atrasada nunca sustituye la foto activa. Se probó también sin View Transition API. |
| Producción | `npm run build` generó 24 páginas. Astro Check informó 0 errores, 0 advertencias y 0 sugerencias. |

Capturas de [escritorio](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-3/comparacion-escritorio.png), [móvil](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-3/comparacion-movil.png) y [Trayectoria](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-3/comparacion-trayectoria.png). Grabaciones del visor y la cronología en [escritorio antes](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-3/antes/recorrido-escritorio.webm), [escritorio después](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-3/recorrido-escritorio.webm), [móvil antes](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-3/antes/recorrido-movil.webm) y [móvil después](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-3/recorrido-movil.webm).

### Rendimiento

Lighthouse 13.9.0, misma compilación estática y servidor local sin compresión. Una corrida por combinación. Las variaciones pequeñas del LCP corresponden a mediciones de laboratorio.

| Métrica | Móvil antes → después | Escritorio antes → después |
| --- | ---: | ---: |
| Rendimiento | 98 → 98 | 100 → 100 |
| Accesibilidad | 100 → 100 | 100 → 100 |
| LCP | 1,80 → 1,80 s | 0,44 → 0,40 s |
| CLS | 0 → 0 | 0,0073 → 0,0035 |
| TBT | 0 → 0 ms | 0 → 0 ms |
| JavaScript transferido | 10,4 → 132,8 kB | 10,4 → 132,8 kB |
| Transferencia total | 404 → 507 kB | 591 → 695 kB |

El chunk diferido de GSAP y ScrollTrigger pesa 113,5 kB crudos y 44,1 kB con gzip. Lighthouse lo registra durante la simulación de carga porque la primera composición entra en el margen de precarga. Las cifras de transferencia corresponden al servidor local. Se conserva la carga prioritaria del Hero, la carga diferida y las variantes responsivas de las demás fotos.

## Archivos modificados

- Dependencias y entrada de portada en `package.json`, `package-lock.json` y `src/pages/index.astro`.
- Movimiento en `src/scripts/motion.ts`, `reveal.ts`, `timeline-motion.ts` y `photo-lightbox.ts`.
- Secciones `About.astro`, `Clients.astro`, `Contact.astro`, `Methodology.astro`, `Philosophy.astro`, `Projects.astro`, `Services.astro` y `Timeline.astro`. Se retiró `TimelineBuilding.astro`.
- Interfaces en `src/components/layout/{Header,NavigationMenu,SiteNavigation}.astro`, `src/components/ui/{ButtonPrimary,PhotoLightbox}.astro`, `src/components/projects/ProjectCard.astro` y `src/styles/global.css`.
- Decisiones permanentes en `ROMARZ_BRIEF.md` y `docs/design-system.md`.

## Regresiones y pendientes

Las comprobaciones funcionales completadas no detectaron regresiones. La prueba adicional confirmó la pausa y reanudación del Hero, la carga de GSAP, la cancelación de animaciones al activar movimiento reducido en vivo y la sincronización tras seis cambios rápidos de año. La comparación muestra las superficies neutralizadas y los dos cambios de composición solicitados. La validación se realizó en Chromium con tamaños y tacto emulados. Quedan pendientes la revisión en dispositivos físicos, Safari y Firefox, lectores de pantalla físicos y una revisión visual del cliente. La confirmación documental de L’Oréal y la ampliación del archivo fotográfico histórico quedan pendientes.
