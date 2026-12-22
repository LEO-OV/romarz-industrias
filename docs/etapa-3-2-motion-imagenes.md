# Etapa 3.2 · Revelación, fotografía y Trayectoria

El alcance parte del [sistema de diseño](design-system.md), el [brief](../ROMARZ_BRIEF.md) y las [pruebas de Etapa 3.1](etapa-3-1-premium-motion.md). La portada conserva su jerarquía y los datos de proyectos. El visor abre las fotos existentes y Trayectoria pasa de una escena fijada a una cronología de exploración voluntaria.

## Referencia técnica

Se inspeccionó la revisión exacta `178e105db0e5c5283cfcc592c1ce3f3ef23b038b` mediante `git show` en el checkout local de Casa Pestalozzi. La URL pública del commit no respondió en la herramienta de navegación. [Commit de referencia](https://github.com/AlexCayd/casa-pestalozzi-alx/commit/178e105db0e5c5283cfcc592c1ce3f3ef23b038b)

| Archivos de referencia | Aplicación en Romarz |
|---|---|
| `reveals.js`, `scroll-art.js` | Adapté la agrupación, la ejecución única y la separación entre recorte e imagen interna a IntersectionObserver y CSS. |
| `lightbox.js`, `_lightbox.scss` | Adapté la transición con un nombre compartido, el uso de la imagen ya disponible y la sustitución después de decodificar. Romarz usa un diálogo nativo para foco, Escape y accesibilidad modal. |
| `gallery.js`, `_galeria.scss` | Conservé el acceso fotográfico como acción separada de la ficha y la navegación táctil dentro del visor. La galería de portada mantiene su desplazamiento original. |
| `_reset.scss`, `includes/funciones.php`, `gulpfile.js` | Tomé el criterio de movimiento reducido y de emitir candidatos a tamaño real. Astro genera WebP, `srcset`, dimensiones y recursos de alta resolución. |

Las utilidades nativas cubrieron el alcance. Se conservaron el scroll del navegador y las dependencias actuales.

## Implementación

- **Revelación.** El observador agrupa elementos por composición, ignora objetivos anidados y limita el escalonado a 240 ms. Se probaron entradas de 700 ms, 22 px y opacidad 0 a 1. Los medios usan 860 ms, con recorte parcial y amplitud de 24 px donde corresponde. El HTML se renderiza visible, el foco aplica el estado final y el movimiento reducido prescinde de las entradas.
- **Fotografía.** Nosotros aplica la máscara al plano provisional. Proyectos compone el parallax y la ampliación interna sin cambiar la tarjeta. Servicios conserva su recorte reversible e incorpora un asentamiento interior de escala 1,03 a 1, aplicado sobre sus medios provisionales. Contacto revela la foto una vez disponible mediante máscara y opacidad, sobre el movimiento interno existente. El carrusel del Hero conserva prioridad inicial y preparación gradual.
- **Carga.** `ResponsivePhoto` usa candidatos WebP limitados por el ancho real, tamaños declarados, carga diferida, decodificación asíncrona y dimensiones reservadas. La variante grande se genera para el visor y se solicita al usarlo. Una foto ya usada por el Hero puede reutilizar la caché. El cambio de selección invalida la petición anterior y una descarga fallida conserva la previa.
- **Visor.** Las tres cubiertas disponibles se abren desde un enlace de foto independiente, dentro de una sola galería. El diálogo presenta `currentSrc` de inmediato. Aplica View Transition API al abrir y al volver a la misma miniatura cuando está visible. Los cambios entre fotos y los cierres desde otra posición tienen una salida directa. Click, botones, flechas y Escape cubren zoom, navegación y cierre. En toque se verificaron deslizamiento, pellizco y desplazamiento de la foto ampliada. El foco vuelve al disparador original. Sin la API funciona el diálogo y sin JavaScript el enlace apunta a la imagen.
- **Trayectoria.** El selector abre en 2026 con el edificio completo y admite flechas, Inicio, Fin, tabulación y toque. El año seleccionado expone una lista. La altura se reserva a partir del contenido de todos los paneles para evitar saltos. En el primer año se ve el plano y la cimentación inicial. El edificio tiene un panel editorial secundario y su fase depende exclusivamente del año. Con movimiento reducido la fase cambia de inmediato, y con JavaScript desactivado aparecen los ocho años y sus listas completas.

## Archivos

- **Comportamiento.** [reveal.ts](../src/scripts/reveal.ts), [photo-lightbox.ts](../src/scripts/photo-lightbox.ts) y [timeline-motion.ts](../src/scripts/timeline-motion.ts).
- **Componentes y estilos.** [index.astro](../src/pages/index.astro), [global.css](../src/styles/global.css), [ResponsivePhoto](../src/components/ui/ResponsivePhoto.astro), [PhotoLightbox](../src/components/ui/PhotoLightbox.astro), [FunctionalIcon](../src/components/ui/FunctionalIcon.astro), [ProjectCard](../src/components/projects/ProjectCard.astro), [Proyectos](../src/components/sections/Projects.astro), [Clientes](../src/components/sections/Clients.astro), [Servicios](../src/components/sections/Services.astro), [Contacto](../src/components/sections/Contact.astro), [Trayectoria](../src/components/sections/Timeline.astro) y [TimelineBuilding](../src/components/sections/TimelineBuilding.astro).
- **Documentación.** [Brief](../ROMARZ_BRIEF.md), [sistema de diseño](design-system.md) y este informe.

## Validación visual y funcional

- **Trayectoria y scroll.** Se verificaron 320 × 568, 390 × 844, 768 × 1024, 1024 × 768, 1280 × 480, 1440 × 900 y 2560 × 1440. El selector inicia en 2026, activa un solo panel y mantiene visibles los rangos accesibles por teclado. La sección no contiene un pin. En 1440 × 900 pasó de 2.223 a 652 px de alto y en 2560 × 1440 de 3.557 a 677 px. En 390 × 844, la lista de partida de 2.023 px pasó a una composición interactiva de 662 px. Los tramos de Proyectos y Servicios conservaron sus medidas. En desktop se atravesaron las cuatro tarjetas en ambos sentidos y se seleccionaron los cuatro servicios por teclado. [Flujo anterior](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-2/flujo-antes.json) · [Flujo final](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-2/flujo-despues.json)
- **Visor y carga.** Se comprobó la apertura con la miniatura activa, el reemplazo posterior y el descarte de una decodificación anterior demorada. Con View Transition API desactivada y un error 503 simulado en la variante grande, el visor retuvo la previa. Escape devolvió el foco al disparador. En 390 px se verificaron cambio de foto por deslizamiento y ampliación mediante pellizco. [Registro de pruebas](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-2/validacion.json) · [Apertura con la previa](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-2/visor-previa-1440.png) · [Ampliación en móvil](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-2/visor-gestos-390.png)
- **Revelación y acceso al contenido.** En móvil, el plano de Nosotros entró una vez y quedó asentado al salir y volver. Contacto conservó carga diferida y activó el recorte con la foto disponible. En movimiento reducido se comprobó la selección de año y la foto inicial del Hero. Sin JavaScript se verificaron las ocho listas, la foto inicial y el enlace directo a la imagen grande.
- **Comparaciones y grabaciones.** Los pares de capturas muestran la versión anterior a la izquierda. Se registraron apertura, cambio de foto, zoom, cierre y selección de año. [Portada en escritorio](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-2/comparacion-escritorio.png) · [Portada en móvil](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-2/comparacion-movil.png) · [Trayectoria antes y después](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-2/comparacion-trayectoria.png) · [Grabación de escritorio](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-2/recorrido-escritorio.webm) · [Grabación táctil](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-2/recorrido-movil.webm)
- **Compilación y tipos.** `npm run build` generó 24 páginas. Astro Check revisó 47 archivos sin errores, advertencias ni sugerencias. Pasó `git diff --check`.

## Rendimiento de laboratorio

Comparación local con Lighthouse 13.9.0, compilaciones estáticas y los mismos perfiles de la etapa anterior. La carga de laboratorio se tomó desde la portada en reposo.

| Métrica | Móvil antes → después | Escritorio antes → después |
|---|---:|---:|
| Rendimiento | 98 → 98 | 100 → 100 |
| Accesibilidad automática | 100 → 100 | 100 → 100 |
| LCP | 1,802 → 1,802 s | 0,402 → 0,442 s |
| CLS | 0 → 0 | 0,00810 → 0,00810 |
| TBT | 0 → 0 ms | 0 → 0 ms |
| Peticiones iniciales | 17 → 17 | 17 → 17 |
| Transferencia inicial | 391.973 → 404.054 B | 579.182 → 591.263 B |

La transferencia inicial aumentó 12.081 B en ambos perfiles. El LCP de escritorio subió 41 ms en esta muestra. Se conservaron los puntajes y el CLS siguió en el mismo valor. Los tiempos percibidos al abrir una foto se verificaron por estados de la interfaz y no forman parte de Lighthouse de carga. [Registro de Lighthouse](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-2/lighthouse-resumen.json)

## Límites

Quedan pendientes Safari/iOS en hardware real, lector de pantalla y métricas de campo. La galería por ahora comprende las tres cubiertas disponibles en Proyectos. Catálogo y fichas pueden reutilizar el diálogo cuando se integren sus galerías. Nosotros y Servicios conservan medios provisionales identificados hasta recibir fotografías autorizadas. La decodificación lenta y el error se comprobaron mediante simulación en Chromium.
