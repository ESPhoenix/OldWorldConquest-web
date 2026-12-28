import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const MANUAL_PROXY_LOADOUTS = {
  warlock: [
    ['Staff', 'weapon', '3 gc']
  ],
  'eshin-sorcerer': [
    ['Dagger', 'melee', 'First free; additional 2 gc'], ['Sword', 'melee', '10 gc'],
    ['Flail', 'melee', '15 gc'], ['Spear', 'melee', '10 gc'], ['Halberd', 'melee', '10 gc'],
    ['Weeping Blades', 'melee', '50 gc'], ['Fighting Claws', 'melee', '35 gc'],
    ['Sling', 'ranged', '2 gc'], ['Throwing Stars', 'ranged', '15 gc'],
    ['Blowpipe', 'ranged', '25 gc'], ['Warplock Pistol', 'ranged', '35 gc'],
    ['Light Armour', 'armour', '20 gc'], ['Buckler', 'armour', '5 gc'], ['Helmet', 'armour', '10 gc']
  ],
  magister: [
    ['Dagger', 'melee', 'First free; additional 2 gc'], ['Mace', 'melee', '3 gc'],
    ['Hammer', 'melee', '3 gc'], ['Axe', 'melee', '5 gc'], ['Sword', 'melee', '10 gc'],
    ['Double-handed weapon', 'melee', '15 gc'], ['Spear', 'melee', '10 gc'],
    ['Bow', 'ranged', '15 gc'], ['Short Bow', 'ranged', '10 gc'],
    ['Light Armour', 'armour', '20 gc'], ['Heavy Armour', 'armour', '50 gc'],
    ['Shield', 'armour', '5 gc'], ['Helmet', 'armour', '10 gc']
  ]
};
const MANUAL_PROFILE_LOADOUTS = {
  'lizardmen-0-1-kroxigor': [['Halberd','melee','10 gc']]
};
// Models whose weapons rule names a list the parser can't match, or takes only part of one.
const EQUIPMENT_SETS = {
  'ostlander-mercenaries-0-5-ruffians': { list:'Ruffian equipment list', without:['ranged'] },
  'gunnery-school-of-nuln-0-2-underclassmen': { list:'Gunnery School equipment lists' },
  'skaven-of-clan-pestilens-plague-novices': { list:'Henchmen' },
  'black-dwarfs-0-1-bull-centaur': { list:'Chaos Dwarf Equipment List', without:['ranged'] },
  'lustrian-reavers-0-1-conqueror': { list:'Hero Equipment List' },
  'lustrian-reavers-0-1-saurus-slayer': { list:'Hero Equipment List' },
  'lustrian-reavers-0-1-reaver-beastmaster': { list:'Hero Equipment List' },
  'lustrian-reavers-0-1-jungle-shadow': { list:'Hero Equipment List' },
  'lustrian-reavers-0-1-trapmaster': { list:'Hero Equipment List' },
  'mootlanders-0-3-halfling-thieves': { list:'Mootlander Equipment List' },
  'mootlanders-warriors': { list:'Mootlander Equipment List' },
  'mootlanders-scouts': { list:'Mootlander Equipment List' },
  'tileans-0-7-marksmen': { list:'Marksman equipment list' },
  'the-sons-of-hashut-0-3-blunderbuss-chaos-dwarfs': { list:'Blunderbusser equipment lists' },
  'mootlanders-0-1-master-chef': { list:'Master Chef List' },
  'the-restless-dead-1-liche': { list:'Restless Dead equipment lists', without:['melee','ranged','equipment'] },
  'the-restless-dead-zombies': { list:'' },
  'black-orcs-0-1-troll': { list:'' },
  'the-undead-ghouls': { list:'' },
  'the-undead-zombies': { list:'' },
  'witch-hunters-0-5-flagellants': { list:'Flagellant equipment list' },
  // Some rows are for heroes only, or for one city's mercenaries.
  'sisters-of-sigmar-sigmarite-sister': { list:'Sisters of sigmar equipment lists', without:['equipment'] },
  'sisters-of-sigmar-0-10-novices': { list:'Sisters of sigmar equipment lists', without:['equipment'] },
  ...Object.fromEntries(['reikland','middenheim','marienburg','ostermark'].flatMap(city => ['1-mercenary-captain','0-2-champions','0-2-youngbloods','warriors','0-5-swordsmen']
    .filter(model => city !== 'middenheim' || !/^[01]-/.test(model) || model === '0-5-swordsmen')
    .map(model => [`${city}-mercenaries-${model}`,{ list:'Mercenary equipment lists', without:['equipment'] }])))
};

