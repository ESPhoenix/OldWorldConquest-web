// Builds Mord-World/old-world-spells.json from the Warhammer: The Old World Online
// Rules Index (tow.whfb.app), using the spell links in Old World Builder's rules index.
//
// Stores game data only: lore, spell level, type, casting value, range, page
// reference and the rules each spell links to. Flavour and effect text are not
// stored; the app loads them from the rules index on demand and caches them in
// the browser.
//
// Usage: NODE_USE_ENV_PROXY=1 node scripts/scrape-spells.mjs   (proxy flag only if needed)

import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const BASE = 'https://tow.whfb.app';
const rulesIndex = JSON.parse(await readFile(resolve(root, 'old-world-builder/src/components/rules-index/rules-index-export.json'), 'utf8'));
const owbLores = JSON.parse(await readFile(resolve(root, 'old-world-builder/src/assets/lores-of-magic-with-spells.json'), 'utf8'));

const normalize = value => String(value || '').toLowerCase()
  .replace(/\s*\((?:or )?[^)]*\)\s*/g, ' ').replace(/[’'`]/g, '').replace(/[-_]+/g, ' ')
  .replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const decode = text => String(text)
  .replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/<!-- -->/g, '').replace(/\s+/g, ' ').trim();

// Which OWB lores list each spell (by normalized name).
const loresBySpell = {};
for (const [lore, spells] of Object.entries(owbLores)) {
  for (const [spellId, info] of Object.entries(spells)) {
    (loresBySpell[normalize(spellId)] ||= []).push({ lore, index: info.index, owbId: spellId });
  }
}

function parseSpell(html) {
  const field = label => {
    const match = html.match(new RegExp(`<b>${label}</b></p></td><td[^>]*><p>([\\s\\S]*?)</p></td>`, 'i'));
    return match ? decode(match[1]) : '';
  };
  const main = html.slice(html.indexOf('<div class="spell"'), html.indexOf('<div class="cross-reference"'));
  const effectBlock = main.slice(main.indexOf('</table>'));
  const rules = [...new Set([...effectBlock.matchAll(/<a href="\/([^"]+)">([\s\S]*?)<\/a>/g)].map(match => decode(match[2])).filter(Boolean))];
  const breadcrumb = html.match(/<li class="breadcrumb-link"><a href="\/([^"]+)">([\s\S]*?)<\/a><\/li>/);
  const page = html.match(/<li class="page-reference">([\s\S]*?)<\/li>/);
  const updated = html.match(/<li class="update-timestamp">Last update: <!-- -->([\s\S]*?)<\/li>/);
  return {
    name: decode(html.match(/<span id="page-title">([\s\S]*?)<\/span>/)?.[1] || ''),
    lore: breadcrumb ? decode(breadcrumb[2]) : '',
    loreUrl: breadcrumb ? breadcrumb[1] : '',
    level: decode(html.match(/<span class="spell__name">([\s\S]*?)<\/span>/)?.[1] || '').replace(/^Spell\s+/i, ''),
    type: field('Type'),
    castingValue: field('Casting Value'),
    range: field('Range'),
    rules,
    pageReference: page ? decode(page[1]) : '',
    sourceUpdated: updated ? decode(updated[1]) : ''
  };
}

async function load(path) {
  const response = await fetch(`${BASE}/${path}?minimal=true`, { headers: { 'user-agent': 'low-hammer-spell-index/1.0 (fan project)' } });
  if (!response.ok) return null;
  const html = await response.text();
  return /<span id="page-title">404/.test(html) ? null : html;
}
const entries = Object.entries(rulesIndex).filter(([, value]) => String(value.url || '').startsWith('spell/'));
const spells = {};
const failures = [];
for (const [key, entry] of entries) {
  try {
    let path = entry.url, html = await load(path);
    if (!html && /-renegade$/.test(path)) { path = path.replace(/-renegade$/, ''); html = await load(path); }
    if (!html) throw new Error('page not found');
    const spell = parseSpell(html);
    spells[key] = { ...spell, name: spell.name || key, url: path, page: entry.page || spell.pageReference, owbLores: loresBySpell[normalize(key)] || [] };
    process.stdout.write('.');
  } catch (error) {
    failures.push(`${key}: ${error.message}`);
    process.stdout.write('x');
  }
  await new Promise(done => setTimeout(done, 250));
}
const ordered = Object.fromEntries(Object.entries(spells).sort(([, a], [, b]) => a.lore.localeCompare(b.lore) || a.level.localeCompare(b.level, 'en', { numeric: true }) || a.name.localeCompare(b.name)));
await writeFile(resolve(root, 'Mord-World/old-world-spells.json'), `${JSON.stringify({
  description: 'Old World spell data (game facts only) from the Warhammer: The Old World Online Rules Index. Flavour and effect text are loaded from the rules index at runtime.',
  source: BASE,
  generatedAt: new Date().toISOString().slice(0, 10),
  count: Object.keys(ordered).length,
  spells: ordered
}, null, 2)}\n`);
console.log(`\n${Object.keys(ordered).length} spells written${failures.length ? `; ${failures.length} failed:\n${failures.join('\n')}` : ''}`);
