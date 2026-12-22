# Sistema de diseño de Romarz Industrias

El sitio sigue la dirección **Dark Architectural Premium**. La fotografía de obra, el contraste entre blanco cálido y Carbon, la geometría y el espacio negativo establecen la jerarquía. El azul marino y el azul acero funcionan como acentos. Las texturas son finas y los reflejos tienen una función de profundidad o legibilidad. El [brief rector](../ROMARZ_BRIEF.md) conserva las reglas de contenido, arquitectura e identidad. La implementación de referencia vive en [global.css](../src/styles/global.css).

## Color

Los primitivos neutros y marinos conservan sus valores. `@theme inline` expone los alias que se usan tanto en CSS como en utilidades Tailwind. Los diagramas arquitectónicos pueden usar primitivos cuando representan profundidad del material.

| Rol | Tokens y valores |
|---|---|
| Fondos | `canvas` #08090B, `surface-dark` #101113, `surface` #FFFFFF, `surface-alt` #F6F6F4, `surface-footer` #000000 |
| Elevación | `surface-elevated` #191B1F, `surface-raised` #24262B |
| Marca | `brand` #2B3D6C, `brand-light` #4D6194, `brand-dark` #202E52 |
| Lectura sobre claro | `ink` #101113, `muted` #64676C |
| Lectura sobre oscuro | `on-dark` #FFFFFF, `muted-on-dark` #C5C7CA, `subtle-on-dark` #909399 en datos secundarios sobre un fondo oscuro comprobado, `on-photo` #F6F6F4 |
| Bordes y control | `line` #E2E3E5, `control-line` #64676C, `--line-on-dark` blanco al 15%, `--line-on-dark-emphasized` blanco al 22% |
| Interacción | `interaction-hover` #202E52 y `interaction-active` #162039 para acciones de marca. Glass usa tinte contextual y una intensidad mayor en active. |
| Foco | `focus-light-surface` #4D6194, `focus-dark-surface` #CCD5E7, `--focus-width` 2 px, `--focus-offset` 4 px. Light Glass usa azul de marca. |
| Foto | `photo-scrim` #000000. `--overlay-photo-base` 62%, `--overlay-photo-bottom` 88%, `--overlay-photo-side` 52%. Combinar solo las capas necesarias para cada encuadre. |

Comprobar 4,5:1 para texto de tamaño normal y 3:1 para texto grande y componentes gráficos relevantes. El borde ornamental y el borde imprescindible para distinguir un control tienen responsabilidades distintas. Sobre fotografía, medir con la imagen real y el estado de transición correspondiente.

## Tipografía

Las familias variables se cargan localmente en el layout. Bodoni Moda lleva la expresión editorial. Inter sostiene lectura, interfaz y datos. Las longitudes en rem respetan el tamaño base del navegador. Los valores se declaran mediante `--type-*`, `--leading-*` y `--weight-*`.

| Rol | Clase o token | Métricas |
|---|---|---|
| Título del Hero | `.display-title`, `--type-hero` | 40–120 px, línea 0,90, tracking −0,04 em. A 600 px o menos, 40–72 px y otro coeficiente fluido. |
| Título de página | `.page-title` | 48–96 px, línea 0,99, tracking −0,045 em y quiebre de nombres largos. |
| Título de sección | `SectionHeading`, `.section-title` | 37,6–56 px, línea 1,05, tracking −0,035 em. Un ancho editorial particular puede usar `--section-title-size`. |
| Destacado | `--type-feature` | 34–76 px para el nombre activo de Servicios. La composición local gestiona altura y medios. |
| Componente y proyecto | `.component-title`, `.project-title` | 28–36 px, línea 1,12, tracking −0,025 em. Hero y tarjetas fotográficas conservan tamaños propios para mantener legible su contenido. |
| Lectura | `.body-copy`, `.supporting-copy` | 16 px / 1,625 y 14 px / 1,5. Usar anchos de lectura acotados. |
| Datos | `.metadata`, `.technical-label` | 12 px / 1,4. Peso 500 para metadatos, 600 y tracking 0,12 em para etiqueta técnica. |
| Control | `.control-copy`, `--type-control-compact` | Inter de 14 px / 1,5 y tamaño compacto de 13 px. |

