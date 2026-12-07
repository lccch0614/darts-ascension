import {gameStats, MODES} from './game.js';
import {transaction} from './equipment.js';
import {difficultyKey} from './throw.js';

export const EVENTS = [
  {name:'地區酒吧聯賽', en:'Local Bar League', venue:'九龍・後巷鏢館', format:['501'], opponents:[0], out:'open', prize:360, color:'#d7ba75'},
  {name:'香港公開賽', en:'Hong Kong Open', venue:'香港・維港賽館', format:['501','cricket','501'], opponents:[1], out:'open', prize:700, color:'#bff77c', reward:'Harbour Jade'},
  {name:'亞洲錦標賽', en:'Asia Championship', venue:'首爾・亞洲會場', format:['cricket','501','cricket'], opponents:[2,3], out:'master', prize:1250, color:'#73d8ec'},
  {name:'世界巡迴賽', en:'World Darts Tour', venue:'柏林・巡迴賽館', format:['501','cricket','501','cricket','501'], opponents:[3,4], out:'double', prize:2350, color:'#ad9bf5'},
  {name:'世界總決賽', en:'World Grand Final', venue:'倫敦・世界主場', format:['501','cricket','501','cricket','501'], opponents:[4,5], out:'double', prize:5000, color:'#ffd27b', reward:'Grand Final Edition'}
];

export const DEFENSE = EVENTS.length;
export const ROUNDS = ['資格賽','準決賽','衛冕決賽'];
const DRAWS = [[3,4,5],[3,5,4],[4,5,3]];
const BEST_OF_3 = ['501','cricket','501'];
const BEST_OF_5 = ['501','cricket','501','cricket','501'];

export function eventFor(index, season) {
  if (index !== DEFENSE) return EVENTS[index];
  if (!season || !Number.isSafeInteger(season.year) || season.year < 1 || ![1,2,3,4].includes(season.seed)) return null;
  const choices = DRAWS[(season.year-1)%DRAWS.length];
  const order = season.seed <= 2 ? 0 : 1;
  return {name:'世界衛冕賽',en:'WORLD TITLE DEFENSE',venue:'倫敦・衛冕賽館',
    format:BEST_OF_5,formats:[BEST_OF_3,BEST_OF_3,BEST_OF_5],
    opponents:[choices[order],season.seed === 4 ? 6 : choices[2],season.year%2 ? 7 : 6],
    out:'double',prize:5400,color:'#ffd27b'};
}

export function formatFor(event,stage) {
  return event.formats?.[stage] ?? event.format;
}

export function startEvent(profile, index) {
  const season = index === DEFENSE ? {year:profile.season.year,seed:profile.season.seed,losses:0} : null;
  if (!eventFor(index,season) || index > profile.trophies.length) return false;
  profile.event = {index,stage:0,leg:0,wins:[0,0],difficulty:difficultyKey(profile.settings.difficulty)};
  if (season) profile.event.season = season;
  return true;
}

export function eventConfig(profile) {
  const {index,stage,leg,difficulty,season} = profile.event;
  const event = eventFor(index,season);
  const format = formatFor(event,stage);
  const needed = Math.ceil(format.length/2);
  const cork = leg === 0 || profile.event.wins.every(wins => wins === needed-1);
  const first = profile.event.lastFirst == null ? leg % 2 : 1-profile.event.lastFirst;
  return {mode:format[leg % format.length], level:event.opponents[stage], out:event.out,fat:false,
    first,cork,career:true, venue:event.venue, index, stage, leg, wins:[...profile.event.wins],
    difficulty:difficultyKey(difficulty,profile.settings.difficulty), season:season ? {year:season.year,seed:season.seed} : null};
}

export function settle(profile,game,id = null,now = new Date()) {
  const {winner} = game.result;
  const p = gameStats(game,0);
  const ai = gameStats(game,1);
  const record = {id, mode:game.mode, career:game.config.career ? game.config.index : null, date:now.toISOString(),
    winner, score:game.players[0].score, rival:game.single ? null : game.players[1].score, ppd:p.ppd,mpr:p.mpr, reason:game.result.reason};
  const s = profile.stats;
  const versus = !game.single;
  s.darts += p.darts; s.bulls += p.bulls; s.triples += p.triples;
  if (game.mode === 'cricket') {
    s.cricketDarts += p.darts; s.marks += p.marks;
  } else {
    s.scoreDarts += p.darts; s.points += p.points;
  }
  for (const [key,value] of Object.entries(p.awards)) s.awards[key] = (s.awards[key] ?? 0) + value;
  if (game.mode === 'count') s.high = Math.max(s.high,record.score);
  if (versus) {
    s.wins += Number(winner === 0); s.losses += Number(winner === 1); s.draws += Number(winner === -1);
    const expected = 1/(1+10**((820 + game.config.level*120 - profile.rating)/400));
    profile.rating = Math.max(100,Math.round(profile.rating + 24 *((winner === 0 ? 1 : winner === 1 ? 0 : .5) - expected)));
  }
  let prize = versus ? (winner === 0 ? 115+game.config.level*25 : winner === -1 ? 65 : 40) : 20 + Math.floor(record.score/3);
  let progress = null;
  if (game.config.career) {
    const state = profile.event;
    const event = eventFor(state.index,state.season);
    const needed = Math.ceil(formatFor(event,state.stage).length/2);
    prize = winner === 0 ? 65 : 25;
    if (winner >= 0) state.wins[winner]++;
    state.leg++;
    state.lastFirst = game.first;
    if (state.season && winner === 1) state.season.losses++;
    if (state.wins[1] >= needed) {
      if (state.season) {
        state.wins = [0,0]; state.leg = 0; delete state.lastFirst; state.retry = true;
        progress = '可重打 · '+ROUNDS[state.stage];
      } else { profile.event = null; progress = '出局'; }
    }
    else if (state.wins[0] >= needed) {
      state.stage++; state.wins = [0,0]; state.leg = 0; delete state.lastFirst;
      delete state.retry;
      progress = state.season ? '晉級 · '+(ROUNDS[state.stage] ?? '衛冕成功') : '晉級決賽';
      if (state.stage === event.opponents.length) {
        prize += event.prize;
        if (state.season) {
          const {year,seed,losses} = state.season;
          profile.season.titles.unshift({year,seed,losses,difficulty:state.difficulty});
          profile.season.titles = profile.season.titles.slice(0,20);
          profile.season.year = year+1;
          profile.season.seed = losses === 0 ? 1 : losses <= 2 ? 2 : losses <= 5 ? 3 : 4;
        } else if (!profile.trophies.includes(state.index)) profile.trophies.push(state.index);
        if (state.index === 1 && !profile.ownedParts.includes('jade')) profile.ownedParts.push('jade');
        if (state.index === 4 && !profile.owned.includes('crown')) profile.owned.push('crown');
        profile.event = null;
        progress = state.season ? '衛冕冠軍' : '賽事冠軍';
      }
    } else progress = winner === -1 ? '和局 · 加賽' : '下一局';
  }
  profile.gold += prize;
  profile.xp += versus ? (winner === 0 ? 85 : 35) : 30 + Math.floor(record.score/16);
  profile.records.unshift({...record,prize});
  if (profile.records.length > 120) profile.records.pop();
  transaction(profile,MODES[game.mode]+' 賽事獎金',prize);
  return {p,ai,prize,progress,record};
}
