/* Turns the rough outlines in campaign-map-sources.mjs into Mord-World/campaign-maps.json: SVG paths with shared borders, neighbours, labels and icon positions. */
import { readFile, writeFile } from 'node:fs/promises';
import { LOCATION_TYPES, MAPS } from './campaign-map-sources.mjs';

const CELL = 2, WIDTH = 1000, BEYOND = -1, SEA = -2;
const fmt = value => String(Math.round(value * 10) / 10);

function random(seed) {
  let state = seed >>> 0;
  return () => { state = (state + 0x6D2B79F5) >>> 0; let t = state; t = Math.imul(t ^ (t >>> 15),t | 1); t ^= t + Math.imul(t ^ (t >>> 7),t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function noiseField(seed) {
  const hash = (x,y) => { let h = Math.imul(x,374761393) ^ Math.imul(y,668265263) ^ Math.imul(seed,1274126177); h = Math.imul(h ^ (h >>> 13),1274126177); return ((h ^ (h >>> 16)) >>> 0) / 2147483648 - 1; };
  const smooth = t => t * t * (3 - 2 * t);
  const sample = (x,y) => { const xi = Math.floor(x), yi = Math.floor(y), u = smooth(x - xi), v = smooth(y - yi); return (hash(xi,yi) * (1 - u) + hash(xi + 1,yi) * u) * (1 - v) + (hash(xi,yi + 1) * (1 - u) + hash(xi + 1,yi + 1) * u) * v; };
  return (x,y) => sample(x / 70,y / 70) * 0.6 + sample(x / 28,y / 28) * 0.28 + sample(x / 11,y / 11) * 0.12;
}
function inside(polygon,x,y) {
  let hit = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi,yi] = polygon[i], [xj,yj] = polygon[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

function labelGrid(map) {
  const columns = WIDTH / CELL, rows = Math.ceil(map.height / CELL);
  const grid = new Int8Array(columns * rows);
  const warpX = noiseField(map.seed), warpY = noiseField(map.seed + 1000);
  for (let row = 0; row < rows; row++) for (let column = 0; column < columns; column++) {
    const x = (column + 0.5) * CELL, y = (row + 0.5) * CELL;
    const wx = x + warpX(x,y) * 34, wy = y + warpY(x,y) * 34;
    let label = map.sea.some(polygon => inside(polygon,wx,wy)) ? SEA : BEYOND;
    if ((map.water || []).some(polygon => inside(polygon,wx,wy))) label = SEA;
    else if (map.land.some(polygon => inside(polygon,wx,wy))) {
      let best = Infinity;
      map.regions.forEach((region,index) => region.seeds.forEach(([sx,sy]) => {
        const distance = (wx - sx) ** 2 + (wy - sy) ** 2;
        if (distance < best) { best = distance; label = index; }
      }));
    }
    grid[row * columns + column] = label;
  }
  return absorbFragments({ grid, columns, rows });
}
/* Every region should be one connected piece: hand detached scraps to whichever label surrounds them. */
function absorbFragments(field) {
  const { grid, columns, rows } = field;
  const seen = new Int32Array(grid.length).fill(-1), pieces = [];
  for (let start = 0; start < grid.length; start++) {
    if (seen[start] >= 0) continue;
    const label = grid[start], cells = [start], borders = new Map();
    seen[start] = pieces.length;
    for (let head = 0; head < cells.length; head++) {
      const cell = cells[head], column = cell % columns;
      for (const next of [column ? cell - 1 : -1,column < columns - 1 ? cell + 1 : -1,cell - columns,cell + columns]) {
        if (next < 0 || next >= grid.length) continue;
        if (grid[next] !== label) borders.set(grid[next],(borders.get(grid[next]) || 0) + 1);
        else if (seen[next] < 0) { seen[next] = pieces.length; cells.push(next); }
      }
    }
    pieces.push({ label, cells, borders });
  }
  const largest = new Map();
  for (const piece of pieces) if (piece.cells.length > (largest.get(piece.label)?.cells.length || 0)) largest.set(piece.label,piece);
  for (const piece of pieces) {
    if (piece.label >= 0 ? piece === largest.get(piece.label) : piece.cells.length > 600) continue;
    const [target] = [...piece.borders].sort((a,b) => b[1] - a[1])[0] || [];
    if (target !== undefined) for (const cell of piece.cells) grid[cell] = target;
  }
  return field;
}

function simplify(points,tolerance) {
  if (points.length < 3) return points;
  const [ax,ay] = points[0], [bx,by] = points[points.length - 1], length = Math.hypot(bx - ax,by - ay);
  let worst = 0, split = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const [x,y] = points[i];
    const distance = length ? Math.abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / length : Math.hypot(x - ax,y - ay);
    if (distance > worst) { worst = distance; split = i; }
  }
  return worst <= tolerance ? [points[0],points[points.length - 1]] : [...simplify(points.slice(0,split + 1),tolerance).slice(0,-1),...simplify(points.slice(split),tolerance)];
}
function chaikin(points) {
  if (points.length < 3) return points;
  const result = [points[0]];
  for (let i = 0; i < points.length - 1; i++) {
    const [ax,ay] = points[i], [bx,by] = points[i + 1];
    if (i) result.push([ax * 0.75 + bx * 0.25,ay * 0.75 + by * 0.25]);
    if (i < points.length - 2) result.push([ax * 0.25 + bx * 0.75,ay * 0.25 + by * 0.75]);
  }
  return [...result,points[points.length - 1]];
}
/* Borders are cut into arcs at the corners where three labels meet, and each arc is smoothed once, so neighbours fit exactly. */
function tracer({ grid, columns, rows }) {
  const at = (column,row) => column < 0 || row < 0 || column >= columns || row >= rows ? null : grid[row * columns + column];
  const isNode = (column,row) => {
    if ((column === 0 || column === columns) && (row === 0 || row === rows)) return true;
    const around = [at(column - 1,row - 1),at(column,row - 1),at(column - 1,row),at(column,row)];
    return new Set(around).size > 2 || (around[0] === around[3] && around[1] === around[2] && around[0] !== around[1]);
  };
  const arcs = new Map();
  const smoothArc = corners => {
    const key = point => point.join(',');
    const closed = key(corners[0]) === key(corners[corners.length - 1]);
    let canonical = corners, reversed = false;
    if (!closed && key(corners[0]) > key(corners[corners.length - 1])) { canonical = [...corners].reverse(); reversed = true; }
    else if (closed && key(corners[1]) > key(corners[corners.length - 2])) { canonical = [...corners].reverse(); reversed = true; }
    const id = `${key(canonical[0])}|${key(canonical[1])}|${key(canonical[canonical.length - 1])}`;
    if (!arcs.has(id)) {
      const points = canonical.map(([x,y]) => [x * CELL,y * CELL]);
      const middle = Math.floor(points.length / 2);
      const slim = closed ? [...simplify(points.slice(0,middle + 1),1.7).slice(0,-1),...simplify(points.slice(middle),1.7)] : simplify(points,1.7);
      arcs.set(id,chaikin(slim));
    }
    return reversed ? [...arcs.get(id)].reverse() : arcs.get(id);
  };
  return label => {
    const outgoing = new Map();
    const add = (from,to) => { const key = from.join(','); if (!outgoing.has(key)) outgoing.set(key,[]); outgoing.get(key).push({ from, to }); };
    for (let row = 0; row < rows; row++) for (let column = 0; column < columns; column++) {
      if (at(column,row) !== label) continue;
      if (at(column,row - 1) !== label) add([column,row],[column + 1,row]);
      if (at(column + 1,row) !== label) add([column + 1,row],[column + 1,row + 1]);
      if (at(column,row + 1) !== label) add([column + 1,row + 1],[column,row + 1]);
      if (at(column - 1,row) !== label) add([column,row + 1],[column,row]);
    }
    let path = '';
    for (const first of [...outgoing.values()].map(list => list[0])) {
      if (!outgoing.get(first.from.join(','))?.includes(first)) continue;
      const ring = [];
      let edge = first;
      while (edge) {
        const list = outgoing.get(edge.from.join(','));
        list.splice(list.indexOf(edge),1);
        ring.push(edge.from);
        const next = outgoing.get(edge.to.join(',')) || [];
        // Where two corners touch diagonally, turn right so each ring stays simple.
        const [dx,dy] = [edge.to[0] - edge.from[0],edge.to[1] - edge.from[1]];
        edge = next.find(item => item.to[0] - item.from[0] === -dy && item.to[1] - item.from[1] === dx) || next[0];
      }
      const node = ring.findIndex(([column,row]) => isNode(column,row));
      let start = node;
      if (node < 0) start = ring.reduce((best,point,index) => point.join(',') < ring[best].join(',') ? index : best,0);
      const turned = [...ring.slice(start),...ring.slice(0,start),ring[start]];
      const points = [];
      for (let from = 0, to = 1; to < turned.length; to++) {
        if (to < turned.length - 1 && !isNode(...turned[to])) continue;
        points.push(...smoothArc(turned.slice(from,to + 1)).slice(0,-1));
        from = to;
      }
      path += `M${points.map(([x,y]) => `${fmt(x)} ${fmt(y)}`).join('L')}Z`;
    }
    return path;
  };
}

/* Chamfer distance from each cell to the nearest cell for which `blocked` holds. */
function distanceField({ grid, columns, rows },blocked,edgeBlocks = true) {
  const distance = new Float32Array(grid.length);
  for (let i = 0; i < grid.length; i++) distance[i] = blocked(grid[i]) ? 0 : 1e6;
  const pass = (order,offsets) => { for (const i of order) { const column = i % columns, row = (i - column) / columns; for (const [dx,dy,cost] of offsets) { const c = column + dx, r = row + dy; const value = c < 0 || r < 0 || c >= columns || r >= rows ? (edgeBlocks ? cost : 1e6) : distance[r * columns + c] + cost; if (value < distance[i]) distance[i] = value; } } };
  const forward = Array.from(grid,(_,i) => i);
  pass(forward,[[-1,0,1],[0,-1,1],[-1,-1,1.41],[1,-1,1.41]]);
  pass(forward.reverse(),[[1,0,1],[0,1,1],[1,1,1.41],[-1,1,1.41]]);
  return distance.map(value => value * CELL);
}

function labelLines(name) {
  if (name.length <= 11) return [name];
  const words = name.split(' ');
  let best = [name], width = Infinity;
  for (let cut = 1; cut < words.length; cut++) {
    const lines = [words.slice(0,cut).join(' '),words.slice(cut).join(' ')], longest = Math.max(...lines.map(line => line.length));
    if (longest <= width) { width = longest; best = lines; }
  }
  return best;
}

/* The name as it reads mid-sentence: "the Forest of Châlons", but plain "Reikland". */
const prose = ({ name, article }) => article ? `the ${name}` : name.replace(/^The /,'the ');

function buildMap(map) {
  const field = labelGrid(map), { grid, columns, rows } = field;
  const trace = tracer(field), seaDistance = distanceField(field,label => label === SEA,false);
  const shared = map.regions.map(() => new Map());
  for (let i = 0; i < grid.length; i++) for (const j of [i % columns < columns - 1 ? i + 1 : -1,i + columns]) {
    if (j < 0 || j >= grid.length || grid[i] === grid[j] || grid[i] < 0 || grid[j] < 0) continue;
    shared[grid[i]].set(grid[j],(shared[grid[i]].get(grid[j]) || 0) + 1);
    shared[grid[j]].set(grid[i],(shared[grid[j]].get(grid[i]) || 0) + 1);
  }
  const rand = random(map.seed);
  const regions = map.regions.map((region,index) => {
    const clearance = distanceField(field,label => label !== index);
    const cells = [];
    for (let i = 0; i < grid.length; i += 2) if (grid[i] === index) cells.push({ x:(i % columns + 0.5) * CELL, y:(Math.floor(i / columns) + 0.5) * CELL, room:clearance[i], sea:seaDistance[i] });
    if (!cells.length) throw new Error(`${map.id}/${region.id} has no land.`);
    const lines = labelLines(region.name), halfWidth = Math.max(...lines.map(line => line.length)) * 5.4, halfHeight = lines.length * 9;
    const own = (x,y) => { const c = Math.floor(x / CELL), r = Math.floor(y / CELL); return c >= 0 && r >= 0 && c < columns && r < rows && grid[r * columns + c] === index; };
    const mean = cells.reduce((sum,cell) => [sum[0] + cell.x / cells.length,sum[1] + cell.y / cells.length],[0,0]);
    let label = cells[0], bestScore = -Infinity;
    for (const cell of cells) {
      const fits = [-1,-0.5,0.5,1].reduce((sum,step) => sum + (own(cell.x + step * halfWidth,cell.y - halfHeight) ? 1 : 0) + (own(cell.x + step * halfWidth,cell.y + halfHeight) ? 1 : 0),0);
      const score = fits * 60 + Math.min(cell.room,30) - Math.hypot(cell.x - mean[0],cell.y - mean[1]) * 0.6;
      if (score > bestScore) { bestScore = score; label = cell; }
    }
    const placed = [];
    const labelGap = (x,y) => Math.hypot(Math.max(0,Math.abs(x - label.x) - halfWidth),Math.max(0,Math.abs(y - label.y) - halfHeight));
    // Ports settle first so that they get the shoreline.
    const order = region.locations.map((entry,position) => ({ position, type:entry.split('|')[0], name:entry.split('|')[1] })).sort((a,b) => (b.type === 'port') - (a.type === 'port'));
    for (const location of order) {
      if (!LOCATION_TYPES[location.type]) throw new Error(`${region.id}: unknown location type ${location.type}`);
      let best = null, top = -Infinity;
      for (const cell of cells) {
        if (cell.room < 15) continue;
        const gap = Math.min(labelGap(cell.x,cell.y) - 15,...placed.map(item => (Math.hypot(item.x - cell.x,item.y - cell.y) - 30) * 0.8));
        const score = Math.min(gap,38) + Math.min(cell.room,30) * 0.5 - (location.type === 'port' ? Math.min(cell.sea,200) * 1.2 : 0) + rand() * 4;
        if (score > top) { top = score; best = cell; }
      }
      placed.push({ ...location, x:best.x, y:best.y });
    }
    const decor = [];
    for (let attempt = 0; attempt < 500 && decor.length < Math.min(16,cells.length / 220); attempt++) {
      const cell = cells[Math.floor(rand() * cells.length)];
      if (cell.room < 13 || labelGap(cell.x,cell.y) < 12 || placed.some(item => Math.hypot(item.x - cell.x,item.y - cell.y) < 30) || decor.some(([x,y]) => Math.hypot(x - cell.x,y - cell.y) < 24)) continue;
      decor.push([Math.round(cell.x),Math.round(cell.y)]);
    }
    return {
      id:region.id, name:region.name, prose:prose(region), terrain:region.terrain, blurb:region.blurb, path:trace(index),
      neighbours:[...shared[index]].filter(([,length]) => length * CELL >= 16).map(([other]) => map.regions[other].id),
      label:{ x:Math.round(label.x), y:Math.round(label.y), lines },
      locations:placed.sort((a,b) => a.position - b.position).map(({ position, type, name, x, y }) => ({ id:`${region.id}-${position + 1}`, type, name, x:Math.round(x), y:Math.round(y) })),
      decor,
    };
  });
  return { id:map.id, name:map.name, prose:prose(map), game:map.game, blurb:map.blurb, width:WIDTH, height:map.height, sea:trace(SEA), regions };
}

function validate(maps,pools) {
  const known = new Set(Object.keys(pools.scenarios)), problems = [];
  for (const [type,{ scenarios }] of Object.entries(LOCATION_TYPES)) for (const id of scenarios) if (!known.has(id)) problems.push(`Location type ${type} names unknown scenario ${id}.`);
  for (const id of known) if (!Object.values(LOCATION_TYPES).some(type => type.scenarios.includes(id))) problems.push(`No location type hosts ${id}.`);
  for (const map of maps) {
    if (map.regions.length < 5 || map.regions.length > 10) problems.push(`${map.id} has ${map.regions.length} regions.`);
    const reached = new Set([map.regions[0].id]);
    for (const id of reached) map.regions.find(region => region.id === id).neighbours.forEach(next => reached.add(next));
    if (reached.size !== map.regions.length) problems.push(`${map.id}: not every region can be reached overland.`);
    for (const region of map.regions) {
      const hosted = new Set(region.locations.flatMap(location => LOCATION_TYPES[location.type].scenarios));
      for (const [attacker,row] of Object.entries(pools.matrix)) for (const [defender,ids] of Object.entries(row)) if (!ids.some(id => hosted.has(id))) problems.push(`${map.id}/${region.id}: nowhere to fight ${attacker} against ${defender} (${ids.join(', ')}).`);
    }
  }
  if (problems.length) throw new Error(`Campaign maps are invalid:\n${problems.join('\n')}`);
}

const pools = JSON.parse(await readFile(new URL('../Mord-World/Conquest_Mordheim_Scenario_Pools.json',import.meta.url),'utf8'));
const maps = MAPS.map(buildMap);
validate(maps,pools);
await writeFile(new URL('../Mord-World/campaign-maps.json',import.meta.url),`${JSON.stringify({ version:1, locationTypes:LOCATION_TYPES, maps })}\n`);
console.log(maps.map(map => `${map.name}: ${map.regions.length} regions, ${map.regions.reduce((sum,region) => sum + region.locations.length,0)} locations`).join('\n'));
