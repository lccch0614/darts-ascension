export const ORDER = [20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];
export const TARGETS = [20,19,18,17,16,15,25];
export const R = { inner: 9, outer: 21, tripleIn: 87, tripleOut: 103, doubleIn: 141, doubleOut: 157 };
export const sum = values => values.reduce((a,b) => a + b, 0);

export function point(n, ring = 'S') {
  if (n === 25) return { x: ring === 'D' ? 0 : 15, y: 0 };
  const angle = ORDER.indexOf(n) * Math.PI / 10;
  const r = { S: 119, T: 95, D: 149 }[ring];
  return { x: Math.sin(angle) * r, y: -Math.cos(angle) * r };
}

export function hitAt({x,y}, fat = false) {
  const r = Math.hypot(x,y);
  if (r > R.doubleOut) return { n: 0, m: 0, score: 0, label: 'MISS' };
  const n = r <= R.outer ? 25 : ORDER[Math.floor((Math.atan2(x,-y) / (Math.PI / 10) + 20.5) % 20)];
  const m = r <= R.inner || r >= R.doubleIn ? 2 : r >= R.tripleIn && r <= R.tripleOut ? 3 : 1;
  return { n, m, score: n === 25 && fat ? 50 : n * m, label: n === 25 ? (m === 2 ? 'D-BULL' : 'S-BULL') : ' SDT'[m] + n };
}

export function canFinish(hit, out) {
  return hit.m > 0 && (out === 'open' || hit.m === 2 || (out === 'master' && hit.m === 3));
}

const options = ORDER.toSorted((a,b) => b-a).flatMap(n => ['T','D','S'].map(ring => point(n,ring)));
options.push(point(25,'D'), point(25));
const checkoutCache = new Map();

export function checkout(score, darts, out, fat) {
  const key = [score,darts,out,Number(fat)].join('/');
  if (checkoutCache.has(key)) return checkoutCache.get(key);
  if (score <= 0 || score > 60 * darts || !darts || (score === 1 && out !== 'open')) return null;
  const candidates = options.map(p => ({p, h:hitAt(p,fat)}));
  const finish = candidates.filter(({h}) => h.score === score && canFinish(h,out))
    .sort((a,b) => rankFinish(b.h) - rankFinish(a.h))[0];
  let route = finish ? [finish] : null;
  if (!route && darts > 1) {
    for (const first of candidates.toSorted((a,b) => b.h.score - a.h.score)) {
      if (first.h.score >= score) continue;
      const tail = checkout(score - first.h.score,darts-1,out,fat);
      if (tail && (!route || tail.length + 1 < route.length)) route = [first,...tail];
      if (route?.length === Math.ceil(score/60) && route.length <= 2) break;
    }
  }
  checkoutCache.set(key,route);
  return route;
}

function rankFinish(h) {
  return h.n === 16 && h.m === 2 ? 125 : h.n === 25 ? 40 + h.m : h.m === 2 ? 68 + h.n : 45 + h.m;
}

export function cricketHit(actor, rival, hit) {
  if (!TARGETS.includes(hit.n) || (actor.marks[hit.n] === 3 && rival.marks[hit.n] === 3)) return 0;
  const previous = actor.marks[hit.n];
  actor.marks[hit.n] = Math.min(3,previous + hit.m);
  if (rival.marks[hit.n] < 3) actor.score += Math.max(0,previous + hit.m - 3) * hit.n;
  return rival.marks[hit.n] === 3 ? actor.marks[hit.n] - previous : hit.m;
}

export function roundAwards(darts, mode) {
  if (darts.length !== 3) return [];
  const hits = darts.map(d => d.hit);
  if (hits.every(h => h.n === 25)) return ['Hat Trick'];
  if (hits.every(h => h.n === 20 && h.m === 3)) return ['Ton 80'];
  if (mode === 'cricket') {
    if (darts.every(d => d.effective > 0 && d.hit.m === 3) && new Set(hits.map(h => h.n)).size === 3) return ['White Horse'];
    return [];
  }
  if (hits.every(h => h.n === hits[0].n && h.m === hits[0].m && h.m >= 2)) return ['Three in a Bed'];
  const score = sum(hits.map(h => h.score));
  return score >= 151 ? ['High Ton'] : score >= 100 ? ['Low Ton'] : [];
}
