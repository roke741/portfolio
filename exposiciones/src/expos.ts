import { existsSync } from 'node:fs';
import { basename } from 'node:path';
import { defaultTreeAdapter as tree, parse } from 'parse5';

const decks = import.meta.glob<string>('../presentaciones/*.html', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export const expos = Object.entries(decks).map(([path, html]) => {
  const slug = basename(path, '.html');
  const root = parse(html).childNodes.find(tree.isElementNode);
  const head = root?.childNodes.filter(tree.isElementNode).find(node => node.tagName === 'head');
  const metadata = head?.childNodes.filter(tree.isElementNode) ?? [];
  const titleNode = metadata.find(node => node.tagName === 'title');
  const title = titleNode?.childNodes.filter(tree.isTextNode).map(node => node.value).join('').trim()
    || slug.replaceAll('-', ' ');
  const descriptionTag = metadata.find(node => node.tagName === 'meta'
    && node.attrs.some(attr => attr.name === 'name' && attr.value.toLowerCase() === 'description'));
  const description = descriptionTag?.attrs.find(attr => attr.name === 'content')?.value.trim();
  const pdfUrl = existsSync(`exposiciones/public/expo/${slug}.pdf`) ? `/expo/${slug}.pdf` : undefined;

  return { slug, title, description, pdfUrl, html };
}).sort((a, b) => a.title.localeCompare(b.title, 'es'));