Los pesos reutilizables son 400, 500 y 600. El menú abierto conserva la tipografía Inter de 18–28 px en peso 350. Trayectoria mantiene su tratamiento Inter de años y listas, y Contacto mantiene el título Inter de peso 380 y la escala fluida de sus canales. Las escalas ópticas de Filosofía y Metodología acompañan sus ilustraciones. La ficha larga y los títulos de tarjetas conservan su reflujo.

## Geometría

- **Espaciado.** `--space-1/2/3/4/6/8/12/16` representan 4, 8, 12, 16, 24, 32, 48 y 64 px. El sufijo corresponde a múltiplos de 4 px.
- **Contenedores.** `page-shell` aplica un gutter fluido de 20–80 px y áreas seguras. `--page-max` mide 82 rem, `--nav-max` 75 rem y `--reading-max` 46 ch. `section-space` usa 60–128 px y la retícula Bento usa un gap de 16–24 px. `--scene-height` representa 100 svh. La ventana panorámica de Proyectos conserva sus propios límites de composición.
- **Radios.** `--radius-small` 8 px para controles compactos, `--radius-medium` 12 px para imágenes o filas de contacto, `--radius-large` 16 px para Glass y superficies de mayor peso. Un plano al ras puede usar radio cero. Los nodos circulares y las líneas con cabezas redondeadas responden a su geometría.
- **Bordes.** `--border-width` vale 1 px. El estado focus-visible usa el ancho y color de foco. El menú usa foco interior para que el indicador quepa dentro del control.

## Controles e iconos

| Variante | Implementación y uso |
|---|---|
| Principal | `ButtonPrimary` con `brand` como opción predeterminada y `glass` cuando la acción lo requiere. Mínimo de 44 px, texto semibold y radio grande. |
| Secundaria Glass persistente | `ButtonSecondary variant="catalog"` preserva la presencia de «Ver todos los proyectos». `project` es el indicador visual dentro de una tarjeta enlazada. |
| Editorial | `ButtonSecondary variant="editorial"` conserva texto y flecha visibles. El Glass aparece en hover, focus-visible y active. |
| Texto | `ButtonSecondary` sin variante para un retorno editorial y enlaces nativos en navegación y footer. El retorno tiene una línea inferior fina. |
| Icono | `NavigationMenu` y el control de reproducción usan `--control-min` de 44 px y un nombre accesible. El selector de Servicios es un control segmentado con estado actual explícito y alto de 24 px. |
| Contacto | Cada canal es un enlace semántico `mailto:` o `tel:`. Usa tintado en interacción y su propia escala de lectura. |

`FunctionalIcon` agrupa flechas, menú/cierre, correo/teléfono y pausa/reproducción en SVG locales. Usa `currentColor`, trazo óptico de 1,35 px no escalado y cajas de 12 px en flechas compactas, 16 px en línea, 22 px para menú/cierre y 19,2 px para canales. El SVG es decorativo y el texto o botón comunica la acción. Los diagramas personalizados de Filosofía y Metodología conservan sus trazos, color y animación.

## Glass

Todas las variantes usan saturación del 115%, borde de 1 px y respaldo sólido del color base cuando falta `backdrop-filter`. La sombra y el reflejo son variables de la variante. Los reflejos disponibles se aplican cuando hay un plano que los justifica.

