import { daysUntil } from './dates.js';

const clamp = (n) => Math.max(0, Math.min(100, Math.round(n)));
const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
const sum = (list, key) => list.reduce((total, x) => total + Number(x[key] || 0), 0);

function evaluate(x, all) {
    let best = null; let points = 0;
    for (const o of all) {
      if (o.id === x.id || o.kind === x.kind) continue;
      const p = (same(o.category, x.category) ? 40 : 0) + (same(o.color, x.color) ? 30 : 0) + (same(o.place, x.place) ? 30 : 0);
      if (p > points) { points = p; best = o; }
    }
    return { score: points, label: points >= 70 ? 'Likely match' : points >= 40 ? 'Possible' : 'No match yet', tips: best ? [`Closest ${best.kind} report: ${best.item} at ${best.place}`] : ['We will compare it with new reports.'] };
  }

function insights(all) {
    const lost = all.filter((x) => x.kind === 'lost').length;
    const places = all.map((x) => x.place);
    const hot = places.sort((a, b) => places.filter((p) => p === b).length - places.filter((p) => p === a).length)[0];
    return [`${lost} lost and ${all.length - lost} found reports`, hot ? `Most reports come from: ${hot}` : 'No reports yet'];
  }

export function score(item, all) {
  const result = evaluate(item, all);
  return { ...result, score: clamp(result.score) };
}

export { insights };
