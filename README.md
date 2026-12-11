# Portafolio Web en Astro

## Exposiciones

En el portafolio, el catálogo está en `/expo` y cada presentación tiene un enlace directo como `/expo/bases-de-datos`. Estas rutas quedan fuera del menú y del sitemap. El área universitaria también admite un despliegue independiente.

1. Guarda el HTML autocontenido en `exposiciones/presentaciones/<slug>.html`, con un nombre en minúsculas y guiones como `sistemas-distribuidos.html`. Escribe el título en `<title>` y, opcionalmente, añade `<meta name="description" content="…">`.
2. Si tienes un PDF, guárdalo en `exposiciones/public/expo/<slug>.pdf`. El catálogo mostrará el botón de descarga automáticamente. Para enlazarlo desde las diapositivas, usa `/expo/<slug>.pdf`.
3. Ejecuta `pnpm dev:expo` y abre `http://localhost:4321/expo`. Tras subir los archivos a Git, el despliegue actualizará el catálogo y el enlace directo sin editar una lista de presentaciones.

En Vercel, conecta este repositorio a un proyecto independiente con **Root Directory** en `exposiciones` y deja habilitada la opción de usar archivos fuera del directorio raíz para compartir los estilos del portafolio. La configuración compila con `pnpm build:expo` y marca las respuestas de HTML y PDF con `noindex`. El sitio se puede abrir sin iniciar sesión desde su URL de producción.

## Laboratorio SQL

En el mismo sitio, abre `/tool/lab-sql` para practicar con la biblioteca de la exposición. Las herramientas usan el prefijo `/tool/`. Los ejercicios y los datos iniciales se definen en `exposiciones/src/library-sql.ts`. Cada consulta usa una copia en memoria que se descarta al terminar.

El laboratorio ejecuta SQLite en un Web Worker. Los archivos `sql-wasm-browser.js`, `sql-wasm-browser.wasm` y `LICENSE` de [sql.js 1.17.0](https://www.npmjs.com/package/sql.js/v/1.17.0) se sirven desde `exposiciones/public/vendor/sql.js/1.17.0/`.