| Clase | Base, opacidad y blur | Borde, sombra y reflejo | Texto |
|---|---|---|---|
| `glass-light-subtle` | Blanco, 54%, 16 px | Borde marino suave, sombra ambiental e inset claro. Reflejo superior disponible. | Ink |
| `glass-light-nav` | Blanco cálido, 86%, 18 px | Ink al 9%, sombra de navegación de 4 × 16 px y sin reflejo adicional. | Ink |
| `glass-light-panel` | Blanco o tinte de plano, 69%, 16 px | Borde marino suave, sombra ambiental e inset claro. Reflejo superior en planos de Filosofía. | Ink |
| `glass-dark-subtle` | Elevated, 58%, 12 px | Borde blanco al 15%, sin sombra ni reflejo base. | Blanco |
| `glass-dark-nav` | Carbon, 62%, 18 px | Borde blanco al 15%, sombra flotante de 8 × 24 px. El navbar usa la sombra corta de navegación. | Blanco |
| `glass-dark-strong` | Carbon, 90%, 16 px | Borde blanco al 15%, sin sombra ni reflejo base. | Blanco |

**Excepciones de composición.** Fondo y tinta cambian juntos. Los paneles de Filosofía conservan 65/69/82%, con tintes diferenciados y textura estática. El realce de Clientes conserva 46%, blur de 18 px y una sombra menor. El menú de borde a borde usa Canvas al 87%, radio cero y reflejos neutros. El Hero usa blur de 8 px en pausa y acción editorial. El indicador de tarjeta usa Carbon al 78% y 8 px. Servicios usa Elevated al 90% para la etiqueta sobre medios. `glass-media` sigue siendo una composición ambiental por capas en Hero y Contacto, sin cajas alrededor de la fotografía.

## Movimiento

| Uso | Tokens |
|---|---|
| Feedback rápido | `--duration-fast` 160 ms, `--duration-control` 220 ms, `--duration-secondary` 240 ms. `--ease-control` ease y `--ease-out` ease-out. |
| Marca y revelado | `--duration-brand` 180 ms, `--duration-reveal` 300 ms. |
| Panel | `--duration-panel` 350 ms, `--duration-stagger` 30 ms y `--ease-editorial` cubic-bezier(0.22, 0.61, 0.36, 1). |

Activar transiciones de interfaz solo cuando se permite movimiento y mantener todos los estados operativos en reducción de movimiento. Las escenas conservan su cadencia propia. El carrusel permanece 5 s por imagen y funde en 2 s. La distancia de Proyectos y la histéresis de Servicios forman parte de sus escenas vinculadas al scroll. Trayectoria muestra un único registro mediante una selección explícita de año.

### Continuidad y respuesta de los controles

| Rol | Regla |
|---|---|
| Pulsación | Escala de 0,982 con entrada de 100 ms y recuperación de 190 ms. La clase `press-feedback` aplica la escala al icono, al logo o a la luz interior. El área pulsable permanece fija también durante la pulsación. |
| Llegada y estado | `--ease-settle` (0,16, 1, 0,3, 1) desacelera sin sobrepasar. `--ease-travel` (0,4, 0, 0,2, 1) acompaña transiciones entre estados y `--duration-state` vale 440 ms. Retargetear la propiedad en curso para mantener continuidad al invertir. |
| Medio | El recorte de entrada se aplica de forma selectiva. La escala se aplica al medio dentro de un marco estable y se ajusta a la composición. La primera vista, el foco y el movimiento reducido conservan el estado legible y completo. |
| Luz ambiental | Usar opacidad o posición de una capa con radio de blur fijo. Limitar el seguimiento a los CTA con `data-glass-light`, entre 26% y 74% de su ancho. En toque, foco y reducción de movimiento se usa el centro. No hay seguimiento de página completa. |
| Scroll y pausa | Las escenas usan un progreso reversible sin capturar la rueda. Las transiciones temporizadas que lo admiten conservan el fotograma y el tiempo al pausar. Para conservar la accesibilidad, la etiqueta y el destino cambian juntos. |

El canto del Glass es un reflejo discreto del plano; el foco se comunica también con el contorno. En navegación, mantener juntos el cambio de tinta y el de base para preservar el contraste intermedio.

### Revelación progresiva

