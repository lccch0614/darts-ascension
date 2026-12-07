import { checkout, hitAt, canFinish, cricketHit, roundAwards, TARGETS, R, sum } from './scoring.js';
import {resolveContact, resolvePlanted} from './contact.js';
import {pressureStarter} from './challenges.js';

export const MODES = { '501':'501', cricket:'Standard Cricket', count:'Count-Up', practice:'Practice' };
export const BOUNCE_RADIUS = 4.3;
export const PHYSICS_VERSION = 3;
const CORK_TOLERANCE = .2;
const BOUNCE = {n:0,m:0,score:0,label:'BOUNCE OUT'};

export function obstructed(landing, darts) {
  return darts.some(dart => dart.hit.m && Math.hypot(dart.landing.x-landing.x,dart.landing.y-landing.y) <= BOUNCE_RADIUS);
}

const stats = () => ({darts:0, points:0, marksHit:0, bulls:0, triples:0, distance:0, trained:0, awards:{}});
const actor = mode => ({score: mode === '501' ? 501 : 0, marks:Object.fromEntries(TARGETS.map(n => [n,0])), ...stats()});

export class Game {
  constructor(config) {
    this.config = config;
    this.rules = config.rules ?? PHYSICS_VERSION;
    this.mode = config.mode;
    this.players = [actor(this.mode),actor(this.mode)];
    this.turn = config.first ?? 0;
    this.first = this.turn;
    this.cork = config.cork && !this.single ? {pair:1,shots:[],winner:null} : null;
    this.log = [];
    if (config.pressure) pressureStarter(this);
    if (config.daily?.kind === 'checkout') this.players[0].score = config.daily.start;
    this.round = 1;
    this.darts = [];
    this.history = [];
    this.startScore = this.active.score;
    this.result = null;
  }

  get active() { return this.players[this.turn]; }
  get rival() { return this.players[1-this.turn]; }
  get single() { return Boolean(this.config.daily) || ['practice','count'].includes(this.mode); }
  get deciding() { return this.cork !== null && this.cork.winner === null; }
  get turnEnded() { return this.darts.length === 3 || !!this.bust; }
  get maxRounds() { return this.config.pressure ? 1 : this.config.daily ? this.config.daily.limit/3 : {count:8, cricket:30, '501':25, practice:Infinity}[this.mode]; }
  get fat() { return this.mode === '501' && this.config.fat; }
  get route() {
    return this.mode === '501' ? checkout(this.active.score,3-this.darts.length,this.config.out,this.fat) : null;
  }

  canClinch(side, hit) {
    if (this.deciding || this.single || !hit?.m) return false;
    const player = this.players[side];
    if (this.mode === '501') return hit.score === player.score && canFinish(hit,this.config.out);
    if (this.mode !== 'cricket') return false;
    const candidate = {score:player.score,marks:{...player.marks}};
    const opponent = this.players[1-side];
    cricketHit(candidate,opponent,hit);
    return TARGETS.every(n=>candidate.marks[n] === 3) && candidate.score >= opponent.score;
  }

  onMatchPoint(side) {
    if (this.deciding || this.single || this.result) return false;
    if (this.mode === '501') return Boolean(checkout(this.players[side].score,1,this.config.out,this.fat));
    if (this.mode !== 'cricket') return false;
    return TARGETS.some(n=>this.canClinch(side,{n,m:n === 25 ? 2 : 3,score:n*(n === 25 ? 2 : 3)}));
  }

  throwCork(landing, aim) {
    const side = this.turn;
    const hit = hitAt(landing);
    const distance = Math.hypot(landing.x,landing.y);
    const dart = {hit,landing,entry:landing,aim,contact:null};
    const previous = this.cork.shots[0];
    this.cork.shots.push({side,distance,valid:distance <= R.doubleOut});
    if (!previous) {
      this.turn = 1-side;
      return {dart,awards:[],phase:'cork',side};
    }
    const current = this.cork.shots[1];
    const tied = previous.valid === current.valid &&
      (!current.valid || Math.abs(current.distance-previous.distance) <= CORK_TOLERANCE);
    if (tied) {
      this.cork.pair++;
      this.cork.shots = [];
      return {dart,awards:[],phase:'cork',side,tied,previous,current};
    }
    const winner = !current.valid || (previous.valid && previous.distance < current.distance) ? previous.side : current.side;
    this.cork.winner = winner;
    this.first = this.turn = winner;
    this.startScore = this.active.score;
    return {dart,awards:[],phase:'cork',side,winner,previous,current};
  }

