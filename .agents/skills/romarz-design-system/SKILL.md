---
name: romarz-design-system
description: Diseña, modifica o revisa interfaces de Romarz Industrias en Astro. Úsala para composición editorial, tipografía, color, componentes visuales, navegación, medios, estados responsive y validación del sistema Dark Architectural Premium.
---

# Sistema de diseño de Romarz

1. Lee [AGENTS.md](../../../AGENTS.md) y el [brief rector](../../../ROMARZ_BRIEF.md) desde la raíz del proyecto. Confirma el alcance de la tarea y comprueba los cambios que ya existan en el repositorio.
2. Inspecciona [global.css](../../../src/styles/global.css), [BaseLayout.astro](../../../src/layouts/BaseLayout.astro) y los componentes relacionados antes de crear estilos. Rastrea sus consumidores. Para contenido de obra, consulta [projects.ts](../../../src/data/projects.ts) y conserva la misma fuente de datos para el Hero y el catálogo.
3. Usa Bodoni Moda en encabezados editoriales e Inter en lectura, datos y controles. Parte de la escala tipográfica, superficies, bordes y márgenes definidos en global.css. Si un patrón se repite, extrae su parte visual a CSS o su estructura semántica a Astro. Deja a Tailwind la composición local. Evita componentes que solo envuelvan una clase.
4. Revisa la composición con el contenido real y sus casos largos. Reserva el Bento para grupos con peso desigual. Comprueba que el orden de lectura se conserve cuando las columnas se apilen. Aplica Glass cuando haya un fondo que aporte profundidad, usando sus variantes y respaldo sólido. Prueba el contraste en superficies claras y oscuras. Usa texturas discretas y estáticas.
5. Consulta [Hero.astro](../../../src/components/sections/Hero.astro) y [Header.astro](../../../src/components/layout/Header.astro) como referencias implementadas. Mantén separados datos, medios, overlays, contenido y comportamiento. Evita transferir una decisión particular de estos componentes a otra sección sin revisar su propósito.
6. Ejecuta los checks configurados y abre las rutas afectadas en un navegador a tamaños de escritorio, tableta y móvil. Comprueba foco, teclado, zonas seguras, enlaces, legibilidad, movimiento reducido y alternativas sin JavaScript cuando intervenga código de cliente. Revisa la consola, la estabilidad del layout y el costo de medios, fuentes y efectos.
7. Incorpora al brief las decisiones permanentes aprobadas y actualiza las especificaciones que sustituyen. Registra en la entrega los límites de validación y los asuntos que requieran datos o recursos autorizados.
