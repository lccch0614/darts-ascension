import {DARTS, PARTS} from './equipment.js';
import {cleanSnapshot,validId,resumeSnapshot} from './session.js';
import {dailyFor} from './daily.js';
import {PRESSURE} from './challenges.js';
import {DEFENSE,eventFor,formatFor} from './career.js';
import {difficultyKey} from './throw.js';

const KEY = 'darts-ascension';
const BACKUP = KEY + '-backup';
export const VERSION = 2;
let loadedPrimary;
export function fresh() {
  return {version:VERSION,name:'PLAYER 01',gold:150,xp:0,rating:900,owned:['brass'],equipped:'brass',ownedParts:[],
    parts:{},trophies:[],event:null,records:[],ledger:[],active:null,replays:[],bestReplay:null,dailyBest:{},pressureBest:{},season:{year:1,seed:4,titles:[]},lab:{},
    stats:{wins:0,losses:0,draws:0,darts:0,bulls:0,triples:0,cricketDarts:0,marks:0,scoreDarts:0,points:0,high:0,awards:{}},
    settings:{difficulty:'competitive',music:30,fx:70,voice:65,reduced:false,skip:false,skipFlight:false}};
}

const text = (value,max) => typeof value === 'string' ? value.trim().slice(0,max) : '';
const number = (value,fallback,max=1e9,min=0) => Number.isFinite(value) ? Math.min(max,Math.max(min,value)) : fallback;
const list = value => Array.isArray(value) ? value : [];
const ids = (values, permitted) => [...new Set(list(values).filter(id => permitted.includes(id)))];
const awardNames = ['Bull','Hat Trick','Low Ton','High Ton','Ton 80','Three in a Bed','White Horse','Game Shot','Bust'];

