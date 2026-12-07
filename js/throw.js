export const SCAN_LIMIT = 168;
const SWEEP = {X:1720,Y:1570};

export function scanPoint(ms, axis, speed) {
  const phase = ((ms*speed/SWEEP[axis])%2+2)%2;
  return (1-2*Math.abs(1-phase))*SCAN_LIMIT;
}
