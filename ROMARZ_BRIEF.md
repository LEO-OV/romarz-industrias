# Romarz Industrias — Lineamientos globales del proyecto

> Documento rector del sitio web. Define las reglas permanentes de arquitectura, diseño, contenido y calidad que deben respetarse durante todo el ciclo de vida del proyecto. No constituye un manual de marca aprobado ni sustituye la validación del contenido comercial por parte de Romarz.

## 0. Alcance y aplicación

- Consultar este documento antes de modificar el sitio. Aplicar sus lineamientos a páginas, componentes, contenido, estilos, funcionalidades e integraciones.
- Las instrucciones específicas de cada tarea determinan su alcance; este documento no autoriza implementar funcionalidades que no se hayan solicitado.
- Mantener las decisiones aprobadas y la coherencia del sistema existente. No introducir cambios de identidad, stack, arquitectura o alcance comercial sin justificación y autorización.
- Ante una contradicción, identificarla y solicitar resolución cuando sea indispensable; no sustituir silenciosamente datos o decisiones aprobadas. Las instrucciones explícitas posteriores del responsable del proyecto prevalecen y deben reflejarse en la documentación cuando modifiquen un lineamiento permanente.
- Distinguir los datos del portafolio de las propuestas editoriales y de diseño. Toda propuesta pendiente de aprobación debe conservar ese carácter.
- El objetivo permanente es presentar el trabajo de Romarz, comunicar su capacidad técnica y facilitar el contacto comercial. Los proyectos tienen prioridad visual y narrativa.

## 1. Contexto e identidad empresarial

Fuente: portafolio corporativo «CV ROMARZ DISEÑO Y CONSTRUCCIÓN 2024», archivo suministrado de 114 páginas, con proyectos fechados hasta 2026. Las referencias de página corresponden al PDF, no a una numeración impresa.

**Nombre:** Romarz Industrias — Diseño y Construcción.

**Sobre nosotros (p. 3):** Empresa fundada por un grupo de arquitectos, especializada en desarrollar proyectos arquitectónicos con ética profesional y herramientas para su ejecución. Su enfoque combina trabajo en equipo, comunicación transparente, innovación, calidad de servicio y satisfacción del cliente. Ofrece servicios de diseño y construcción en la República Mexicana.

**Cultura empresarial (p. 4):** Considera la preparación del equipo humano, el dominio de las tecnologías y el conocimiento funcional de cada área como elementos fundamentales para alcanzar sus objetivos.

- **Misión:** Ser una organización integral que satisfaga las necesidades de construcción en términos de calidad, rapidez y eficiencia, apoyándose en las capacidades de su equipo de trabajo.
- **Visión:** Ser una empresa de referencia en el sector de la construcción, dentro y fuera de la ciudad, mediante la excelencia de sus proyectos.
- **Valores:** Actitud de servicio, compromiso, responsabilidad, integridad y honestidad.

Los textos anteriores condensan el documento original. Se permite adaptarlos a una redacción web breve sin cambiar su sentido. No inventar certificaciones, cifras globales, número de empleados, fecha de fundación ni testimonios.

## 2. Dirección visual

**Dark Architectural Premium.** La identidad web combina un fondo cercano al negro, composición editorial, fotografía de obra con tratamiento cinematográfico y geometría arquitectónica. La jerarquía nace de escala tipográfica, asimetría controlada, espacios negativos, líneas finas y superficies estratificadas. El blanco, el negro y los grises dominan la apertura. El azul marino y el azul acero son acentos secundarios. Las superficies claras mantienen su función de contraste y lectura.

Evitar neones, brillos cromáticos, halos, sombras pesadas, degradados multicolor, estética futurista y acumulación de tarjetas. Reservar los degradados monocromáticos para proteger legibilidad o dar profundidad material. Usar grano fino mate, retícula técnica y acabado grafito a baja intensidad. Los patrones son estáticos y se construyen en CSS o con SVG local.

### Superficies y tipografía

