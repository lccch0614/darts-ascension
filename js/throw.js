export const SCAN_LIMIT = 168;
const SWEEP = {X:1720,Y:1570};

export function scanPoint(ms, axis, speed) {
  const phase = ((ms*speed/SWEEP[axis])%2+2)%2;
  return (1-2*Math.abs(1-phase))*SCAN_LIMIT;
}

export const DIFFICULTIES = {
  arcade:{label:'休閒',speed:{X:1,Y:1},spread:1.12,limited:false},
  competitive:{label:'競技',speed:{X:1.42,Y:1.55},spread:.88,limited:false},
  champion:{label:'冠軍',speed:{X:1.66,Y:1.86},spread:.73,limited:true}
};

export function difficultyKey(value, fallback = 'competitive') {
  return Object.hasOwn(DIFFICULTIES,value) ? value : fallback;
}

export function scanWindow(axis, width, speed) {
  return SWEEP[axis]*width/(2*SCAN_LIMIT*speed);
}

export function sweep(seed, dart, axis, difficulty, gear, {practice=false,training=1,legacy=false}={}) {
  const preset = DIFFICULTIES[difficultyKey(difficulty)];
  const speed = gear.speed*(axis === 'X' ? gear.axisX : gear.axisY)*training*(legacy ? 1 : preset.speed[axis]);
  const period = 2*SWEEP[axis]/speed;
  if (legacy) return {axis,speed,period,phase:axis === 'X' ? 460 : 810,direction:1,limited:false};
  let key = (dart+1) ^ (axis === 'Y' ? 0x4dc7b2ab : 0x159ce58d);
  for (const letter of seed) key = Math.imul(key ^ letter.charCodeAt(0),16777619);
  key ^= key >>> 16;
  return {axis,speed,period,phase:((key>>>0)/2**32)*period,direction:key & 1 ? 1 : -1,limited:preset.limited && !practice};
}

export function sweepAt(scan, elapsed) {
  return scanPoint(scan.phase+scan.direction*elapsed,scan.axis,scan.speed);
}