Marcar con `data-reveal` los bloques editoriales secundarios y con `data-reveal="media"` los medios. `observeReveals` observa solo elementos fuera del viewport inicial. Al cruzar la zona visible, cada bloque entra una sola vez. El HTML se renderiza visible y completo. El título principal y los enlaces esenciales permanecen fuera de este sistema. El observador activa una sola entrada al alcanzar un 12% visible, agrupa los elementos relacionados, omite objetivos anidados y limita el escalonado a tres intervalos.

| Rol | Parámetros |
|---|---|
| Contenido | `--duration-content-entry` 700 ms, `--offset-content-entry` 22 px y curva editorial. |
| Medio | `--duration-media-entry` 860 ms, `--offset-media-entry` 24 px y espera de 80 ms. |
| Secuencia | `--delay-content-step` 80 ms. Aplicar por etapa relacionada o dejar que los elementos de una fila entren juntos. |

El runtime GSAP de la portada se carga al acercarse a una composición con entrada. [motion.ts](../src/scripts/motion.ts) registra ScrollTrigger y reúne las curvas, duraciones, escalas y umbrales. Las entradas se agrupan por composición, parten de opacidad parcial y ceden al foco. El contenido se renderiza completo desde el servidor. Los efectos se revierten al reducir movimiento o al salir de la página. Las escenas arquitectónicas conservan su progreso reversible y las transiciones simples de los controles se mantienen en CSS.

## Medios y visor

- `ResponsivePhoto` agrupa candidatos WebP de Astro hasta el ancho nativo o el límite del contexto. Declarar `sizes` según el tamaño CSS real. Reservar dimensiones, diferir medios secundarios y mantener la prioridad alta solo para la primera fotografía del Hero. Su carrusel prepara el siguiente recurso por separado.
- En portada, `SectionHeading` admite `reveal` para la entrada del título bajo recorte. Agrupar bloques de lectura con `data-reveal` y marcar sus partes con `data-reveal-item` para escalonarlas. En medios, usar `data-reveal="media"` para el marco y `data-reveal="photo"` para una fotografía que solo se anima si ya está disponible al entrar. El marco se descubre de abajo arriba y un elemento interior con `data-reveal-visual` puede aportar escala sin superponerse al parallax de la foto. Preparar el estado inicial fuera del viewport. Los bloques que ya están a la vista, las fotos que aún se están cargando al entrar y la vista con movimiento reducido se presentan directamente.
- `PhotoLightbox` monta un único diálogo por página. Agrupar disparadores con `data-photo-gallery` y poner `data-photo-open` en cada enlace a la variante grande. Colocar el disparador como hermano del enlace a la ficha y asociarlo a la foto en la misma tarjeta o figura. El texto de `data-photo-title` nombra la imagen. El diálogo conserva margen visible alrededor de su marco y recorta la ampliación dentro del área de imagen. Sin el script, el enlace abre el archivo.
- Abrir con `currentSrc`, promover a la variante grande tras decodificar y descartar resultados tardíos al cambiar de foto o cerrar. El zoom y el arrastre viven dentro del diálogo. Las transiciones compartidas son una mejora progresiva. Escape, los controles y el retorno de foco funcionan con movimiento reducido.

## Ejemplos y reglas

```astro
<SectionHeading id="titulo-proyectos" title="Proyectos" />
<ButtonSecondary href="/proyectos/" variant="catalog">Ver todos los proyectos</ButtonSecondary>

<NavigationMenu id="menu-portada" label="Navegación principal" iconOnly />
```

1. Elegir el rol semántico en `global.css` y reutilizar el componente Astro existente. Usar valores locales para diferencias de encuadre, proporción, textura o composición.
2. Mantener HTML semántico. Un destino usa enlace y una acción local usa botón. Un indicador dentro de una tarjeta enlazada aporta texto al nombre de ese enlace.
3. Componer con Astro, CSS local y Tailwind. Introducir un token cuando exprese un rol o un valor con consumidores claros.
4. Verificar estado habitual, hover, foco, active, texto largo, contraste, viewport estrecho y movimiento reducido. Si se usa Glass, verificar también el respaldo sólido.
5. Registrar las excepciones de composición en este documento cuando se adopten como patrón permanente.