  preview(entry) {
    if (this.deciding) return {landing:entry,hit:hitAt(entry),entry,contact:null};
    const raw = hitAt(entry,this.fat);
    if (this.rules === 1) {
      const bounce = raw.m && obstructed(entry,this.darts);
      return {landing:entry,hit:bounce ? BOUNCE : raw,entry,contact:bounce ? 'bounce' : null};
    }
    const shot = this.rules === 2 ? resolveContact(entry,this.darts,this.turn) : resolvePlanted(entry,this.darts,this.turn);
    return {...shot,entry,hit:shot.contact === 'bounce' ? BOUNCE : hitAt(shot.landing,this.fat)};
  }

  throw(entry, aim) {
    if (this.result || this.darts.length >= 3 || this.bust) return null;
    if (this.mode !== 'practice') {
      this.log.push([entry.x,entry.y,aim.x,aim.y]);
    }
    if (this.deciding) return this.throwCork(entry,aim);
    const shot = this.preview(entry);
    const {hit,landing} = shot;
    const daily = this.config.daily;
    const player = this.active;
    const awards = [];
    let effective = 0;
    let finish = false;
    player.darts++;
    player.bulls += Number(hit.n === 25);
    player.triples += Number(hit.m === 3);
    if (hit.n === 25) awards.push('Bull');
    if (this.mode === '501') {
      const left = player.score - hit.score;
      finish = left === 0 && canFinish(hit,this.config.out);
      this.bust = left < 0 || (left === 0 && !finish) || (left === 1 && this.config.out !== 'open');
      player.score = this.bust ? this.startScore : left;
    } else if (this.mode === 'cricket') {
      effective = cricketHit(player,this.rival,hit);
      player.marksHit += effective;
      finish = TARGETS.every(n => player.marks[n] === 3) && player.score >= this.rival.score;
    } else {
      player.score += daily?.kind === 'power' && hit.n !== 25 && hit.m !== 3 ? 0 : hit.score;
      if (this.mode === 'practice') {
        const {drill} = this.config;
        const target = hitAt(aim);
        player.distance += Math.hypot(aim.x-landing.x,aim.y-landing.y);
        const success = drill === 'bull' ? hit.n === 25 : (drill === 'triple' || drill === 'guided') ? hit.n === 20 && hit.m === 3
          : drill === 'double' ? hit.m === 2 && hit.n === target.n : hit.n > 0 && hit.n === target.n && hit.m === target.m;
        player.trained += Number(success);
      }
    }
    const dart = {...shot,aim,effective};
    this.darts.push(dart);
    if (!this.bust) awards.push(...roundAwards(this.darts,this.mode));
    if (this.bust) awards.push('Bust');
    if (finish) awards.push('Game Shot');
    for (const name of awards) player.awards[name] = (player.awards[name] ?? 0) + 1;
    const end = finish || this.bust || this.darts.length === 3;
    if (end) {
      const points = this.mode === '501' ? this.startScore - player.score : player.score - this.startScore;
      player.points += points;
      this.history.push({round:this.round,turn:this.turn,darts:[...this.darts],points,bust:!!this.bust});
      if (this.history.length > 80) this.history.shift();
      if (finish) this.result = {winner:this.turn, reason:'checkout'};
      else if (this.round >= this.maxRounds && (this.single || this.turn === 1-this.first)) {
        this.result = {winner:this.config.pressure ? 1 : this.single ? Number(daily?.kind === 'checkout') : this.decide(), reason:'roundLimit'};
      }
    }
    return {dart, awards, end, result:this.result};
  }

  decide() {
    const [a,b] = this.players;
    const delta = this.mode === '501' ? b.score-a.score : a.score-b.score || sum(Object.values(a.marks))-sum(Object.values(b.marks));
    return delta === 0 ? -1 : Number(delta < 0);
  }

  advance() {
    if (this.result || !this.turnEnded) return;
    if (this.single || this.turn === 1-this.first) this.round++;
    this.turn = this.single ? 0 : 1-this.turn;
    this.darts = [];
    this.bust = false;
    this.startScore = this.active.score;
  }
}

export function walkMatch(config, log, visit = () => {}) {
  const game = new Game(config);
  for (const [x,y,ax,ay] of log) {
    if (game.result) return null;
    const side = game.turn;
    const pair = game.cork?.pair;
    const outcome = game.throw({x,y},{x:ax,y:ay});
    visit(game,outcome,side,pair);
    if (outcome.end && !game.result) game.advance();
  }
  return game;
}

export function gameStats(game, side) {
  const player = game.players[side];
  return {
    darts:player.darts, points:player.points, marks:player.marksHit ?? 0, bulls:player.bulls, triples:player.triples,
    ppd:player.darts ? player.points/player.darts : 0,
    mpr:player.darts ? (player.marksHit ?? 0)*3/player.darts : 0,
    awards:player.awards
  };
}
