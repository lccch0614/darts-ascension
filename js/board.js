import {ORDER, R, hitAt} from './scoring.js';
import {dartArtSVG, dartColor} from './dart-art.js';

const xy = (r, a) => [Math.sin(a)*r,-Math.cos(a)*r];
function sector(inner,outer,a,b) {
  return `M${xy(outer,a)} A${outer},${outer} 0 0 1 ${xy(outer,b)} L${xy(inner,b)} A${inner},${inner} 0 0 0 ${xy(inner,a)} Z`;
}
export function boardSVG() {
  const segments = ORDER.map((number,index) => {
    const a = (index-.5)*Math.PI/10;
    const b = a + Math.PI/10;
    const [x,y] = xy(173,(a+b)*.5);
    const base = index % 2 ? '#aaa998' : '#222927';
    const band = index % 2 ? '#528d72' : '#ac5648';
    return [[R.outer,R.tripleIn,base],[R.tripleIn,R.tripleOut,band],[R.tripleOut,R.doubleIn,base],[R.doubleIn,R.doubleOut,band]]
      .map(([inside,outside,fill]) => `<path d="${sector(inside,outside,a,b)}" fill="${fill}"/>`).join('') +
      `<text x="${x}" y="${y}" dominant-baseline="central" text-anchor="middle">${number}</text>`;
  }).join('');
  return `<svg class="board" viewBox="-191 -191 382 382" aria-label="飛鏢靶，點按選擇落點">
    <defs>
      <pattern id="holes" width="3.3" height="3.3" patternUnits="userSpaceOnUse"><circle cx="1.65" cy="1.65" r=".54" fill="#050908" opacity=".55"/></pattern>
      <clipPath id="board-mask"><circle r="${R.doubleOut}"/></clipPath>
      <radialGradient id="bezel"><stop offset=".78" stop-color="#070c0a"/><stop offset=".96" stop-color="#1b2521"/><stop offset="1" stop-color="#111713"/></radialGradient>
    </defs>
    <circle r="189" fill="url(#bezel)" stroke="#5b6e62" stroke-width=".7"/>
    <circle r="183" fill="none" stroke="#314139"/>
    <g stroke="#101614" stroke-width="1.05">${segments}
    <circle r="${R.outer}" fill="#528d72"/><circle r="${R.inner}" fill="#ac5648"/></g>
    <circle r="${R.doubleOut}" fill="url(#holes)" clip-path="url(#board-mask)"/>
    <g class="feedback-marker"></g><g class="aim-marker"></g><g class="darts-marker"></g>
    </svg>`;
}
export function svgPoint(board, event) {
  const p = board.createSVGPoint();
  p.x = event.clientX;
  p.y = event.clientY;
  const local = p.matrixTransform(board.getScreenCTM().inverse());
  return {x:local.x,y:local.y};
}
export function aimMarker(board, aim) {
  board.querySelector('.aim-marker').innerHTML = aim ? `<g transform="translate(${aim.x} ${aim.y})" stroke="#d9ffa7" fill="none" stroke-width="1.7">
    <circle r="10"/><path d="M-17 0h9 M8 0h9 M0 -17v9 M0 8v9"/><circle r="1.8" fill="#d9ffa7"/>
  </g>` : '';
}
export function dartMarkers(board, darts, opponent, animate = false) {
  const art = dartArtSVG(dartColor(opponent));
  const angle = opponent ? -63 : -119;
  board.querySelector('.darts-marker').innerHTML = darts.map(({landing:p,hit},i) => {
    if (!hit.m) return '';
    const moving = animate && i === darts.length-1 ? 'dart-settle' : '';
    return `<g class="dart-pin" transform="translate(${p.x} ${p.y}) rotate(${angle}) scale(.29)">
      <g class="${moving}">${art}</g></g>`;
  }).join('');
}

export function impactLabel(p, fat) {
  const hit = hitAt(p,fat);
  return hit.score ? hit.label + ' · ' + hit.score : 'MISS';
}

export function feedbackMarkers(board, darts) {
  const recent = darts.slice(-10);
  const last = recent.at(-1);
  board.querySelector('.feedback-marker').innerHTML = recent.map(({landing:p,hit},i) =>
    `<circle class="land-dot ${i === recent.length-1 ? 'recent' : ''} ${hit.m ? '' : 'off'}" cx="${p.x}" cy="${p.y}" r="${i === recent.length-1 ? 5 : 3}"/>`
  ).join('') + (last ? `<path class="land-vector" d="M${last.aim.x},${last.aim.y} L${last.landing.x},${last.landing.y}"/>
    <circle class="land-origin" cx="${last.aim.x}" cy="${last.aim.y}" r="5"/>` : '');
}
