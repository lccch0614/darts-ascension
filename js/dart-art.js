export const dartColor = opponent => opponent ? '#ff9b72' : '#cefa82';

// Local origin is the tip, so the same shape can land in Canvas and pin to the SVG board.
const layers = [
  {path:'M0 0 -22 -4 -27 -3 -27 3 -22 4Z', fill:'#dddeda', outline:true},
  {path:'M-68 -3H-52V3H-68Z', fill:'#8e9f9b', outline:true},
  {path:'M-25 -3 -30 -6H-49L-55 -3V3L-49 6H-30L-25 3Z', fill:'#d4dfdc', outline:true},
  {path:'M-51 2H-29L-31 5H-49Z M-46 -5H-44V5H-46Z M-39 -5H-37V5H-39Z M-33 -5H-31V5H-33Z', fill:'#697f7b'},
  {path:'M-61 -2 -76 -13 -97 -11 -92 0 -97 11 -76 13 -61 2Z', fill:'accent', outline:true},
  {path:'M-61 0 -76 -1 -92 0 -97 11 -76 13Z', fill:'#11261f', opacity:.37},
  {path:'M-94 -9 -77 -10 -63 -2 -78 -7Z', fill:'#ffffff', opacity:.65},
  {path:'M-48 -4H-31L-28 -2H-51Z', fill:'#ffffff', opacity:.7}
];

let canvasLayers;
export function paintDart(ctx, color) {
  canvasLayers ??= layers.map(layer => ({...layer, shape:new Path2D(layer.path)}));
  ctx.lineJoin = 'round';
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#0a1310';
  for (const {shape, fill, outline, opacity = 1} of canvasLayers) {
    ctx.globalAlpha = opacity;
    if (outline) ctx.stroke(shape);
    ctx.fillStyle = fill === 'accent' ? color : fill;
    ctx.fill(shape);
  }
  ctx.globalAlpha = 1;
}

export function dartArtSVG(color) {
  return layers.map(({path,fill,outline,opacity = 1}) =>
    `<path d="${path}" fill="${fill === 'accent' ? color : fill}" opacity="${opacity}"${outline ? ' stroke="#0a1310" stroke-width="2" stroke-linejoin="round"' : ''}/>`
  ).join('');
}
