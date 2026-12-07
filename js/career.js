import {gameStats, MODES} from './game.js';
import {transaction} from './equipment.js';

export const EVENTS = [
  {name:'地區酒吧聯賽', en:'Local Bar League', venue:'九龍・後巷鏢館', format:['501'], opponents:[0], out:'open', prize:360, color:'#d7ba75'},
  {name:'香港公開賽', en:'Hong Kong Open', venue:'香港・維港賽館', format:['501','cricket','501'], opponents:[1], out:'open', prize:700, color:'#bff77c', reward:'Harbour Jade'},
  {name:'亞洲錦標賽', en:'Asia Championship', venue:'首爾・亞洲會場', format:['cricket','501','cricket'], opponents:[2,3], out:'master', prize:1250, color:'#73d8ec'},
  {name:'世界巡迴賽', en:'World Darts Tour', venue:'柏林・巡迴賽館', format:['501','cricket','501','cricket','501'], opponents:[3,4], out:'double', prize:2350, color:'#ad9bf5'},
  {name:'世界總決賽', en:'World Grand Final', venue:'倫敦・世界主場', format:['501','cricket','501','cricket','501'], opponents:[4,5], out:'double', prize:5000, color:'#ffd27b', reward:'Grand Final Edition'}
];

export function startEvent(profile, index) {
  if (!EVENTS[index] || index > profile.trophies.length) return false;
  profile.event = {index,stage:0,leg:0,wins:[0,0]};
  return true;
}

export function eventConfig(profile) {
  const {index,stage,leg} = profile.event;
  const event = EVENTS[index];
  const needed = Math.ceil(event.format.length/2);
  const cork = leg === 0 || profile.event.wins.every(wins => wins === needed-1);
  const first = profile.event.lastFirst == null ? leg % 2 : 1-profile.event.lastFirst;
  return {mode:event.format[leg % event.format.length], level:event.opponents[stage], out:event.out,fat:false,
    first,cork,career:true, venue:event.venue, index, stage, leg, wins:[...profile.event.wins]};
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
    const event = EVENTS[state.index];
    const needed = Math.ceil(event.format.length/2);
    prize = winner === 0 ? 65 : 25;
    if (winner >= 0) state.wins[winner]++;
    state.leg++;
    state.lastFirst = game.first;
    if (state.wins[1] >= needed) { profile.event = null; progress = '出局'; }
    else if (state.wins[0] >= needed) {
      state.stage++; state.wins = [0,0]; state.leg = 0; delete state.lastFirst;
      progress = '晉級決賽';
      if (state.stage === event.opponents.length) {
        prize += event.prize;
        if (!profile.trophies.includes(state.index)) profile.trophies.push(state.index);
        if (state.index === 1 && !profile.ownedParts.includes('jade')) profile.ownedParts.push('jade');
        if (state.index === 4 && !profile.owned.includes('crown')) profile.owned.push('crown');
        profile.event = null;
        progress = '賽事冠軍';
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