| Superficie | Valor | Uso |
|---|---|---|
| `canvas` | `#08090B` | Fondo oscuro de máxima profundidad |
| `surface-dark` | `#101113` | Carbon para secciones oscuras y Glass |
| `surface-elevated` | `#191B1F` | Superficie oscura elevada |
| `surface-raised` | `#24262B` | Nivel superior para jerarquía y contraste |
| `surface` / `surface-alt` | `#FFFFFF` / `#F6F6F4` | Superficies claras |
| `brand` / `brand-light` | `#2B3D6C` / `#4D6194` | Azul marino y azul acero, inspirados en la contraportada (p. 114) |

La referencia de implementación es [global.css](src/styles/global.css). El contrato de roles, componentes y excepciones se documenta en [Sistema de diseño](docs/design-system.md). Reutilizar los tokens de texto, líneas y paletas de ese archivo. Carbon y el texto principal sobre claro comparten un valor cromático, con alias semánticos según su función.

Bodoni Moda Variable articula encabezados display, de página, de sección y de componente. La escala display es fluida, con una escala de 40–120 px y una variante compacta de 40–72 px. Las escalas de sección y componente mantienen una jerarquía menor. Inter Variable se utiliza para cuerpo, texto de apoyo, navegación, controles, metadatos y etiquetas técnicas. Cargar las familias localmente con Fontsource. Ajustar la composición con la jerarquía compartida antes de definir una excepción.

### Patrones de composición