export function parseSave(raw) {
  const value = JSON.parse(raw);
  if (!value || Array.isArray(value) || ![0,1,VERSION].includes(value.version)) throw new Error('無法讀取此存檔版本');
  if (typeof value.name !== 'string' || !Number.isFinite(value.gold)) throw new Error('存檔缺少玩家資料');
  const data = fresh();
  data.name = text(value.name,22) || data.name;
  for (const key of ['gold','xp','rating']) data[key] = Math.floor(number(value[key],data[key]));
  data.owned = ids(['brass',...list(value.owned)],DARTS.map(dart => dart.id));
  data.equipped = data.owned.includes(value.equipped) ? value.equipped : 'brass';
  data.ownedParts = ids(value.ownedParts,PARTS.map(part => part.id));
  for (const part of PARTS) {
    const slot = part.slot ?? part.id;
    if (value.parts?.[slot] === part.id && data.ownedParts.includes(part.id)) data.parts[slot] = part.id;
  }
  data.trophies = ids(value.trophies,[0,1,2,3,4]).sort();
  data.trophies = data.trophies.filter((index,position) => index === position);
  const season = value.season;
  if (Number.isSafeInteger(season?.year) && season.year >= 1 && season.year < 100000) data.season.year = season.year;
  if ([1,2,3,4].includes(season?.seed)) data.season.seed = season.seed;
  data.season.titles = list(season?.titles).slice(0,20).filter(row =>
    Number.isSafeInteger(row?.year) && row.year >= 1 && row.year < data.season.year &&
    [1,2,3,4].includes(row.seed) && Number.isSafeInteger(row.losses) && row.losses >= 0)
    .map(({year,seed,losses,difficulty})=>({year,seed,losses,difficulty:difficultyKey(difficulty)}));
  const state = value.event;
  const event = Number.isInteger(state?.index) && state.index >= 0 && state.index <= data.trophies.length ?
    eventFor(state.index,state.season) : null;
  if (event && Number.isInteger(state.stage) && state.stage >= 0 && state.stage < event.opponents.length) {
    const needed = Math.ceil(formatFor(event,state.stage).length/2);
    const seasonOk = state.index !== DEFENSE || (state.season.year === data.season.year && state.season.seed === data.season.seed);
    if (seasonOk && Number.isSafeInteger(state.leg) && state.leg >= 0 && Array.isArray(state.wins) &&
        state.wins.length === 2 && state.wins.every(w => Number.isInteger(w) && w >= 0 && w < needed)) {
      data.event = {index:state.index,stage:state.stage,leg:state.leg,wins:state.wins,
        difficulty:difficultyKey(state.difficulty,'arcade')};
      if ([0,1].includes(state.lastFirst)) data.event.lastFirst = state.lastFirst;
      if (state.index === DEFENSE) {
        data.event.season = {year:state.season.year,seed:state.season.seed,losses:Math.floor(number(state.season.losses,0))};
        if (state.retry === true) data.event.retry = true;
      }
    }
  }
  for (const id of ['legacy','arcade','competitive','champion']) {
    const lab = value.lab?.[id];
    if (Array.isArray(lab) && lab.length === 3 && lab.every(hit => Number.isInteger(hit) && hit >= 0 && hit <= 20)) data.lab[id] = lab;
  }
  for (const key of Object.keys(data.stats).filter(key => key !== 'awards')) data.stats[key] = number(value.stats?.[key],0);
  for (const key of awardNames) data.stats.awards[key] = number(value.stats?.awards?.[key],0);
  data.settings.difficulty = difficultyKey(value.settings?.difficulty);
  for (const key of ['music','fx','voice']) data.settings[key] = number(value.settings?.[key],data.settings[key],100);
  for (const key of ['reduced','skip','skipFlight']) data.settings[key] = value.settings?.[key] === true;
  data.records = list(value.records).slice(0,120).filter(r => r && ['501','cricket','count'].includes(r.mode))
    .map(r => ({id:validId(r.id) ? r.id : null,mode:r.mode,date:text(r.date,30),winner:[-1,0,1].includes(r.winner) ? r.winner : -1,
      score:number(r.score,0),rival:r.rival === null ? null : number(r.rival,0),ppd:number(r.ppd,0,60),
      mpr:number(r.mpr,0,9),prize:number(r.prize,0),reason:text(r.reason,20)}));
  data.ledger = list(value.ledger).slice(0,100).filter(r => r?.label)
    .map(r => ({label:text(r.label,70),amount:number(r.amount,0,1e9,-1e9),date:text(r.date,30)}));
  const active = cleanSnapshot(value.active);
  if (active) {
    const config = active.config;
    const event = data.event;
    const matchesEvent = !config.career || (event && event.index === config.index && event.stage === config.stage && event.leg === config.leg && (event.season?.year ?? null) === (config.season?.year ?? null));
    if (matchesEvent && resumeSnapshot(active)) data.active = active;
  }
  const idsSeen = new Set();
  data.replays = list(value.replays).slice(0,45).map(cleanSnapshot).filter(replay => {
    if (!replay || idsSeen.has(replay.id)) return false;
    idsSeen.add(replay.id);
    return true;
  });
  data.bestReplay = idsSeen.has(value.bestReplay) ? value.bestReplay : null;
  if (data.active && (idsSeen.has(data.active.id) || data.records.some(record => record.id === data.active.id))) data.active = null;
  const dailyEntries = Object.entries(value.dailyBest ?? {}).filter(([date]) => dailyFor(date)).sort(([a],[b]) => b.localeCompare(a));
  for (const [date,entry] of dailyEntries.slice(0,30)) {
    const daily = dailyFor(date);
    if (entry && validId(entry.id) && Number.isInteger(entry.darts) && entry.darts > 0 && entry.darts <= daily.limit &&
        Number.isInteger(entry.score) && entry.score >= 0 && entry.score <= (daily.kind === 'power' ? 1440 : daily.start)) {
      data.dailyBest[date] = {id:entry.id,score:entry.score,darts:entry.darts};
    }
  }
  for (const id of Object.keys(PRESSURE)) {
    const score = value.pressureBest?.[id];
    if (score && idsSeen.has(score.id) && Number.isInteger(score.darts) && score.darts >= 1 && score.darts <= 3) {
      data.pressureBest[id] = {id:score.id,darts:score.darts};
    }
  }
  return data;
}

export function load() {
  try {
    loadedPrimary = localStorage.getItem(KEY);
    let damaged = false;
    for (const key of [KEY,BACKUP]) {
      const raw = key === KEY ? loadedPrimary : localStorage.getItem(key);
      if (!raw) continue;
      try { return {profile:parseSave(raw),notice:damaged ? '已從上一份備份復原進度' : ''}; }
      catch { damaged = true; }
    }
    return {profile:fresh(),notice:damaged ? '存檔已損壞，請在設定匯入備份' : ''};
  } catch {
    return {profile:fresh(),notice:'瀏覽器無法讀取本機存檔'};
  }
}

export function save(profile) {
  try {
    const raw = localStorage.getItem(KEY);
    if (loadedPrimary !== undefined && raw !== loadedPrimary) return false;
    if (raw) {
      try { parseSave(raw); localStorage.setItem(BACKUP,raw); } catch {}
    }
    if (localStorage.getItem(KEY) !== raw) return false;
    const next = JSON.stringify(profile);
    localStorage.setItem(KEY,next);
    loadedPrimary = next;
    return true;
  } catch { return false; }
}
