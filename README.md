# Portafolio Web en Astro

## Exposiciones universitarias

La página `/uni` reúne las presentaciones disponibles. Cada una se abre directamente en `/expo/<slug>`.

1. Guarda la presentación autocontenida en `src/content/expos/<slug>.html`.
2. Impresión en Chrome → Guardar como PDF. Activa los gráficos de fondo y desactiva los encabezados y pies del navegador. Guarda el archivo en `public/expo/<slug>.pdf`.
3. Importa el HTML con `?raw` y registra el título, la descripción y el slug en `src/data/expos.ts`.
4. Comprueba ambas rutas con `pnpm dev` y ejecuta `pnpm build` antes de publicar.
