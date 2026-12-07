const clamp = (value,min,max) => Math.max(min,Math.min(max,value));
export const POINTER_HZ = { X:0.87, Y:0.99 };
export function position(ms, axis, gear) {
  return Math.sin(ms * POINTER_HZ[axis] * gear.speed * Math.PI * 2 / 1000);
}
export function landing(aim, x, y, gear, phase = 0) {
  const zone = gear.zone / 100;
  const error = value => {
    const magnitude = Math.abs(value);
    const softened = magnitude - Math.min(magnitude,zone)*.35*(1-magnitude);
    return Math.sign(value)*Math.pow(softened,1.55)*(88-gear.control*2.2);
  };
  const drift = (Math.abs(x)+Math.abs(y)) * (1 - gear.stability / 16) * 1.2;
  return {
    x:aim.x + error(clamp(x,-1,1)) + Math.cos(phase)*drift,
    y:aim.y + error(clamp(y,-1,1)) + Math.sin(phase)*drift
  };
}
