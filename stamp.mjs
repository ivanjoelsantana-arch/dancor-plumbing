// stamp.mjs — stamps site.config.mjs onto the engine -> dist/<slug>/index.html
import config from './site.config.mjs';
import { page as spine } from './templates/spine.mjs';
import { page as cursor } from './templates/cursor.mjs';
import { page as dancor } from './templates/dancor.mjs';
import { mkdirSync, writeFileSync, copyFileSync, readdirSync, existsSync } from 'node:fs';
const c = { ...config, img: true };
const out = `dist/${c.slug}`;
mkdirSync(out, { recursive: true });
const tpl = c.template === 'dancor' ? dancor : (c.style === 'C' ? cursor : spine);
writeFileSync(`${out}/index.html`, tpl(c));
// engine lives INSIDE the site folder so dist/<slug>/ is fully self-contained and deploys as-is
mkdirSync(`${out}/_shared`, { recursive: true });
copyFileSync('engine/premium2.css', `${out}/_shared/premium2.css`);
copyFileSync('engine/premium2.js', `${out}/_shared/premium2.js`);
// custom templates ship their own layer + real photography from work/<slug>/img
if (c.template) {
  for (const f of ['site.css', 'site.js']) copyFileSync(`templates/${c.template}/${f}`, `${out}/${f}`);
  const src = `work/${c.slug}/img`;
  if (existsSync(src)) { mkdirSync(`${out}/assets`, { recursive: true }); for (const f of readdirSync(src)) copyFileSync(`${src}/${f}`, `${out}/assets/${f}`); }
}
console.log(`stamped ${out}/index.html`);
