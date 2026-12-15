// Builds Mord-World/sample-rosters.json from the public-list fixtures in test_rosters/.
// Each fixture's own Core and Special catalogue picks become the pool the app uses to
// assemble a 500-point Low-Hammer sample roster for that faction.
//
// Usage: node scripts/build-sample-rosters.mjs

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const dir = resolve(root, 'test_rosters');
const files = (await readdir(dir)).filter(name => name.endsWith('.md') && name !== 'README.md').sort();
const samples = [];
for (const file of files) {
  const army = file.replace(/\.md$/, '');
  const text = await readFile(resolve(dir, file), 'utf8');
  const faction = text.match(/^#\s+(.+?)\s+—/m)?.[1]?.trim() || army;
  const event = text.match(/\*\*Event:\*\*\s*\[([^\]]+)\]/)?.[1]?.trim() || '';
  const placing = text.match(/\*\*Player \/ placing:\*\*\s*[^—]*—\s*(.+)$/m)?.[1]?.trim() || '';
  const units = [];
  for (const [, entry, profile] of text.matchAll(/^\|\s*([^|]+?)\s*\|\s*\d+\s*\|[^|]*\|\s*`([^`]+)`\s*\|/gm)) {
    const [profileArmy, rest] = profile.split('/');
    const [category, id] = (rest || '').split(':');
    if (profileArmy !== army || !['core', 'special'].includes(category)) continue;
    if (!units.some(unit => unit.id === id && unit.category === category)) units.push({ category, id, entry });
  }
  samples.push({ army, faction, event, placing, units });
}
await writeFile(resolve(root, 'Mord-World/sample-rosters.json'), `${JSON.stringify({
  description: 'Low-Hammer sample rosters drawn from the Core and Special picks of the public lists in test_rosters/.',
  samples
}, null, 2)}\n`);
console.log(samples.map(sample => `${sample.faction}: ${sample.units.map(unit => `${unit.category}:${unit.id}`).join(', ')}`).join('\n'));
