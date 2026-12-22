# Etapa 2 · Estandarización visual

Referencias de trabajo · [Auditoría UX/UI](auditoria-ux-ui.md), [Etapa 1](etapa-1-correcciones-ux-ui.md) y [brief de Romarz](../ROMARZ_BRIEF.md). El contrato permanente se registra en [Sistema de diseño](design-system.md).

## Inventario inicial

La portada ya tenía colores base, alias semánticos parciales y tres radios. La dispersión estaba en los consumidores. El navbar y el enlace al catálogo repetían 62% de opacidad y 18 px de blur, varias superficies claras compartían una clase con ajustes locales, y las flechas mezclaban glifos de texto y trazados SVG. Los títulos duplicaban escalas y las microinteracciones repetían duraciones de 160–350 ms. En Trayectoria, el navbar cruzaba una superficie partida y los colores de fondo y texto se interpolaban juntos durante el cambio de tema.

Se trataron como decisiones de composición la escala ligera del menú abierto, los años y listados de Trayectoria, el título Inter de Contacto, el nombre destacado de Servicios, los encuadres de obra y la direccionalidad de los diagramas. El inventario visual de partida incluyó los nueve bloques principales, el footer, el menú, el catálogo y la ficha de «Ampliación CF Actinver Montes Urales» en 1440 × 900 y 390 × 844.

## Bloques implementados

| Bloque | Consolidación | Revisión antes de avanzar |
|---|---|---|
| 1. Colores | Alias de texto sobre fondos oscuros y fotos, color de foco, roles de borde, estados de marca y capas de medios. La paleta primitiva se conservó. | Hero, Proyectos y Contacto en escritorio y móvil, con diferencia redondeada de 0,00% de píxeles por encima de 4 niveles RGB. |
| 2. Tipografía y geometría | Roles reutilizables para títulos, lectura, navegación y datos. Escala de 4–64 px, anchos editoriales independientes y altura de escena común. Las métricas particulares de sección mantienen sus valores y pasan por el rol compartido donde corresponde. | Hero, Nosotros, Servicios y Trayectoria en ambos tamaños, con diferencia redondeada de 0,00% por encima del mismo umbral. |
| 3. Botones e iconos | Se reutilizaron `ButtonPrimary`, `ButtonSecondary` y el menú nativo. Un componente SVG local reemplazó trazados duplicados y flechas tipográficas. Se centralizaron transiciones y estados de los controles. | Menú, Hero, Contacto y Proyectos en ambos tamaños. Los cambios se concentraron en trazos y flechas. |
| 4. Glass y navbar | Se definieron seis variantes Light/Dark, con respaldo sólido por defecto. Navbar y catálogo comparten Dark Glass de navegación. Ante Trayectoria, la barra clara aumenta a 94% y aplica fondo y tinta en la misma actualización. | Menú, Servicios y Trayectoria. En escritorio, el cambio visible de Trayectoria se limita a la barra sobre el fondo mixto. |
| 5. Migración | Se aplicaron los nuevos roles en Filosofía, Clientes, Hero, Servicios y tarjetas. Los datos del Hero sobre foto pasan de gris terciario a gris secundario de mayor contraste. Contacto mantiene su escena atmosférica y adopta foco semántico e iconos. | Comparaciones de las secciones migradas en ambos tamaños. En Clientes, el cambio de la captura de entrada corresponde principalmente a la barra que aún coincide con Trayectoria. |
| 6. Limpieza | Se retiraron `glass-subtle`, `glass-navigation` y `glass-light` una vez migrados los consumidores. Se eliminaron configuraciones duplicadas de blur, opacidad y tamaño de icono. El brief enlaza el sistema permanente. | Comparación final de 26 pares de capturas. Los offsets y alturas medidos de todas las secciones de la portada coincidieron antes y después en ambos tamaños. Catálogo y ficha larga se revisaron por separado. |

La identidad Dark Architectural Premium se mantiene. Las diferencias visuales previstas son la base reforzada del navbar, los metadatos ligeramente más claros del Hero y la normalización del trazo. El enlace de retorno de la ficha muestra una flecha SVG y una variación menor de alineación vertical. La composición, selección de proyectos, rutas, paleta y familias tipográficas conservan su función. Los parámetros de scroll y los tiempos del Hero permanecen como los aprobó la Etapa 1.

## Archivos modificados

