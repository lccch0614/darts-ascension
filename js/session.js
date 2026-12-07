import {walkMatch, gameStats, PHYSICS_VERSION} from './game.js';
import {dailyFor, dailyConfig, isDailyBetter} from './daily.js';
import {DARTS, PARTS} from './equipment.js';
import {eventFor, formatFor, settle} from './career.js';
import {difficultyKey} from './throw.js';
import {OPPONENTS} from './ai.js';
import {pressureConfig} from './challenges.js';

export const validId = id => typeof id === 'string' && /^[a-f0-9]{24}$/.test(id);
export const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)),n => n.toString(16).padStart(2,'0')).join('');

export function cleanGear(data) {
  const equipped = DARTS.find(dart => dart.id === data?.equipped)?.id ?? 'brass';
  const parts = {};
  for (const part of PARTS) {
    const slot = part.slot ?? part.id;
    if (data?.parts?.[slot] === part.id) parts[slot] = part.id;
  }
  return {equipped,parts};
}

export function cleanSnapshot(raw) {
  if (!raw || ![1,2,PHYSICS_VERSION].includes(raw.rules) || !validId(raw.id) || !Array.isArray(raw.log) || raw.log.length > 1024) return null;
  const source = raw.config;
  if (!source || !['501','cricket','count'].includes(source.mode)) return null;
  const config = {
    mode:source.mode,rules:raw.rules,level:Number.isInteger(source.level) && source.level >= 0 && source.level < OPPONENTS.length ? source.level : 0,
    difficulty:raw.rules < PHYSICS_VERSION && !source.difficulty ? undefined : difficultyKey(source.difficulty),
    out:['double','master','open'].includes(source.out) ? source.out : 'open',
    fat:source.fat === true,first:source.first === 1 ? 1 : 0,cork:source.cork === true
  };
  if (source.pressure) {
    const match = pressureConfig(source.pressure);
    if (!match || raw.rules === 1 || match.mode !== config.mode) return null;
    Object.assign(config,match,{first:0,cork:false,fat:false});
  } else if (source.daily) {
    const daily = dailyFor(source.daily.date);
    if (!daily || dailyConfig(daily).mode !== config.mode) return null;
    Object.assign(config,dailyConfig(daily),{first:0,cork:false,fat:false});
  } else if (source.career) {
    const event = Number.isInteger(source.index) ? eventFor(source.index,source.season) : null;
    const format = event ? formatFor(event,source.stage) : [];
    if (!event || !Number.isInteger(source.stage) || source.stage < 0 || source.stage >= event.opponents.length || !Number.isSafeInteger(source.leg) ||
        source.leg < 0 || event.opponents[source.stage] !== config.level ||
        format[source.leg % format.length] !== config.mode || config.out !== event.out) return null;
    Object.assign(config,{career:true,index:source.index,stage:source.stage,leg:source.leg,venue:event.venue,season:source.season ? {year:source.season.year,seed:source.season.seed} : null,
      wins:[0,1].map(n => Number.isInteger(source.wins?.[n]) && source.wins[n] >= 0 && source.wins[n] <= 3 ? source.wins[n] : 0)});
  }
  const safe = value => Number.isFinite(value) && Math.abs(value) < 2048;
  if (raw.log.some(row => !Array.isArray(row) || row.length !== 4 || !row.every(safe))) return null;
  return {id:raw.id,rules:raw.rules,config,gear:cleanGear(raw.gear),log:raw.log};
}

export function makeSnapshot(match) {
  // Once the starter is known the throw stream still needs its original starting side to replay the bull-off.
  return {id:match.id,rules:match.game.rules,config:match.game.config,gear:match.equipment,log:match.game.log};
}

export function resumeSnapshot(snapshot) {
  return walkMatch({...snapshot.config,rules:snapshot.rules},snapshot.log);
}

export function settleMatch(profile, match, now = new Date()) {
  if (profile.active?.id !== match.id || !match.game.result) return null;
  const {game} = match;
  const replay = makeSnapshot(match);
  const day = game.config.daily;
  let summary;
  profile.replays.unshift(replay);
  if (game.config.pressure) {
    const challenge = game.config.pressure;
    const p = gameStats(game,0);
    const prior = profile.pressureBest[challenge];
    const improved = game.result.winner === 0 && (!prior || prior.darts > p.darts);
    if (improved) profile.pressureBest[challenge] = {id:match.id,darts:p.darts};
    summary = {p,prize:0,pressureBest:improved,record:{score:game.players[0].score,rival:game.players[1].score}};
  } else if (day) {
    const p = gameStats(game,0);
    const result = {id:match.id,score:game.players[0].score,darts:p.darts};
    if (isDailyBetter(day,result,profile.dailyBest[day.date])) profile.dailyBest[day.date] = result;
    const dates = Object.keys(profile.dailyBest).sort().reverse();
    for (const date of dates.slice(30)) delete profile.dailyBest[date];
    summary = {p,prize:0,record:{score:result.score,rival:null},dailyBest:profile.dailyBest[day.date].id === match.id};
  } else {
    if (game.mode === 'count' && (game.players[0].score > profile.stats.high ||
        (!profile.bestReplay && game.players[0].score === profile.stats.high))) profile.bestReplay = match.id;
    summary = settle(profile,game,match.id,now);
  }
  profile.active = null;
  const pinned = new Set([profile.bestReplay,...Object.values(profile.dailyBest).map(entry => entry.id),...Object.values(profile.pressureBest).map(entry => entry.id)]);
  profile.replays = profile.replays.filter(({id},i) => i < 12 || pinned.has(id));
  return summary;
}

export function framesFor(snapshot) {
  const frames = [];
  const game = walkMatch({...snapshot.config,rules:snapshot.rules},snapshot.log,(state,outcome,side,pair) => {
    frames.push({cork:outcome.phase === 'cork',round:state.round,pair,side, dart:outcome.dart,
      darts:outcome.phase === 'cork' ? [outcome.dart] : [...state.darts],
      scores:state.players.map(player => player.score),
      marks:state.mode === 'cricket' ? state.players.map(player => ({...player.marks})) : null,
      bust:outcome.awards.includes('Bust'), close:outcome.result?.reason === 'checkout', winner:outcome.winner,tied:outcome.tied});
  });
  return game?.result ? frames : [];
}

export function highlights(frames) {
  const picks = [];
  for (const [name,index] of [
    ['擲牛決先手',frames.findIndex(frame => frame.cork && frame.winner != null)],
    ['擦鏢偏轉',frames.findIndex(frame => frame.dart.contact === 'brush')],
    ['彈鏢',frames.findIndex(frame => frame.dart.contact === 'bounce')],
    [frames.at(-1)?.close ? '決勝結鏢' : '最後一鏢',frames.length-1]
  ]) if (index >= 0 && !picks.some(pick => pick.index === index)) picks.push({name,index});
  return picks.sort((a,b) => a.index-b.index);
}
