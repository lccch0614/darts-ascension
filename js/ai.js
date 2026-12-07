import { TARGETS, point, hitAt } from './scoring.js';
import {obstructed} from './game.js';

export const OPPONENTS = [
  {name:'阿朗・梁', tier:'Beginner', style:'守勢', spread:48, cricket:49, ppd:[10,15],mpr:[0.8,1.3]},
  {name:'Mina Park', tier:'Amateur', style:'Bull 專家', spread:23, cricket:37, ppd:[15,20],mpr:[1.3,2]},
  {name:'隼人・森', tier:'Intermediate', style:'進攻型', spread:16.8, cricket:22, ppd:[20,25],mpr:[2,2.8]},
  {name:'Rhea Santos', tier:'Advanced', style:'守勢', spread:14.1, cricket:15.8, ppd:[25,30],mpr:[2.8,3.5]},
  {name:'Elias Voss', tier:'Professional', style:'Triple 專家', spread:11.3, cricket:12, ppd:[30,35],mpr:[3.5,4.5]},
  {name:'Avery Cole', tier:'Elite', style:'Triple 專家', spread:9.4, cricket:9.6, ppd:[35,42],mpr:[4.5,5.5]}
];

function noise(rng) {
  const r = Math.sqrt(-2 * Math.log(Math.max(rng(),1e-8)));
  const angle = rng() * Math.PI * 2;
  return [r*Math.cos(angle),r*Math.sin(angle)];
}

function cricketAim(game, opponent) {
  const {active,rival} = game;
  const targets = TARGETS.filter(n => active.marks[n] < 3 || rival.marks[n] < 3);
  if (!targets.length) return point(20,'T');
  return targets.map(n => {
    const [ours,theirs] = [active.marks[n],rival.marks[n]];
    const open = ours < 3;
    const behind = active.score < rival.score;
    let value = (n === 25 ? 13 : n)*0.8 + (open ? 12 : 0) + (open && theirs === 3 ? 16 : theirs*2);
    if (!open) {
      const needsPoints = behind && (opponent.tier !== 'Beginner' || game.round >= 10 ||
        rival.score-active.score >= 45 || TARGETS.filter(target => active.marks[target] < 3).length <= 2);
      value += needsPoints ? 42 : opponent.style === '進攻型' && active.score < rival.score+40 ? 24 : 0;
    } else if (opponent.style === '守勢' && theirs >= 2) value += 5;
    if (n === 25 && opponent.style === 'Bull 專家') value += 8;
    return {value,p:point(n,n === 25 ? 'D' : 'T')};
  }).sort((a,b) => b.value-a.value)[0].p;
}

function scoreAim(game, opponent, rng) {
  const {score} = game.active;
  const route = game.route;
  if (route && (score <= 75 || opponent.spread < 30)) return route[0].p;
  if (score <= 95) {
    const choices = [20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1]
      .map(n => point(n)).filter(p => {
        const left = score - hitAt(p, game.fat).score;
        return left > 1 && (opponent.spread >= 30 || (left <= 40 && left % 2 === 0));
      });
    if (choices.length) return choices.find(p => score-hitAt(p,game.fat).score === 32) ?? choices[0];
    return point(1);
  }
  if (opponent.style === 'Bull 專家' && rng() < (game.fat ? 0.68 : 0.33)) return point(25,'D');
  return point(rng() < 0.12 ? 19 : 20,'T');
}

export function aiThrow(game, level, rng = Math.random) {
  const opponent = OPPONENTS[level];
  const target = game.deciding ? point(25,'D') :
    game.mode === 'cricket' ? cricketAim(game,opponent) : scoreAim(game,opponent,rng);
  const aim = availableAim(game,target);
  const [x,y] = noise(rng);
  const spread = game.mode === 'cricket' ? opponent.cricket : opponent.spread;
  return { aim, landing:{x:aim.x+x*spread,y:aim.y+y*spread} };
}

function availableAim(game, target) {
  if (!obstructed(target,game.darts)) return target;
  const hit = hitAt(target,game.fat);
  for (const [x,y] of [[6,0],[-6,0],[0,6],[0,-6],[10,0],[-10,0],[0,10],[0,-10]]) {
    const aim = {x:target.x+x,y:target.y+y};
    if (hitAt(aim,game.fat).label === hit.label && !obstructed(aim,game.darts)) return aim;
  }
  return target;
}
