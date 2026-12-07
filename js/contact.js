// Board-space shadow of a planted dart. A small near-tip core can reject a head-on throw.
const BODY_X = .45;
const BODY_Y = .893;
const RUN = 14;
const HEAD_ON = .65;

function contact(point, pin, opposite) {
  const x = point.x-pin.x;
  const y = point.y-pin.y;
  const head = Math.hypot(x,y);
  const axisX = opposite ? -BODY_X : BODY_X;
  const along = Math.max(0,Math.min(RUN,x*axisX+y*BODY_Y));
  const dx = x-along*axisX;
  const dy = y-along*BODY_Y;
  const distance = Math.hypot(dx,dy);
  const radius = 3.2 + along/RUN*1.35;
  if (distance >= radius) return null;
  if (head <= HEAD_ON) return {bounce:true};
  const strength = 5.4*(1-distance/radius);
  const direction = distance < .001 ? {x:BODY_Y,y:-axisX} : {x:dx/distance,y:dy/distance};
  return {x:direction.x*strength,y:direction.y*strength};
}

export function resolveContact(entry, darts, side) {
  let x = entry.x;
  let y = entry.y;
  let brushed = false;
  for (const dart of darts) {
    if (!dart.hit.m) continue;
    const push = contact({x,y},dart.landing,side === 1);
    if (push?.bounce) return {contact:'bounce',landing:{x,y}};
    if (!push) continue;
    brushed = true;
    x += push.x;
    y += push.y;
  }
  return {contact:brushed ? 'brush' : null,landing:{x,y}};
}
