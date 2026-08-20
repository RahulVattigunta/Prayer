/**
 * Folds the Vite build down to one self-contained HTML file.
 *
 * Produces two flavours from the same build:
 *   dist/card-standalone.html  a complete page you can open or email
 *   dist/card-embed.html       the same content without the
 *                              <html>/<head>/<body> wrapper, for hosts
 *                              that supply their own document skeleton
 *
 * Nothing is fetched at runtime except the Google Fonts stylesheet, so
 * either file works from a file:// URL or any static host.
 */

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';

const html = readFileSync(join(DIST, 'index.html'), 'utf8');
const assets = readdirSync(join(DIST, 'assets'));

const read = (suffix) => {
  const file = assets.find((name) => name.endsWith(suffix));
  if (!file) throw new Error(`No ${suffix} asset found in ${DIST}/assets`);
  return readFileSync(join(DIST, 'assets', file), 'utf8');
};

const css = read('.css');
const js = read('.js');

// A closing tag inside the bundle would end the <script> element early.
const safeJs = js.replaceAll('</script>', '<\\/script>');

let out = html
  .replace(/<script\b[^>]*\bsrc="[^"]*"[^>]*><\/script>/, `<script type="module">${safeJs}</script>`)
  .replace(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="[^"]*\.css"[^>]*>/, `<style>${css}</style>`);

if (out.includes('src="') && /<script\b[^>]*\bsrc=/.test(out)) {
  throw new Error('A script tag was left un-inlined — check the build output.');
}

writeFileSync(join(DIST, 'card-standalone.html'), out);

// The embed flavour: title + head bits + body contents, no page skeleton.
// Vite hoists the module script into <head>, so it has to be pulled out
// explicitly — taking only the <body> would ship a card with no behaviour.
const title = out.match(/<title>[\s\S]*?<\/title>/)?.[0] ?? '';
const script = out.match(/<script\b[^>]*type="module"[^>]*>[\s\S]*?<\/script>/)?.[0] ?? '';
if (!script) throw new Error('No inline module script found for the embed build.');
// keep every font link, not just the first — the preconnects come before
// the stylesheet, and matching only one would drop the faces entirely
const fonts = (out.match(/<link\b[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>/g) ?? []).join('\n');
const style = out.match(/<style>[\s\S]*?<\/style>/)?.[0] ?? '';
const body = out.match(/<body>([\s\S]*)<\/body>/)?.[1] ?? '';

writeFileSync(join(DIST, 'card-embed.html'), [title, fonts, style, body, script].join('\n'));

const kb = (s) => `${(Buffer.byteLength(s) / 1024).toFixed(1)} kB`;
console.log(`dist/card-standalone.html  ${kb(out)}`);
console.log(`dist/card-embed.html       ${kb([title, fonts, style, body, script].join('\n'))}`);
