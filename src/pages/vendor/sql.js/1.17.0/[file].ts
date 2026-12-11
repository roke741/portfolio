import { readFileSync } from 'node:fs';
import type { APIRoute, GetStaticPaths } from 'astro';

const directory = 'exposiciones/public/vendor/sql.js/1.17.0';
const assets = {
  'sql-wasm-browser.js': 'text/javascript; charset=utf-8',
  'sql-wasm-browser.wasm': 'application/wasm',
  LICENSE: 'text/plain; charset=utf-8',
};

export const getStaticPaths = (() => Object.entries(assets).map(([file, contentType]) => ({
  params: { file },
  props: { contentType },
}))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params, props }) =>
  new Response(readFileSync(`${directory}/${params.file}`), {
    headers: { 'Content-Type': props.contentType },
  });
