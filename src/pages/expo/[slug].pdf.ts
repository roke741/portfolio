// PDF de cada exposición (jhordie.me/expo/<slug>.pdf), leído de exposiciones/public/expo
// para no duplicar el archivo en el repositorio.
import { readFileSync } from 'node:fs';
import type { APIRoute, GetStaticPaths } from 'astro';
import { expos } from '../../../exposiciones/src/expos';

export const getStaticPaths = (() => expos
  .filter(({ pdfUrl }) => pdfUrl)
  .map(({ slug }) => ({ params: { slug } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) =>
  new Response(readFileSync(`exposiciones/public/expo/${params.slug}.pdf`), {
    headers: { 'Content-Type': 'application/pdf' },
  });