| Área | Archivos |
|---|---|
| Tokens | [global.css](../src/styles/global.css) |
| Navegación y cierre | [Header.astro](../src/components/layout/Header.astro), [NavigationMenu.astro](../src/components/layout/NavigationMenu.astro), [SiteNavigation.astro](../src/components/layout/SiteNavigation.astro), [Footer.astro](../src/components/layout/Footer.astro) |
| Controles y medios | [ButtonPrimary.astro](../src/components/ui/ButtonPrimary.astro), [ButtonSecondary.astro](../src/components/ui/ButtonSecondary.astro), [FunctionalIcon.astro](../src/components/ui/FunctionalIcon.astro), [ImagePlaceholder.astro](../src/components/ui/ImagePlaceholder.astro), [ProjectCard.astro](../src/components/projects/ProjectCard.astro) |
| Portada | [Hero.astro](../src/components/sections/Hero.astro), [About.astro](../src/components/sections/About.astro), [Projects.astro](../src/components/sections/Projects.astro), [Philosophy.astro](../src/components/sections/Philosophy.astro), [Methodology.astro](../src/components/sections/Methodology.astro), [Services.astro](../src/components/sections/Services.astro), [Timeline.astro](../src/components/sections/Timeline.astro), [Clients.astro](../src/components/sections/Clients.astro), [Contact.astro](../src/components/sections/Contact.astro) |
| Documentación | [ROMARZ_BRIEF.md](../ROMARZ_BRIEF.md), [design-system.md](design-system.md), [este informe](etapa-2-design-system.md) |

## Resultados y evidencia

- **Compilación y tipos.** Astro generó 24 páginas. Astro Check revisó 42 archivos con 0 errores, advertencias y sugerencias. Pasó `git diff --check`. Se usaron herramientas temporales y el ejecutable de Astro Check de la caché local.
- **Responsive.** Chromium recorrió 12 configuraciones entre 320 × 568 y 2560 × 1440, incluidas tablet táctil y con puntero fino, 844 × 390 y 1280 × 480. Se comprobó el ancho del documento durante el recorrido, cierre de menú, y apertura de la ficha larga y vuelta al catálogo en 320 y 1440. [Registro de resoluciones](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-2/responsive.json)
- **Hero con título largo.** A 320 × 568, «Ampliación CF Actinver Montes Urales» y su enlace quedaron dentro del viewport. Sobre esa fotografía, el mínimo muestreado fue 13,72:1 para el título y 17,44:1 para el enlace enfocado. [Captura a 320 px](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-2/hero-titulo-largo-320.png)
- **Zoom nativo.** Chrome confirmó 125%, 150% y 200% desde 1440 × 900, con áreas de 1152 × 720, 960 × 600 y 720 × 450 CSS. Se recorrió la portada, se comprobó retorno de foco del menú y se verificó la entrada de Servicios por Tab al 125%. Al 150% y 200% se exponen las cuatro fichas en lista. [Captura al 200%](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-2/zoom-200.png)
- **Contraste y estados.** En cinco posiciones de entrada y recorrido de Trayectoria a 1440 × 900, el mínimo muestreado de los enlaces del navbar fue 9,67:1. Se tomaron muestras de fondo bajo las etiquetas y se compuso la tinta según su opacidad efectiva. Al forzar el respaldo sólido desactivando la rama CSS de blur, el mínimo fue 10,49:1. El foco real por Tab mostró un contorno visible de 2 px y se verificaron los estados base, hover y active del enlace editorial del Hero. [Mediciones y método de respaldo](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-2/contraste.json)
- **Regresión de Etapa 1.** Trayectoria conservó una lista activa en 15 posiciones de ida y vuelta. Se comprobaron los tres destinos sincronizados del Hero, fundido de 2.000 ms, pausa por teclado y toque y apertura de la ficha. Servicios conservó los cuatro destinos por teclado, un solo encabezado de ficha activa en el árbol accesible durante el pin, scroll reversible y lista completa con movimiento reducido o JavaScript desactivado. Los cuatro enlaces de Proyectos conservaron nombre y descripción. No hubo errores de ejecución en el registro. [Resultados del navegador](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-2/regresion-etapa-1.json)
- **Comparaciones.** Antes a la izquierda y después a la derecha. [Escritorio](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-2/comparacion-escritorio.png) · [Móvil](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-2/comparacion-movil.png) · [Navbar sobre Trayectoria](/Users/leo/.codex/visualizations/2026/12/17/01a28665-550b-72d2-8ea9-d556c734583c/etapa-2/comparacion-navbar-trayectoria.png)

## Pendientes y recomendaciones para la Etapa 3

Quedan pendientes Safari/iOS físico, lector de pantalla y contraste sobre las fotografías definitivas. La simulación de Glass sin blur comprobó la rama de respaldo del CSS en Chromium. La validación corporativa de recursos y datos provisionales sigue registrada en la auditoría.

Cuando se apruebe la Etapa 3, priorizar la distancia del recorrido de Proyectos en pantallas grandes y medir el ritmo de Servicios con rueda, trackpad y toque real. Evaluar después la lectura del Hero y Trayectoria con las fotos y textos finales. Los criterios comparativos son tiempo hasta encontrar una acción, capacidad de invertir o abandonar el recorrido, visibilidad del contenido al detenerse y estabilidad de los estados de foco.
