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

// Angles describe the planted silhouette as seen from the oche. They are reconstructed
// from recorded shot inputs, so the same round remains deterministic during replay.
export function plantedPose(entry, side, slot) {
  const tilt = Math.sin((entry.x*.033+entry.y*.025)+(slot+1)*1.57)*.24;
  const angle = (side ? Math.PI*.65 : Math.PI*.35)+tilt;
  return {angle,length:19+1.6*Math.cos(entry.y*.05+slot)};
}

function silhouette(point,pin) {
  const {x,y} = pin.landing;
  const {angle,length} = pin.pose;
  const ux = Math.cos(angle);
  const uy = Math.sin(angle);
  const dx = point.x-x;
  const dy = point.y-y;
  const head = Math.hypot(dx,dy);
  if (head <= .52) return {bounce:true,part:'tip'};
  const along = dx*ux+dy*uy;
  const t = Math.max(0,Math.min(1,along/length));
  const radius = t < .22 ? 2.15 : t < .52 ? 3.7 : t < .72 ? 2 : 4.35;
  const nx = dx-t*length*ux;
  const ny = dy-t*length*uy;
  const distance = Math.hypot(nx,ny);
  if (distance >= radius) return null;
  const part = t < .22 ? 'tip' : t < .52 ? 'barrel' : t < .72 ? 'shaft' : 'flight';
  const strength = {tip:4.1,barrel:5.8,shaft:3.6,flight:2.95}[part]*(1-distance/radius);
  return {part,x:distance > .0001 ? nx/distance*strength : -uy*strength,
    y:distance > .0001 ? ny/distance*strength : ux*strength};
}

export const CONTACT_LABELS = {tip:'鏢尖',barrel:'鏢身',shaft:'鏢桿',flight:'鏢翼'};

export function resolvePlanted(entry,darts,side) {
  const landing={...entry};
  const contacts=[];
  for (const [index,pin] of darts.entries()) {
    if (!pin.hit.m) continue;
    const hit=silhouette(landing,pin);
    if (!hit) continue;
    contacts.push({pin:index,part:hit.part,at:{...landing}});
    if (hit.bounce) return {landing,contact:'bounce',contacts};
    landing.x += hit.x;
    landing.y += hit.y;
  }
  return {landing,contact:contacts.length ? 'brush' : null,contacts,pose:plantedPose(landing,side,darts.length)};
}
