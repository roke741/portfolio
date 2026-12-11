import { readFileSync } from 'node:fs';
import type { APIRoute } from 'astro';

export const GET: APIRoute = () =>
  new Response(readFileSync('exposiciones/public/sql-worker.js', 'utf8'), {
    headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
  });
