import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Game,BOUNCE_RADIUS} from '../js/game.js';
import {point} from '../js/scoring.js';
import {fresh,parseSave} from '../js/save.js';
import {dailyFor,dailyConfig,dateKey,isDailyBetter} from '../js/daily.js';
import {makeSnapshot,resumeSnapshot,settleMatch,framesFor} from '../js/session.js';
import {eventConfig,startEvent} from '../js/career.js';

const id = 'a'.repeat(24);
const target = {x:0,y:-95};
const throwAt = (game,p) => game.throw(p,p);
const state = (config,profile=fresh()) => {
  const match = {game:new Game(config),id,equipment:{equipped:'brass',parts:{}}};
  profile.active = makeSnapshot(match);
  return {match,profile};
};

test('legacy physics keeps recorded bounce scores when playing an old match',() => {
  const game = new Game({mode:'count',rules:1});
  throwAt(game,target);
  assert.equal(throwAt(game,{x:BOUNCE_RADIUS-.1,y:-95}).dart.hit.label,'BOUNCE OUT');
});

test('a bounce occupies a throw without scoring or obstructing any subsequent dart',() => {
  const game = new Game({mode:'cricket'});
  assert.equal(throwAt(game,target).dart.hit.m,3);
  const collision = {x:.2,y:-95};
  assert.equal(throwAt(game,collision).dart.hit.label,'BOUNCE OUT');
  assert.equal(game.active.marksHit,3);
  assert.equal(game.active.score,0);
  const clear = {x:7,y:-95};
  assert.equal(throwAt(game,clear).dart.hit.label,'T20');
  assert.equal(game.active.score,60);
  game.advance();
  assert.equal(throwAt(game,target).dart.hit.label,'T20');
});

test('an occupied spot can deflect both remaining darts',() => {
  const game = new Game({mode:'count'});
  throwAt(game,target);
  assert.equal(throwAt(game,target).dart.hit.score,0);
  assert.equal(throwAt(game,target).dart.hit.label,'BOUNCE OUT');
  assert.equal(game.active.score,60);
  assert.equal(game.active.darts,3);
});

test('Side Bull uses distance, repeats on ties and assigns the starter without counting throws',() => {
  const game = new Game({mode:'501',out:'double',cork:true});
  throwAt(game,{x:170,y:0});
  assert.equal(throwAt(game,{x:180,y:0}).tied,true);
  assert.equal(game.turn,1);
  throwAt(game,{x:5,y:0});
  assert.equal(throwAt(game,{x:5.1,y:0}).tied,true);
  assert.equal(game.turn,0);
  throwAt(game,{x:18,y:0});
  assert.equal(throwAt(game,{x:8,y:0}).winner,1);
  assert.equal(game.deciding,false);
  assert.equal(game.first,1);
  assert.equal(game.turn,1);
  assert.equal(game.startScore,501);
  assert.deepEqual(game.players.map(player=>player.darts),[0,0]);
  assert.equal(game.darts.length,0);
});

test('career alternates after the actual starter and corks at the deciding leg',() => {
  const profile = fresh(); profile.trophies.push(0);
  startEvent(profile,1);
  assert.equal(eventConfig(profile).cork,true);
  profile.event.leg = 1; profile.event.wins = [1,0]; profile.event.lastFirst = 1;
  assert.deepEqual([eventConfig(profile).cork,eventConfig(profile).first],[false,0]);
  profile.event.leg = 2; profile.event.wins = [1,1];
  assert.equal(eventConfig(profile).cork,true);
});

test('reload restores cork, occupied positions and the turn immediately after Bust',() => {
  const {match,profile} = state({mode:'501',out:'double',cork:true});
  let game = match.game;
  throwAt(game,point(25,'D'));
  assert.equal(resumeSnapshot(parseSave(JSON.stringify(profile)).active).turn,1);
  throwAt(game,{x:150,y:0});
  throwAt(game,target);
  game = resumeSnapshot(parseSave(JSON.stringify(profile)).active);
  assert.equal(game.first,0);
  assert.equal(game.active.score,441);
  assert.equal(throwAt(game,target).dart.hit.label,'BOUNCE OUT');

  const checkout = dailyFor('2026-12-08').kind === 'checkout' ? dailyFor('2026-12-08') : dailyFor('2026-12-07');
  const daily = state(dailyConfig(checkout));
  const original = daily.match.game;
  // Keep throwing unique high targets until a Bust occurs.
  while (!original.bust && !original.result) {
    throwAt(original,{x:-9+9*original.darts.length,y:-95});
    if (original.turnEnded && !original.bust) original.advance();
  }
  assert.ok(original.bust);
  const copied = resumeSnapshot(parseSave(JSON.stringify(daily.profile)).active);
  assert.equal(copied.round,original.round+1);
  assert.equal(copied.active.score,original.active.score);
  assert.deepEqual(copied.darts,[]);
});

test('settlement is consumed once and generates a matching best-score replay',() => {
  const {match,profile} = state({mode:'count'});
  for (let i=0;i<24;i++) {
    throwAt(match.game,i%3 === 1 ? target : {x:-7,y:-95});
    if (match.game.turnEnded && !match.game.result) match.game.advance();
  }
  const summary = settleMatch(profile,match);
  const gold = profile.gold;
  assert.equal(summary.record.score,960);
  assert.equal(settleMatch(profile,match),null);
  assert.equal(profile.gold,gold);
  assert.equal(profile.active,null);
  const restored = parseSave(JSON.stringify(profile));
  assert.equal(restored.bestReplay,id);
  const frames = framesFor(restored.replays[0]);
  assert.equal(frames.length,24);
  assert.equal(frames[2].dart.hit.label,'BOUNCE OUT');
  assert.equal(frames.at(-1).scores[0],summary.record.score);
});

test('the Hong Kong date selects a stable challenge and the best result writes no regular prize',() => {
  assert.equal(dateKey(new Date('2026-12-06T16:05:00Z')),'2026-12-07');
  assert.equal(dailyFor('2026-02-31'),null);
  const day = ['2026-12-07','2026-12-08'].map(dailyFor).find(d => d.kind === 'power');
  const {match,profile} = state(dailyConfig(day));
  for (let i=0;i<24;i++) {
    throwAt(match.game,i%3 === 0 ? point(25,'D') : i%3 === 1 ? point(20,'S') : point(20,'T'));
    if (match.game.turnEnded && !match.game.result) match.game.advance();
  }
  assert.equal(settleMatch(profile,match).record.score,880);
  assert.equal(profile.gold,150);
  const loaded = parseSave(JSON.stringify(profile));
  assert.equal(loaded.dailyBest[day.date].score,880);
  assert.equal(loaded.replays[0].config.daily.date,day.date);
  assert.equal(isDailyBetter({...day,kind:'checkout'},{score:0,darts:4},{score:0,darts:5}),true);
});

test('v1 save migration preserves existing career, ownership and Count-Up best without a fake replay',() => {
  const old = {...fresh(),version:1,gold:870,owned:['brass','silver'],equipped:'silver',
    event:{index:0,stage:0,leg:0,wins:[0,0]}};
  old.stats.high = 615;
  const profile = parseSave(JSON.stringify(old));
  assert.equal(profile.version,2);
  assert.equal(profile.gold,870);
  assert.equal(profile.equipped,'silver');
  assert.equal(profile.stats.high,615);
  assert.equal(profile.bestReplay,null);
  assert.equal(profile.event.index,0);
});
