# Romarz Industrias

Sitio corporativo de diseño y construcción en México. Incluye una portada, un catálogo filtrable y una ficha estática por proyecto. Usa Astro, TypeScript, Tailwind CSS v4 y GSAP.

## Desarrollo y despliegue de prueba

Usa Node.js 22.23.4 o superior y npm 9.6.5 o superior. Desde la raíz del repositorio:

```sh
npm ci
npm run dev
```

Para revisar la compilación local, ejecuta `npm run build` y luego `npm run preview`.
En un alojamiento estático, instala con `npm ci`, compila con `npm run build` y publica solo `dist/` en la raíz del dominio. Las rutas son absolutas. El sitio no requiere servidor de aplicación ni variables de entorno.

## Arquitectura

- **Rutas.** `src/pages/index.astro` compone la portada. En `src/pages/proyectos/`, `index.astro` muestra el catálogo y `[slug].astro` genera las fichas. Todas usan `src/layouts/BaseLayout.astro`.
- **Contenido.** `src/data/` reúne empresa, clientes, servicios, trayectoria y proyectos. Los tipos del portafolio están en `src/types/projects.ts`.
- **Interfaz.** `src/components/` separa navegación y pie (`layout`), secciones, proyectos y controles compartidos (`ui`). Los estilos y tokens viven en `src/styles/global.css`. El comportamiento interactivo está en `src/scripts/` y en los componentes que lo usan.

## Agregar una obra

Edita [projects.ts](src/data/projects.ts). Usa un `slug` único y estable, `title` y `category`. Completa solo los datos confirmados. Importa fotos autorizadas desde `src/assets/images/` y asigna `cover` y `gallery` (entradas con `image` y `alt`). El catálogo ordena por año descendente. Usa `featuredOrder` para destacar una obra y revisa ambas portadas. Vuelve a compilar para generar la ruta.

## Reglas para agentes

1. Revisa el estado de Git y los componentes afectados. Conserva cambios ajenos y limita la intervención al alcance solicitado.
2. Reutiliza componentes, tipos y tokens. Mantén Bodoni Moda en títulos, Inter en lectura y controles, superficies neutras y fotografía como protagonista. Evita dependencias nuevas sin justificación.
3. Conserva el HTML estático, la navegación por teclado, el foco visible y el movimiento reducido. Comprueba móvil, tableta y escritorio, incluidos filtros, enlaces y galerías.
4. Ejecuta `npm run build` y las comprobaciones de tipos y lint disponibles. Informa cambios, pruebas y pendientes. Actualiza esta guía si cambia la arquitectura.

**Antes de publicar** completa las obras y fotografías pendientes, valida las categorías, los datos de contacto y los permisos de uso de imágenes y marcas. Contrasta las fechas con el portafolio corporativo de Romarz. La trayectoria y las fichas tienen discrepancias y se mantienen como fuentes separadas.