- **Contenedores.** Usar `page-shell` para medir ancho y márgenes laterales, `full-width` para medios de borde a borde y `section-space` para ritmo vertical. Un contenedor estructural puede mantener fondo abierto. Aplicar borde, radio y relleno según la función de la superficie.
- **Bento Grid.** Distribuir contenido asimétrico en hasta 12 columnas de escritorio, seis en tableta y una en móvil. Ajustar el span de cada bloque y conservar su orden de lectura. Usar separaciones fluidas de 16–24 px, radios moderados y bordes discretos cuando la división en superficies ayude a entender el contenido.
- **Radios.** Usar 8 px en controles compactos, 12 px en fotografías de la galería y 16 px en el navbar y los botones Glass.
- **Glass.** Usar las variantes Light y Dark de [Sistema de diseño](docs/design-system.md#glass) cuando haya contenido detrás que justifique la profundidad. La superficie y el color de texto cambian juntos al pasar entre fondos. Mantener un respaldo sólido y comprobar contraste sobre fondos claros y oscuros.
- **Medios.** Separar el medio de sus overlays general, inferior y lateral. Combinar únicamente las zonas de oscurecimiento que requiera la composición. Compartir un patrón visual en CSS y recurrir a componentes Astro cuando haya estructura, semántica o comportamiento reutilizable.

## 3. Arquitectura de información y secciones

Idioma de la interfaz: español. Los encabezados en este brief son propuestas, no eslóganes oficiales.

| Orden | Componente | Contenido y composición | Fondo |
|---|---|---|---|
| 00 | Header | Navegación flotante fija con marca monocromática y enlaces institucionales. En portada aparece después del Hero. En las rutas internas está visible desde el inicio. | Carbon Glass |
| 01 | Hero | «Diseñamos. Construimos.» con marca fija y cinco proyectos destacados como fondos a pantalla completa. Cada fondo enlaza a su ficha. | Canvas oscuro con overlays |
| 02 | About | «Sobre nosotros». Imagen del equipo/obra y texto institucional breve en composición de dos columnas. | Blanco |
| 02a | Projects | «Proyectos». Cuatro proyectos enlazados a sus fichas en una galería panorámica con los datos sobre el borde inferior de cada foto. En escritorio, el scroll vertical recorre horizontalmente la galería durante un anclaje temporal sin indicadores visibles. En pantallas pequeñas, táctiles o con movimiento reducido, la galería usa desplazamiento nativo. La distancia al punto de foco regula de forma continua la escala y la iluminación. El proyecto activo muestra su acción «Ver proyecto». Las fotografías disponibles tienen un acceso independiente al visor, sin anidar acciones en el enlace a la ficha. Con movimiento reducido se prescinde del escalado. El encabezado reúne el título, el enlace central al catálogo con el cristal Carbon de la navegación y el icono del menú compartido. | Carbon |
| 03 | Philosophy | «Nuestra filosofía». Misión y Visión en dos superficies Light Glass con geometrías SVG. Los cinco valores comparten una tercera superficie horizontal. El giro de Misión, la construcción por planos de Visión y el énfasis escalonado de los iconos de Valores avanzan y retroceden con el scroll según la posición de cada bloque. Las superficies incorporan texturas estáticas de bajo contraste. Con movimiento reducido, la geometría se muestra completa y estática. | Gris claro |
| 04 | Methodology | «Nuestra metodología». Tres etapas numeradas en una composición abierta articulada por la línea de progreso, con geometrías de gran formato sobre un fondo Light Glass ambiental. En escritorio, la línea se sitúa entre las geometrías y los textos. El scroll vertical natural controla de forma reversible el avance de la línea y la construcción de las geometrías SVG. Las etapas se alinean en escritorio y se conectan en vertical en pantallas estrechas. Con movimiento reducido se presenta la secuencia completa y estática. | Blanco y gris neutro |
| 05 | Services | «Nuestros servicios». Cuatro servicios en una presentación editorial Carbon anclada al scroll vertical, con el nombre activo como encabezado visual y una etiqueta de sección. Los umbrales de scroll seleccionan el servicio en ambos sentidos y activan una transición coordinada del texto y el medio. El indicador segmentado permite seleccionar cualquiera de los servicios por teclado desde el ancla de sección. Durante la presentación, solo la ficha activa se expone en el árbol accesible. La barra de navegación habitual mantiene su variante oscura durante la presentación. En pantallas pequeñas, de poca altura o con movimiento reducido, se muestran los cuatro servicios en una lista estática. | Carbon |
| 06 | Timeline | «Trayectoria». Selector editorial horizontal de altura natural, con el último año activo al iniciar. Las flechas, las pestañas y el desplazamiento horizontal nativo permiten consultar los años en cualquier orden. El año y su lista comparten una composición editorial amplia con una fotografía de la obra correspondiente o un marcador identificado como pendiente. Los elementos se apilan en pantallas estrechas. Sin JavaScript aparecen todas las listas. | Gris neutro claro |
| 07 | Clients | «Nuestros clientes». Retícula de marcas, si existen recursos autorizados; si no, nombres tipográficos o placeholders identificados. | Blanco |
| 08 | Contact + Footer | «Hablemos de tu proyecto» con canales de contacto sobre una superficie Dark Glass difuminada dentro del fondo arquitectónico. La navegación flotante se oculta al entrar en Contacto y durante el footer de la portada, y se recupera al volver a las secciones anteriores. El fondo se funde con un footer negro y compacto que reúne la marca y la navegación de cierre. | Negro |

### Hero y proyectos destacados

El Hero ocupa como mínimo un viewport y conserva la marca arriba a la izquierda y «Diseñamos. Construimos.» cerca del centro vertical hacia la derecha en escritorio. El título ocupa dos líneas en Bodoni Moda y blanco cálido. La marca y el título permanecen estáticos durante el ciclo de fondos. En móvil, la alineación y el espaciado se adaptan a la lectura y a las áreas seguras. La información del proyecto ocupa el borde inferior. El nombre encabeza el bloque izquierdo. Debajo aparece la línea secundaria «Ciudad · superficie» con los datos disponibles. El enlace a la ficha queda separado a la derecha y agrupa el texto y la flecha en una sola acción. Conserva una superficie Glass tenue que se acentúa al pasar el puntero o recibir foco por teclado. Los dos bloques se apilan en pantallas estrechas.

La selección y el orden de los fondos provienen de [projects.ts](src/data/projects.ts), la misma fuente que usa el catálogo completo en `/proyectos/`. La primera composición se renderiza estáticamente y se prioriza su imagen. Con reproducción habilitada, se prepara la imagen siguiente durante la permanencia y el fundido empieza cuando está decodificada. Los fondos se alternan automáticamente con una permanencia independiente del fundido cruzado de aproximadamente dos segundos. Los metadatos y el destino se actualizan juntos, y el enlace «Ver proyecto» permanece visible. Un control discreto permite pausar o reanudar el ciclo. Una superficie de cristal ahumado permanece fija entre el medio y el contenido. Suspender el avance fuera de vista, en pestañas inactivas y mientras el enlace a la ficha tenga foco. Respetar la preferencia por movimiento reducido.

La navegación desplegable del Hero y del Header comparte una capa a pantalla completa. En escritorio, el panel Midnight Glass ocupa el 40% derecho y una capa oscura translúcida cubre el área restante. En pantallas estrechas, el panel se ensancha para facilitar la lectura y conserva una franja translúcida lateral. El panel usa una base casi negra con reflejos neutros de baja intensidad. Los seis enlaces usan Inter en peso ligero. Al pasar el puntero o enfocar con el teclado, aumenta la luminosidad del texto sobre una superficie Glass tenue. El panel y sus enlaces aparecen con transiciones escalonadas que respetan la preferencia por movimiento reducido.

### Navegación flotante

En portada, los controles claros del Hero dan paso al Header fijo desde el primer desplazamiento. La transición conserva el foco y mantiene disponible cualquier menú abierto. El Header usa cristal ahumado con texto claro sobre el Hero y las superficies oscuras, y cristal claro con texto oscuro sobre las secciones claras. El menú nativo del Hero mantiene el acceso a todas las rutas y anclas con teclado y sin JavaScript. En portada, el navbar fijo y el menú desplegable resaltan la sección enlazada que corresponde a la posición de lectura. En páginas internas, el Header es visible desde la primera vista.

Al entrar en Proyectos, el Header flotante cede el espacio al icono de menú situado a la derecha de la composición. El mismo control abre el panel Midnight Glass del Header. La barra se restablece al salir en cualquiera de los dos sentidos.

**Selección provisional**, por escala, reconocimiento del cliente, actualidad y diversidad sectorial; no es un ranking oficial de la empresa:

| Proyecto | Categoría | Año de ficha | Ubicación | Superficie | Páginas |
|---|---|---|---|---|---|
| L'Oréal — Torre Mitika | Corporativo | 2021 | CDMX | 6,454.55 m² | 19–21 |
| EY Antara | Corporativo | 2020 | CDMX | 4,101 m² | 15–18 |
| Ampliación CF Actinver Montes Urales | Corporativo | 2026 | CDMX | 1,319 m² | 82–90 |
| Penthouse Bioparque | Residencial | No indicada en ficha | No indicada en ficha | No indicada | 95–101 |
| Torre Médica Tlaxcala | Médico | 2022 | Hipódromo, CDMX | 250 m² | 103–107 |

La cronología de p. 7 sitúa Penthouse Bioparque en 2021, y también Torre Médica Tlaxcala en 2021, aunque la ficha de esta última indica 2022. Marcar fechas discrepantes para validación; no inventar campos ni presentar la selección como aprobada. IEnova (4,900 m²) es otra candidata si el cliente prioriza únicamente escala corporativa.

### Nuestra metodología (p. 5)

Encabezado sugerido: «Del requerimiento al diseño ejecutivo». El documento original denomina el proceso «3 Steps for Project Execution» y describe tres fases de planificación/diseño, no tres fases de ejecución material de obra.

1. **Definición de objetivos y requerimientos:** comunicación entre cliente y arquitecto para comprender necesidades, deseos y objetivos del proyecto.
2. **Conceptualización y diseño preliminar:** análisis de perspectivas, idea central, ubicación general y conceptos de diseño.
3. **Desarrollo del diseño:** definición de características técnicas y constructivas, planos, detalles, materiales y técnicas de construcción.

### Nuestros servicios (p. 6)

| Servicio | Resumen web fiel al documento |
|---|---|
| Proyecto llave en mano | Desarrollo de trabajos, anteproyecto y planos, proyecto ejecutivo, pruebas finales de instalaciones, capacitación del personal y entrega del proyecto completo. |
| Obra civil | Diseño y construcción de naves industriales, cimentaciones, estructuras de concreto o metálicas, oficinas, remodelaciones, albañilería y acabados. |
| Instalaciones | Sistemas eléctricos de media y baja tensión, tableros de distribución y transferencia, circuitos de fuerza, alumbrado, contactos, sistemas de aire, contra incendio, hidráulicos y condensados. |
| Diseño de interiores | Planificación técnica, organización y decoración de espacios para combinar estética, funcionalidad y confort según las necesidades del usuario. |

Composición: índice numerado 01–04 y contenido asociado a cada servicio, con fotografía y descripción. El comportamiento previsto destaca progresivamente cada servicio al recorrer la sección. Utilizar identificadores estables y garantizar que el contenido de los cuatro servicios sea accesible con independencia del estado activo o de la disponibilidad de JavaScript.

### Nuestra trayectoria (pp. 7–8)

Resumen del listado cronológico original (no exhaustivo, usar los años tal como figuran en esa sección):

| Año | Proyectos mencionados |
|---|---|
| 2019 | BMW Asociación, SAP, ROCA, Perkins & Will, IEnova |
| 2020 | EY Antara, DuPont, L'Oréal, USI, Givaudan, End to End |
| 2021 | Hornbeck, Torre Médica Tlaxcala, Central de Mezclas Cuidarte, Hospital Militar, Penthouse Bioparque |
| 2022 | HKS, Il'Canto, FSL Abogados, Ferreira & Asociados, CF Actinver Villahermosa |
| 2023 | BOA Arcos Bosques, CF Actinver Tuxtla Gutiérrez, Physio Alive WTC, Depto Flores 2020, Restaurante La Camila, Tec de Monterrey Santa Fe |
| 2024 | KL Abogados Arcos Bosques, CF Actinver Culiacán, Palacio Municipal Hueyapan, BTG Oficinas, CA Actinver Mexicali, Woodside Tamaulipas, CF Actinver Guadalajara |
| 2025 | CA Actinver Nuevo León, Woodside Antara, CF Actinver Aguascalientes, Novartis Torre Aleph, CF Actinver Tlaquepaque, Grupo SIM, Vertiv Querétaro, CA Actinver Puebla, Grupo Cargo |
| 2026 | Ampliación CF Actinver Montes Urales, CA Actinver Mexicali, Vertiv Academy, Vertiv Kanzas, Vertiv Querétaro, Residencial del Nogal, Vertiv Guadalajara, Actinver Julio Verne |

Representar todos los años documentados mediante un selector horizontal con navegación por teclado. La exploración de los años es voluntaria y la sección conserva el flujo nativo. La ilustración ocupa un plano secundario en móvil. Seleccionar 2–4 nombres representativos por año cuando sea necesario para preservar la legibilidad; no alterar el registro histórico. No inferir que 2019 es la fecha de fundación. Hay diferencias entre años de la cronología y fichas de L'Oréal, End to End, Torre Médica, Cuidarte, Actinver Villahermosa, Actinver Tuxtla y BOA, entre otros; validar antes de producción. También aparece KL/LK Abogados según la página, y Kanzas/Kansas para Vertiv. No resolver por intuición.

### Clientes y contacto

El PDF incluye una página de marcas (p. 113): IEnova, SAP, Givaudan, eHealth, EY, BMW, Perkins & Will, Gedeon Richter, L'Oréal, USI, Tecnológico de Monterrey, Laboratorio de Referencia Aplicada, End to End, Novartis, AlphaCredit, Hornbeck, DuPont y CAM Consulta Integral. Actinver y Vertiv aparecen además en las fichas de proyectos. Usar nombres/logos autorizados, sin atribuir testimonios ni relaciones contractuales no documentadas.

La retícula abierta muestra los logotipos en escala de grises sobre blanco y recupera su color al interactuar. La superficie Light Glass y el nombre aparecen al pasar el puntero, enfocar con el teclado o tocar un logotipo. En táctil solo se destaca una marca a la vez y el realce se oculta automáticamente. Para mantener las variantes del portafolio se usaron archivos web de [BMW](https://commons.wikimedia.org/wiki/File:BMW.svg), [DuPont](https://logotyp.us/logo/dupont/), [Givaudan](https://commons.wikimedia.org/wiki/File:Givaudan_Logo.svg), [L’Oréal Paris](https://dezigma.com/en/logos/loreal-paris/), [Novartis](https://commons.wikimedia.org/wiki/File:Novartis-Logo.svg) y [Perkins&Will](https://commons.wikimedia.org/wiki/File:PW-logo-black.svg). Las demás marcas provienen de la página 113 del portafolio corporativo.

La contraportada (p. 114) proporciona correo de dirección `romarz.direccion@gmail.com` y teléfono `55 64 23 38 32`. Datos pendientes de confirmación para publicación. No publicar datos del resto del equipo ni inventar dirección física, redes o número de WhatsApp. Cualquier canal o formulario de contacto debe tener un destino autorizado, informar adecuadamente sobre el tratamiento de datos personales y disponer de validación y protección contra abuso según corresponda.

## 4. Página independiente de proyectos

Ruta `/proyectos`. Mostrar el catálogo completo disponible, incluidos los cinco destacados, sin duplicar registros de contenido. Categorías iniciales: corporativos, residenciales y médicos; comercial es una categoría web propuesta para Canta Bar y Showroom, que el PDF agrupa dentro de corporativos. Confirmar taxonomía con el cliente. Los filtros, si están presentes, deben funcionar de forma coherente con la taxonomía del catálogo y ser accesibles. No presentar controles engañosos o sin funcionalidad. Retícula responsive, datos resumidos y enlaces reales solo si sus destinos existen.

Inventario de fichas del PDF (la página 112 repite Montes Urales; no duplicarla):

| Nombre de ficha | Tipo original | Año de ficha | Localización | m² | Págs. |
|---|---|---:|---|---:|---|
| SAP | Oficinas corporativas | 2019 | Monterrey | 1650 | 10–11 |
| IEnova | Oficinas corporativas | 2019 | CDMX | 4900 | 12–14 |
| EY Antara | Oficinas corporativas | 2020 | CDMX | 4101 | 15–18 |
| L'Oréal Torre Mitika | Oficinas corporativas | 2021 | CDMX | 6454.55 | 19–21 |
| End to End | Oficinas corporativas | 2021 | CDMX | 501.43 | 22–26 |
| Hornbeck Miyana | Oficinas corporativas | 2021 | CDMX | 204 | 27–30 |
| HKS | Oficinas corporativas | 2022 | CDMX | 250 | 31–33 |
| Il'Canto | Canta Bar | 2022 | CDMX | 310 | 34–36 |
| FSL Abogados | Oficinas corporativas | 2022 | CDMX | 150 | 37–39 |
| CF Actinver Villahermosa | Oficinas corporativas | 2023 | Tabasco | 130 | 40–42 |
| BOA Arcos | Showroom | 2022 | CDMX | 120 | 43–44 |
| LK Abogados | Oficinas corporativas | 2024 | CDMX | 100 | 48–50 |
| CF Actinver Tuxtla | Oficinas corporativas | 2024 | Chiapas | 320 | 51–53 |
| CF Actinver Plaza Patria | Oficinas corporativas | 2024 | Guadalajara | 613.34 | 54–62 |
| CA Actinver Santa Catarina | Oficinas corporativas | 2025 | Monterrey | 102 | 63–67 |
| CF Actinver Tlaquepaque | Oficinas corporativas | 2025 | Guadalajara | 217.21 | 68–75 |
| CA Actinver Plaza Punta | Oficinas corporativas | 2025 | Puebla | 221.62 | 76–81 |
| Ampliación CF Actinver Montes Urales | Oficinas corporativas | 2026 | CDMX | 1319 | 82–90 |
| Vertiv Kansas | Oficinas corporativas | 2026 | CDMX | 1275.59 | 91–93 |
| Penthouse Bioparque | Vivienda residencial | — | — | — | 95–101 |
| Torre Médica Tlaxcala | Hospital | 2022 | CDMX | 250 | 103–107 |
| Proyecto Cuidarte Central de Mezclas | Central de mezclas | 2022 | Guanajuato | 200 | 108–111 |

Páginas 45–47 aparecen rotuladas BOA, pero su galería tiene diferencias respecto a 43–44; confirmar correspondencia antes de asociar imágenes. La cronología incluye obras adicionales sin ficha individual; no fabricar detalles o fotos. Los guiones representan datos ausentes en fichas. Si el repositorio contiene un catálogo validado más reciente, priorizarlo y documentar discrepancias.

## 5. Arquitectura técnica de referencia

Stack: Astro, Tailwind CSS v4 y TypeScript. Usar el gestor de paquetes y configuración existentes. No migrar, reinstalar ni sustituir el stack sin aprobación. Mantener el lockfile y evitar dependencias redundantes.

```text
src/
  assets/images/{projects,services,company,clients}/
  components/
    layout/{Header,Footer,Wordmark,SiteNavigation,NavigationMenu}.astro
    sections/{Hero,About,Philosophy,Methodology,Services,Timeline,Clients,Contact}.astro
    projects/{ProjectCard,ProjectGallery,ProjectDetails,ProjectFilters}.astro
    ui/{Button,SectionHeading,SectionLabel}.astro
  content/projects/
  content.config.ts
  data/{services,timeline,clients}.ts
  layouts/{BaseLayout,ProjectLayout}.astro
  pages/index.astro
  pages/proyectos/index.astro
  pages/proyectos/[slug].astro
  scripts/hero-playback.ts
  styles/global.css
```

Estructura orientativa: inspeccionar el árbol real y respetar nombres/rutas existentes. No crear componentes vacíos innecesarios. Usar Content Collections para proyectos si están configuradas; de lo contrario, una fuente tipada centralizada compatible con Content Collections. Los campos mínimos son `slug`, `name`, `category`, `featured`, `featuredOrder`, `year?`, `location?`, `areaM2?`, `cover?`, `gallery?`. Los campos no confirmados se omiten o marcan para revisión; nunca inventarlos. El catálogo y el Hero consumen la misma fuente. Usar un layout compartido y componentes de presentación con props tipadas.

## 6. Reglas permanentes de implementación

### Arquitectura y código

- Priorizar Astro y el renderizado estático donde sea adecuado. Utilizar TypeScript para modelos, propiedades, datos y lógica; utilizar JavaScript en el navegador solo cuando aporte una funcionalidad necesaria.
- Utilizar Tailwind CSS y los tokens semánticos del tema global como fuente de estilos. Reservar CSS específico para casos donde resulte más claro o mantenible. No repetir valores de marca en componentes.
- Separar presentación, contenido y comportamiento. Mantener layouts compartidos, páginas que compongan secciones y componentes con responsabilidades claras. No introducir frameworks de interfaz adicionales sin una necesidad demostrada y aprobación.
- Mantener una sola fuente de verdad por entidad. Los proyectos destacados y el catálogo comparten los mismos registros; evitar duplicar textos, metadatos y lógica.
- Usar rutas estables, slugs únicos, nombres descriptivos y propiedades tipadas. Evitar `any` innecesario, código muerto, abstracciones prematuras y componentes duplicados.
- Conservar las convenciones del repositorio, el gestor de paquetes y sus configuraciones. Introducir dependencias solo si resuelven una necesidad real, verificando compatibilidad, mantenimiento y licencia.
- No realizar refactorizaciones ajenas a la tarea. No eliminar recursos existentes ni revertir cambios de terceros sin autorización.

### Contenido y recursos visuales

- Mantener el español como idioma principal y una voz institucional profesional, clara y concisa. Conservar nombres propios y marcas tal como se hayan validado.
- No inventar datos corporativos, estadísticas, fechas, servicios, testimonios, proyectos, superficies, ubicaciones ni imágenes de obras.
- Priorizar fotografías reales autorizadas de Romarz. No utilizar fotografías de stock o generadas como evidencia de trabajos de la empresa. Cuando falten imágenes, utilizar placeholders locales identificados como pendientes; sustituirlos por recursos autorizados antes de publicar el contenido correspondiente.
- No descargar ni publicar automáticamente logotipos, fotografías o planos de terceros. Confirmar permisos y procedencia de los recursos, incluidos los extraídos del portafolio.
- Mantener proporciones de imagen coherentes; evitar deformaciones, recortes que oculten detalles relevantes o retoques que tergiversen las obras.
- Optimizar los recursos para web, usar formatos y tamaños apropiados, dimensiones explícitas e imágenes responsive. Priorizar la carga del contenido principal y diferir las imágenes fuera del viewport cuando corresponda.
- La información no confirmada debe omitirse de la presentación pública o identificarse internamente como pendiente. Registrar contradicciones y validar con Romarz antes de su publicación.

### Responsive y accesibilidad

- Diseñar y comprobar escritorio, tableta y móvil desde cualquier modificación. Evitar desbordamiento horizontal involuntario de la página; los recorridos horizontales intencionados deben quedar contenidos y ser navegables.
- Utilizar HTML semántico, landmarks, un H1 principal por página, encabezados jerárquicos, alt adecuado, enlaces con destino y controles con nombre accesible.
- Mantener contraste conforme a WCAG 2.2 AA como objetivo de calidad (4.5:1 para texto normal y 3:1 para texto grande y elementos gráficos de interfaz relevantes). Garantizar foco visible y acceso por teclado.
- El contenido esencial y la navegación principal no deben depender de animaciones ni de JavaScript de cliente. Evitar trampas de foco y controles sin alternativa accesible.
- Respetar `prefers-reduced-motion`; proporcionar alternativas sin desplazamientos forzados o movimientos intensos.

### Rendimiento, seguridad y calidad

- Priorizar tiempos de carga, estabilidad visual y respuesta de la interfaz. Evitar scripts, fuentes, imágenes y bibliotecas innecesarias; no sacrificar legibilidad o accesibilidad por efectos visuales.
- Utilizar metadatos únicos y descriptivos por página, URLs coherentes y contenido indexable. No publicar páginas de proyectos vacías o con información engañosa.
- No incluir secretos, claves ni credenciales en código fuente, repositorio o bundles del navegador. Validar las entradas de usuario en el servidor cuando exista procesamiento de datos.
- No incorporar servicios externos, rastreadores o integraciones que procesen datos de visitantes sin aprobación y revisión de privacidad.
- Ejecutar las comprobaciones de compilación, tipos y lint disponibles cuando se modifique código. Verificar rutas, recursos y comportamiento responsive afectados. No afirmar que se han realizado pruebas que no se ejecutaron.
- Documentar bloqueos, riesgos, datos pendientes y decisiones relevantes. Mantener esta documentación alineada con los cambios globales aprobados.

## 7. Sistema de movimiento e interacción

El movimiento debe reforzar la narrativa arquitectónica y nunca sustituir la claridad de la composición. Estos principios definen la experiencia objetivo, no una orden de implementar todas las interacciones en cada tarea.

| Sección | Patrón de interacción objetivo |
|---|---|
| Hero / proyectos destacados | Fundido cruzado cíclico en capas de fondo. Avance automático y vista estática para movimiento reducido. |
| Header | Aparición desde el primer desplazamiento en portada y presencia inicial en páginas internas. |
| Servicios | Cuatro servicios identificables; el servicio activo se destaca progresivamente con el desplazamiento y se asocia con su fotografía y descripción. |
| Trayectoria | Selector editorial horizontal de cambio explícito, con una única lista activa. El cambio de año revela el medio desde el lado correspondiente al recorrido y escalona la entrada de la lista. Con movimiento reducido, la selección se actualiza de inmediato. |
| Resto de secciones | Desplazamiento natural con entradas puntuales de títulos mediante recorte, texto escalonado y medios que se descubren de abajo arriba al entrar en el viewport. Con movimiento reducido se presentan directamente. |

- Preservar el scroll nativo, la navegación por teclado y la posibilidad de recorrer o abandonar cada sección. No interceptar globalmente eventos de desplazamiento ni crear bloqueos que impidan navegar.
- Adaptar los recorridos a móviles y movimiento reducido; preferir desplazamiento táctil nativo o composición vertical cuando resulte más usable.
- Favorecer `transform` y `opacity` en animaciones. Evitar cambios de layout por frame, movimiento excesivo y transiciones que retrasen el acceso al contenido.
- El estado activo, los enlaces y los controles deben ser comprensibles sin depender exclusivamente del color o del movimiento.
- Las animaciones y dependencias asociadas deben tener una justificación funcional y ajustarse a la arquitectura existente. La elección concreta de biblioteca no se fija en este documento.

## 8. Gestión de cambios y alcance

El alcance de cada tarea, sus entregables, funcionalidades autorizadas, restricciones temporales, orden de trabajo y criterios de aceptación se definen en sus instrucciones específicas. No incluir esas restricciones temporales en este documento rector. Mantener separados los lineamientos permanentes, los datos de referencia y las instrucciones de implementación de cada tarea.
