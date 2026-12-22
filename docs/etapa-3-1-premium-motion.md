# Etapa 3.1 · Movimiento y microinteracciones

La [Etapa 3](etapa-3-refinamiento-ui.md) se usó como línea de base. La composición, el contenido y los destinos del sitio conservan su papel. El foco de esta intervención es el paso de una fotografía a otra en el Hero y su respuesta al interrumpir el fundido. El resto acompaña con cambios de estado acotados.

## Referencias consultadas

| Referencia | Aplicación en Romarz |
|---|---|
| [Apple · Motion](https://developer.apple.com/design/human-interface-guidelines/motion) | Feedback breve y vinculado a la acción. El contenido permanece disponible y la pausa detiene el fundido en curso. |
| [Apple · Materials](https://developer.apple.com/design/human-interface-guidelines/materials) | La profundidad distingue los controles del contenido. El canto claro y el reflejo de los CTA reutilizan las superficies Glass con contraste y respaldo existentes. |
| [Apple · Layout](https://developer.apple.com/design/human-interface-guidelines/layout) | La interacción conserva alineaciones y jerarquía. El movimiento se acota al medio o al control, mientras el layout y su recorrido mantienen medidas estables. |
| [Apple · Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles) | Priorizar contexto, continuidad y respuesta con más de un medio de entrada. Se conservaron el teclado, el toque y la alternativa estática. |
| [Apple · Designing Fluid Interfaces, WWDC18](https://developer.apple.com/videos/play/wwdc2018/803/) | Una acción puede cambiar de dirección antes de terminar. El Hero conserva el tiempo efectivo de la animación, el menú usa transiciones nativas y las fichas adyacentes de Servicios redirigen el recorte en curso. |

### Casa Pestalozzi

Se consultó el repositorio vecino de forma local. [Reveals](/Users/leo/Developer/casa-pestalozzi-alx/src/js/modules/reveals.js) agrupa entradas, ejecuta cada animación una vez y retira la optimización de capa al terminar. Romarz mantuvo su `IntersectionObserver` compartido. [Scroll art](/Users/leo/Developer/casa-pestalozzi-alx/src/js/modules/scroll-art.js) separa el recorte del marco del desplazamiento de la imagen. Se adaptó ese principio mediante una apertura rectangular y amplitudes pequeñas. [Vidrio](/Users/leo/Developer/casa-pestalozzi-alx/src/scss/abstracts/_vidrio.scss) usa un canto interior y respaldo para navegadores sin filtro. [Botones magnéticos](/Users/leo/Developer/casa-pestalozzi-alx/src/js/modules/magnetic.js) muestran respuesta localizada al puntero. Romarz traslada solo la luz dentro del CTA y conserva la posición del botón. Se reutilizaron estos principios con CSS y TypeScript propios.

## Diagnóstico y ejecución

La portada se recorrió en escritorio y móvil antes de editar. El fundido del Hero podía saltar a una foto completa al pausar a mitad. El menú reutilizaba una sola cadencia en apertura y cierre. Las tarjetas ya respondían al scroll, pero el medio se desplazaba junto al marco. En Servicios, una inversión rápida entre fichas adyacentes anulaba la transición. La entrada de medios de Nosotros compartía un gesto casi idéntico con el texto. Había oportunidad de dar respuesta al Glass sin introducir superficies nuevas. Los placeholders identificados, las proporciones y los límites de las escenas se mantuvieron.

| Sección | Ajuste y decisión |
|---|---|
| Navbar y menú | Canto superior cuya intensidad responde a la superficie y subrayado para la ubicación activa. Tinta y fondo siguen cambiando juntos para conservar la legibilidad. El menú abre en 350 ms y cierra en 220 ms a través del mismo eje. Escape conserva el retorno de foco. |
| Hero | La foto entrante se acomoda desde escala 1,025 en el mismo fundido de 2 s. La permanencia es de 5 s. Pausa, foco en el enlace y salida del viewport detienen el fundido. Al reanudar se conserva su tiempo. Los metadatos y el destino cambian juntos a mitad del recorrido. Reducir movimiento asienta la fotografía identificada. |
| CTA de Hero y catálogo | Reflejo de canto localizado entre el 26% y el 74% de la unidad. El cursor solo afecta el CTA que se está recorriendo, con un frame pendiente por control. En foco, toque y movimiento reducido la luz queda centrada. La luz y el icono se comprimen a 0,982 durante la pulsación. La caja interactiva permanece fija. |
| Nosotros | La entrada del medio abre un recorte rectangular de borde a borde. El recorte residual máximo de partida es 7% lateral y 2% inferior. El texto mantiene su entrada editorial y el placeholder conserva su proporción. |
| Proyectos | La foto se desplaza internamente hasta ±0,8% con un margen visual de escala 1,025. La profundidad controla también la visibilidad gradual de la acción. El seguimiento se aplica al pin; el carrusel táctil conserva scroll nativo, el foco sigue revelando la acción y el límite vertical se mantiene. |
| Filosofía y Metodología | Los planos se asientan con una curva de llegada y amplitudes menores. El compás conserva su recorrido, con énfasis del nodo de 1,22 en vez de 1,45. Los planos de Metodología desaceleran al llegar mientras el trazado y el progreso conservan su relación con el scroll. |
| Servicios | El medio redirige su recorte desde el estado interpolado al invertir entre fichas adyacentes. Los saltos de varias fichas asientan la escena. El texto seleccionado entra en la misma dirección a través de una corrección de 6 px. La visibilidad y semántica cambian juntas y solo la ficha activa se expone. El selector tiene feedback de escala sobre el trazo, con las mismas dimensiones, sensibilidad e histéresis. |
| Trayectoria | Forjados, cristales y reflejos desaceleran según su fase. El eje y el año siguen compartiendo el recorrido original. Solo existe una lista visible y los datos se conservan. |
| Clientes | El reflejo interior acompaña al Glass que ya existía. La pulsación es ligera y el toque mantiene la ocultación a los 2,5 s. La retícula conserva sus medidas. |
| Contacto | La foto pasa de escala 1,025 a 1 durante la entrada y la luz ambiental tiene un asentamiento ancho y suave. El blur de fondo permanece fijo. Se mantienen la ausencia de card, el encuadre, la visibilidad del navbar en el cierre y el fundido hacia el footer. |

## Sistema de movimiento

Las reglas reutilizables viven en el [sistema de diseño](design-system.md#movimiento). Las microinteracciones responden al pulsar en 100 ms y recuperan en 190 ms. Las entradas conservan 520 ms para contenido y 760 ms para medios. El foco adopta de inmediato el estado final de la entrada. En transiciones de estado se usa una curva de llegada o una curva de transición según el recorrido; el recorte de Servicios conserva 440 ms. Las geometrías y la luz de Contacto se calculan a partir del progreso de scroll existente. Los efectos nuevos quedan fuera de la ruta de movimiento reducido salvo el feedback estático de contraste. El HTML y las imágenes esenciales conservan su alternativa estática y el sitio mantiene el scroll nativo.

## Archivos

- **Base y utilidades.** [global.css](../src/styles/global.css), [glass-light.ts](../src/scripts/glass-light.ts), [index.astro](../src/pages/index.astro).
- **Controles.** [Header](../src/components/layout/Header.astro), [NavigationMenu](../src/components/layout/NavigationMenu.astro), [SiteNavigation](../src/components/layout/SiteNavigation.astro), [ButtonSecondary](../src/components/ui/ButtonSecondary.astro), [ProjectCard](../src/components/projects/ProjectCard.astro).
- **Escenas y comportamiento.** [Hero](../src/components/sections/Hero.astro), [hero-playback](../src/scripts/hero-playback.ts), [project-exhibit](../src/scripts/project-exhibit.ts), [Filosofía](../src/components/sections/Philosophy.astro), [Metodología](../src/components/sections/Methodology.astro), [Servicios](../src/components/sections/Services.astro), [services-motion](../src/scripts/services-motion.ts), [Edificio de Trayectoria](../src/components/sections/TimelineBuilding.astro), [Clientes](../src/components/sections/Clients.astro) y [Contacto](../src/components/sections/Contact.astro).

## Validación y evidencia

- **Comparación visual.** Se revisaron 26 pares de capturas de portada, menú, catálogo y ficha. Las posiciones y alturas de las secciones coinciden en 1440 × 900 y 390 × 844. Los cambios aparecen principalmente durante la interacción. [Escritorio](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-1/comparacion-escritorio.png) · [Móvil](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-1/comparacion-movil.png)
- **Secuencias.** Se registraron reposo, hover, pulsación, apertura, Escape, reapertura, fundido interrumpido y reversa de Servicios. Antes, al pausar, desaparecía la animación en curso. Después se mantuvo el mismo fotograma en 733,38 ms durante la pausa y se registró avance a 985,35 ms después de reanudar. En Servicios, una inversión adyacente conservó un recorte intermedio y un salto de varias fichas quedó asentado. Son muestras temporales y grabaciones de interacción, con alcance distinto de una medición de FPS. [Secuencia anterior](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-1/motion-antes-normal/filmstrip.png) · [Secuencia final](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-1/motion-despues-normal/filmstrip.png) · [Secuencia reducida](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-1/motion-despues-reducido/filmstrip.png)
- **Grabaciones.** La secuencia móvil muestra apertura y cierre táctiles, pausa y revelación temporal del nombre de cliente. [Antes, escritorio](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-1/interacciones-antes-normal.webm) · [Después, escritorio](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-1/interacciones-despues-normal.webm) · [Movimiento reducido](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-1/interacciones-despues-reducido.webm) · [Toque emulado](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-1/interacciones-movil.webm)
- **Pulsación.** La revisión independiente detectó que aplicar la escala al enlace reducía su área. Se movió la compresión a la capa visual. El CTA del Hero midió 128,61 × 44 px antes y durante la pulsación, y la prueba a 0,25 px del borde abrió su destino tanto en modo normal como reducido. El revisor verificó la corrección en la segunda ronda. [Registro de pulsación](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-1/verificacion-pulsacion.json)
- **Regresión.** Se recorrieron 12 configuraciones en Chromium, con toque emulado, pantallas bajas, tablet y monitor de 2560 px. El zoom nativo al 125%, 150% y 200% conservó reflujo, foco del menú y alternativas de Servicios. Se comprobó la navegación a los tres destinos del Hero, las cuatro fichas de Servicios por teclado, las cuatro tarjetas con sus nombres accesibles, la cronología exclusiva y el contenido con JavaScript desactivado. [Matriz responsive](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-1/responsive.json) · [Pruebas funcionales](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-1/regresion-etapa-1.json)
- **Scroll.** Las alturas de documento y los tramos de Proyectos, Servicios y Trayectoria coincidieron antes y después en seis configuraciones. En 2560 × 1440, Proyectos conserva el límite de 2.100 px de la Etapa 3. [Medidas de scroll](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-1/distancias-scroll.json)
- **Contraste y checks.** Sobre Trayectoria, el mínimo muestreado del navbar fue 9,67:1 con filtro y 10,49:1 al forzar el respaldo sólido. El foco de teclado dibujó su contorno de 2 px. Pasaron la compilación de 24 páginas, Astro Check con 44 archivos y `git diff --check`. [Muestras de contraste](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-1/contraste.json)

## Rendimiento de laboratorio

Lighthouse 13.9.0 con las compilaciones estáticas de antes y después servidas en loopback, usando sus perfiles móvil y desktop. La muestra de carga no mide el coste de GPU de cada interacción.

| Métrica | Móvil antes → después | Escritorio antes → después |
|---|---:|---:|
| Rendimiento | 98 → 98 | 100 → 100 |
| Accesibilidad automática | 100 → 100 | 100 → 100 |
| LCP | 1,803 → 1,802 s | 0,402 → 0,403 s |
| CLS | 0 → 0 | 0,00361 → 0,00361 |
| TBT | 0 → 0 ms | 0 → 0 ms |
| Transferencia inicial | 387.047 → 391.973 B | 574.256 → 579.182 B |

La transferencia subió 4.926 B por perfil. Se conservaron la prioridad de la primera imagen y la preparación diferida de las siguientes. El reflejo interactivo se limita a dos superficies pequeñas y el radio de blur permanece fijo. [Mediciones de Lighthouse](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-3-1/lighthouse-resumen.json)

## Límites

Las grabaciones y mediciones corresponden a Chromium local. Quedan pendientes Safari/iOS y la validación en dispositivos físicos, con trackpad y lector de pantalla. También quedan pendientes INP de campo, coste de composición en hardware representativo y revisión visual con las fotografías autorizadas que figuran como provisionales.