const normalise = value => String(value || '').toLowerCase()
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  .replace(/[’']/g, '')
  .replace(/\bhenchmen\b/g, 'henchman')
  .replace(/\bheroes\b/g, 'hero')
  .replace(/\bmarksmen\b/g, 'marksman')
  .replace(/\bequipment lists\b/g, 'equipment list')
  .replace(/\s+/g, ' ').replace(/[^a-z0-9 ]/g, '').trim();

function cleanItemName(value) {
  return String(value || '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/<[^>]+>/g, '')
    .replace(/[*_`]/g, '').replace(/\^✏️?/g, '').trim();
}

function cleanCost(value) {
  return String(value || '').replace(/\[[^\]]+\]\([^)]+\)/g, '').replace(/<[^>]+>/g, '')
    .replace(/\^✏️?/g, '').replace(/\s+/g, ' ').trim();
}

function costBounds(label) {
  const text = String(label || '').toLowerCase();
  if (/free/.test(text) && !/\d/.test(text)) return { min:0, max:0, firstFree:true };
  const dice = text.match(/(\d+)\s*\+\s*(\d+)d(\d+)/i);
  if (dice) return { min:Number(dice[1]) + Number(dice[2]), max:Number(dice[1]) + Number(dice[2]) * Number(dice[3]) };
  const values = [...text.matchAll(/(?:\+\s*)?(\d+(?:\.\d+)?)\s*gc/g)].map(match => Number(match[1]));
  if (!values.length) return { min:null, max:null, firstFree:/first|1st/.test(text) && /free/.test(text) };
  const firstFree = /first|1st/.test(text) && /free/.test(text);
  return { min:Math.min(...values), max:Math.max(...values), firstFree };
}

function itemFromRow(cells, category, stats) {
  const footnoteMark = cells[0].match(/(\*{1,3})\s*$/)?.[1] || '';
  const name = cleanItemName(cells[0]);
  if (!name || /^(item|none|—|-)$/i.test(name)) return null;
  const costLabel = cleanCost(cells[1]);
  const price = costBounds(costLabel);
  const directStatsKey = Object.keys(stats).find(key => normalise(key) === normalise(name));
  const statsKey = directStatsKey || ({
    'hammer':'Hammer, Staff, Mace or Club', 'mace':'Hammer, Staff, Mace or Club',
    'club':'Hammer, Staff, Mace or Club', 'staff':'Hammer, Staff, Mace or Club',
    'warplock pistol':'Warplock Pistol', 'throwing stars':'Throwing Knives/Stars'
  })[name.toLowerCase()] || '';
  return {
    id:normalise(name).replace(/ /g, '-'), name, category, costLabel, footnoteMark,
    costMin:price.min, costMax:price.max, firstFree:price.firstFree,
    statsKey, sourceFile:'', equipmentGroup:''
  };
}

function parseEquipmentSections(markdown, stats) {
  const lines = markdown.split(/\r?\n/);
  const sections = [];
  for (let index = 0; index < lines.length; index++) {
    const heading = lines[index].match(/^(#{2,3})\s+(.+equipment\s+lists?\s*)$/i) || lines[index].match(/^(###)\s+(.+\slist|henchmen)\s*$/i);
    if (!heading) continue;
    const level = heading[1].length;
    let end = index + 1;
    while (end < lines.length) {
      const nextHeading = lines[end].match(/^(#{1,6})\s+/);
      if (nextHeading && nextHeading[1].length <= level) break;
      end++;
    }
    const items = [];
    let category = 'equipment';
    let equipmentGroup = '';
    let equipmentList = heading[2].trim();
    for (let row = index + 1; row < end; row++) {
      const subheading = lines[row].match(/^(#{1,6})\s+(.+)/);
      if (subheading && subheading[1].length > level) {
        const title = subheading[2];
        if (/equipment\s+lists?|\slist\s*$|^henchmen\s*$/i.test(title)) equipmentList = title;
        category = /hand.to.hand|close.combat/i.test(title) ? 'melee'
          : /missile|shooting/i.test(title) ? 'ranged'
            : /armou?r/i.test(title) ? 'armour' : 'equipment';
        equipmentGroup = title;
        continue;
      }
      if (subheading && subheading[1].length <= level) continue;
      const tableRow = lines[row].match(/^\|\s*(.*?)\s*\|\s*(.*?)\s*\|/);
      if (!tableRow || /^\s*:?-{2,}/.test(tableRow[1]) || /^item$/i.test(cleanItemName(tableRow[1]))) continue;
      const item = itemFromRow(tableRow.slice(1), category, stats);
      if (item) items.push({ ...item, equipmentGroup, equipmentList });
    }
    const footer = lines.slice(index + 1,end).join(' ');
    const footnotes = {};
    for (const match of footer.matchAll(/(\*{1,3})\s+\*?([^*<#\n]+?only)\.?\*?[.<\s]/gi)) footnotes[match[1]] = match[2].trim();
    items.forEach(item => { if (item.footnoteMark && footnotes[item.footnoteMark]) item.footnote = footnotes[item.footnoteMark]; });
    // A list's own table comes first; tables under a heading for another list belong to that list.
    const own = items.filter(item => item.equipmentList === heading[2].trim());
    if (items.length) sections.push({ name:heading[2].trim(), level, items:own.length ? own : items });
  }
  return sections;
}

function modelHeadingIndex(lines, modelName) {
  const target = normalise(modelName);
  const candidates = lines.map((line,index) => ({ line,index }))
    .filter(({line}) => /^#{2,4}\s+/.test(line) && !/equipment\s+lists?/i.test(line) && normalise(line).includes(target))
    .map(({line,index}) => {
      const title = normalise(line.replace(/^#{2,4}\s+/,''));
      const withoutCount = title.replace(/^\d+\s+/, '');
      return { index, score:withoutCount === target ? 10 : title.endsWith(target) ? 8 : 5 };
    }).sort((a,b) => b.score - a.score);
  return candidates[0]?.index ?? -1;
}

function modelSection(markdown, modelName) {
  const lines = markdown.split(/\r?\n/);
  const headingIndex = modelHeadingIndex(lines,modelName);
  if (headingIndex < 0) return '';
  let end = headingIndex + 1;
  while (end < lines.length && !/^#{1,3}\s+/.test(lines[end])) end++;
  return lines.slice(headingIndex, end).join('\n');
}

function modelRole(markdown, modelName) {
  const lines = markdown.split(/\r?\n/);
  const headingIndex = modelHeadingIndex(lines,modelName);
  let role = '';
  for (let index=0; index<headingIndex; index++) {
    if (/^##\s+heroes\s*$/i.test(lines[index])) role = 'hero';
    else if (/^##\s+henchmen\s*$/i.test(lines[index])) role = 'henchman';
  }
  return role;
}

function mentionedEquipmentSets(section, sets) {
  const text = normalise(section);
  const matches = sets.map(set => {
    const full = normalise(set.name);
    const base = full.replace(/ equipment list$/, '').replace(/ equipment$/, '');
    const exact = text.includes(full) || (base && text.includes(base));
    const tokens = base.split(' ').filter(word => word.length > 2 && !['of','the'].includes(word));
    const matchingTokens = tokens.filter(token => text.includes(token));
    const partial = tokens.length > 0 && matchingTokens.length >= Math.min(2,tokens.length) && /equipment list/.test(text);
    const score = exact ? 100 + set.level : partial ? 20 + set.level : 0;
    return { set, score };
  }).filter(match => match.score > 0).sort((a,b) => b.score - a.score);
  if (!matches.length) return [];
  const topScore = matches[0].score;
  return matches.filter(match => match.score === topScore).map(match => match.set);
}

function modelGearRecord({ model, warband, sourceFile, sourceUrl, markdown, stats, explicitPath = '' }) {
  if (!markdown) return { model, warband, sourceFile, sourceUrl, items:[], restrictions:'No Mordheim equipment list is included in the local source files.' };
  const section = modelSection(markdown, model);
  const sectionLines = section.split(/\r?\n/);
  const gearRule = sectionLines.find(line => /^\*\*(?:Weapons|Armour|Armor|Equipment)/i.test(line)) ||
    sectionLines.find(line => /(?:weapons|armour|armor|equipment)/i.test(line) && /chosen|equipped|weapon|none|never/i.test(line)) || '';
  const noGear = /(?:never use|carries no equipment|fight without|none\s*[.!])/i.test(gearRule);
  const sets = parseEquipmentSections(markdown, stats);
  let selectedSets = mentionedEquipmentSets(gearRule, sets);
  const role = modelRole(markdown,model);
  if (!selectedSets.length && /equipment list/i.test(normalise(gearRule))) {
    const lines = markdown.split(/\r?\n/);
    const headingIndex = modelHeadingIndex(lines,model);
    let role = '';
    for (let i=0;i<headingIndex;i++) if (/^##\s+heroes\s*$/i.test(lines[i])) role='hero'; else if (/^##\s+henchmen\s*$/i.test(lines[i])) role='henchman';
    if (role) selectedSets = sets.filter(set => normalise(set.name).includes(role));
    if (!selectedSets.length) {
      const target = normalise(model).replace(/\b(?:the|of)\b/g,' ').trim();
      selectedSets = sets.filter(set => target.split(' ').filter(word => word.length > 3).some(word => normalise(set.name).includes(word)));
    }
  }
  if (!selectedSets.length && sets.length === 1) selectedSets = sets;
  if (!selectedSets.length && /equipment list/i.test(gearRule)) {
    const modelName = normalise(model);
    selectedSets = sets.filter(set => normalise(set.name).split(' ').some(token => token.length > 3 && modelName.includes(token)));
  }
  let items = noGear ? [] : selectedSets.flatMap(set => set.items);
  const ruleText = normalise(gearRule);
  items = items.filter(item => {
    const group = normalise(item.equipmentGroup);
    const missileMatch = group.match(/^(.+?) missile weapons?$/);
    if (missileMatch && missileMatch[1] && !ruleText.includes('missile')) return false;
    if (missileMatch && missileMatch[1] && !ruleText.includes(missileMatch[1])) return false;
    if (/non missile/.test(ruleText) && item.category === 'ranged') return false;
    if (/non armour/.test(ruleText) && item.category === 'armour') return false;
    if (/may not wear armour|never (?:wear|use) (?:any )?armour|cannot wear armour/i.test(gearRule) && item.category === 'armour') return false;
    const sublist = normalise(item.equipmentList);
    if (sublist.includes('hobgoblin') && !normalise(model).includes('hobgoblin') && !normalise(gearRule).includes('hobgoblin')) return false;
    if (sublist.includes('blunderbusser') && !normalise(model).includes('blunderbuss') && !normalise(gearRule).includes('blunderbuss')) return false;
    const footnote = normalise(item.footnote);
    const modelName = normalise(model);
    if (footnote.includes('heroes only') && role !== 'hero') return false;
    if (footnote.includes('heroes and corsairs only') && role !== 'hero' && !modelName.includes('corsair')) return false;
    if (/^\w+ only$/.test(footnote)) {
      const restrictedModel = footnote.replace(/ only$/,'');
      if (!modelName.includes(restrictedModel)) return false;
    }
    return true;
  });
  const armourForbidden = /may not wear armour|never (?:wear|use) (?:any )?(?:armour|armor)|cannot wear armour/i.test(gearRule);
  if (armourForbidden) items = items.filter(item => item.category !== 'armour');
  const distinct = new Map(items.map(item => [`${item.category}:${normalise(item.name)}`, item]));
  return {
    model, warband, sourceFile, sourceUrl, equipmentSets:selectedSets.map(set => set.name),
    items:[...distinct.values()].map(item => ({ ...item, sourceFile })),
    restrictions:[armourForbidden ? 'This model may not wear armour.' : '', /non missile, non armour/i.test(gearRule) ? 'This model may only choose non-missile weapons and non-armour gear.' : '', /cannot cast spells if wearing|may not cast spells if wearing/i.test(gearRule) ? 'Armour prevents this Mordheim model from casting spells.' : ''].filter(Boolean).join(' '),
    note:!items.length && !noGear ? 'No matching equipment table could be resolved from the local Mordheim source.' : ''
  };
}

function manualProxyRecord(id, proxy, stats) {
  const items = (MANUAL_PROXY_LOADOUTS[id] || []).map(([name,category,costLabel]) => {
    const price = costBounds(costLabel);
    const statsKey = stats[name] ? name : ({ staff:'Hammer, Staff, Mace or Club', 'throwing stars':'Throwing Knives/Stars', hammer:'Hammer, Staff, Mace or Club', mace:'Hammer, Staff, Mace or Club' })[name.toLowerCase()] || '';
    return { id:normalise(name).replace(/ /g,'-'), name, category, costLabel, costMin:price.min, costMax:price.max, firstFree:price.firstFree, statsKey, sourceFile:proxy.sourcePath || '' };
  });
  return {
    model:proxy.model, warband:proxy.warband, sourceFile:proxy.sourcePath || '', sourceUrl:proxy.sourceUrl || '',
    items, restrictions:'', note:items.length ? '' : 'No equipment list is included in the local Mordheim source files.'
  };
}

export async function buildMordheimLoadoutCatalog(root, output) {
  const [statsData, wizardMappings, itemMap] = await Promise.all([
    readFile(resolve(root, 'Mord-World/champion-mordheim-stats.json'), 'utf8').then(JSON.parse),
    readFile(resolve(root, 'Mord-World/lowhammer-wizard-mappings.json'), 'utf8').then(JSON.parse),
    readFile(resolve(root, 'Mord-World/old-world-mordheim-equivalents.json'), 'utf8').then(JSON.parse)
  ]);
  const itemStats = itemMap.mordheimEquipmentStats || {};
  const profiles = {};
  for (const [id, profile] of Object.entries(statsData.profiles || {})) {
    const sourceFile = profile.sourceFile ? `Mordheimer_Scraped/warbands/${profile.sourceFile}` : '';
    let markdown = '';
    if (sourceFile) {
      try { markdown = await readFile(resolve(root, sourceFile), 'utf8'); } catch {}
    }
    const parsed = modelGearRecord({ model:profile.matchedModel, warband:profile.warband, sourceFile, sourceUrl:profile.sourceUrl || '', markdown, stats:itemStats });
    if (EQUIPMENT_SETS[id]) {
      const { list, without = [] } = EQUIPMENT_SETS[id];
      const sets = parseEquipmentSections(markdown, itemStats).filter(set => set.name === list);
      if (list && !sets.length) throw new Error(`${id}: no equipment list called “${list}” in ${sourceFile}`);
      const items = new Map(sets.flatMap(set => set.items).filter(item => !without.includes(item.category)).map(item => [`${item.category}:${normalise(item.name)}`, { ...item, sourceFile }]));
      Object.assign(parsed, { equipmentSets:sets.map(set => set.name), items:[...items.values()], note:'' });
    }
    if (!parsed.items.length && MANUAL_PROFILE_LOADOUTS[id]) {
      parsed.items = MANUAL_PROFILE_LOADOUTS[id].map(([name,category,costLabel]) => {
        const item = itemFromRow([name,costLabel],category,itemStats);
        return { ...item, sourceFile };
      });
      parsed.equipmentSets = ['fixed Mordheim equipment'];
      parsed.note = 'This model has fixed equipment listed in its Mordheim profile.';
    }
    profiles[id] = parsed;
  }
  const proxies = {};
  for (const [id, proxy] of Object.entries(wizardMappings.proxies || {})) {
    let sourceFile = String(proxy.sourcePath || '').split('#')[0];
    if (sourceFile.startsWith('Mordheimer_Scraped/')) sourceFile = sourceFile.slice('Mordheimer_Scraped/'.length);
    if (sourceFile && !sourceFile.startsWith('Mordheimer_Scraped/')) sourceFile = `Mordheimer_Scraped/${sourceFile}`;
    let markdown = '';
    if (sourceFile) {
      try { markdown = await readFile(resolve(root, sourceFile), 'utf8'); } catch {}
    }
    const parsed = markdown ? modelGearRecord({ model:proxy.model, warband:proxy.warband, sourceFile, sourceUrl:proxy.sourceUrl || '', markdown, stats:itemStats }) : null;
    proxies[id] = parsed?.items?.length ? parsed : manualProxyRecord(id, proxy, itemStats);
  }
  const catalog = {
    description:'Mordheim model equipment lists generated from the cited warband rules. Each editor only offers items listed for that model or its equipment group.',
    profiles, proxies
  };
  const target = resolve(output, 'Mord-World/mordheim-loadout-catalog.json');
  await mkdir(dirname(target), { recursive:true });
  await writeFile(target, `${JSON.stringify(catalog, null, 2)}\n`);
}
