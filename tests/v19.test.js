import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../js/game.js';
import {hitAt,point,TARGETS} from '../js/scoring.js';
import {sweep,sweepAt,scanWindow} from '../js/throw.js';
import {DEFENSE,eventConfig,eventFor,settle,startEvent} from '../js/career.js';
import {fresh,parseSave} from '../js/save.js';
import {makeSnapshot,resumeSnapshot} from '../js/session.js';

const gear = {speed:1,axisX:1,axisY:1};
const cast = (game,p) => game.throw(p,p);
const matchId = 'ef'.repeat(12);

test('Brass Rookie has a tighter T20 timing window and repeatable but varied scans',() => {
  const scan = sweep(matchId,0,'Y','competitive',gear);
  assert.deepEqual(scan,sweep(matchId,0,'Y','competitive',gear));
  assert.ok(new Set(Array.from({length:20},(_,i) => sweep(matchId,i,'Y','competitive',gear).direction)).size === 2);
  assert.notEqual(sweepAt(scan,0),sweepAt(sweep(matchId,1,'Y','competitive',gear),0));
  assert.ok(Math.abs(sweepAt(scan,0)-sweepAt(scan,scan.period)) < 1e-8);
  const legacy = sweep(matchId,0,'Y','arcade',gear,{legacy:true});
  assert.equal(legacy.phase,810);
  assert.ok(scanWindow('Y',16,scan.speed) > 47 && scanWindow('Y',16,scan.speed) < 49);
  assert.ok(scanWindow('Y',16,legacy.speed) > 74);
  assert.equal(sweep(matchId,0,'X','champion',gear).limited,true);
  assert.equal(sweep(matchId,0,'X','champion',gear,{practice:true}).limited,false);
});

test('the projected shape distinguishes dart parts and only a direct tip collision bounces',() => {
  const game = new Game({mode:'count'});
  const pin = cast(game,{x:0,y:-96}).dart;
  const {angle,length} = pin.pose;
  for (const [ratio,part] of [[.11,'tip'],[.36,'barrel'],[.6,'shaft'],[.9,'flight']]) {
    const entry = {x:pin.landing.x+Math.cos(angle)*length*ratio,y:pin.landing.y+Math.sin(angle)*length*ratio};
    const result = game.preview(entry);
    assert.equal(result.contact,'brush');
    assert.equal(result.contacts[0].part,part);
    assert.notDeepEqual(result.landing,entry);
  }
  assert.equal(game.preview(pin.landing).contact,'bounce');
  assert.equal(game.preview({x:-12,y:-96}).contact,null);
  const second = cast(game,{x:-12,y:-96}).dart;
  assert.equal(game.preview(second.landing).contacts[0].pin,1);
  assert.equal(game.preview(pin.landing).contacts[0].pin,0);
});

test('a deflected T20 can score as S20 and that path survives save and reload',() => {
  const game = new Game({mode:'count',difficulty:'competitive'});
  const entry = {x:-1,y:-87};
  cast(game,{x:0,y:-89});
  assert.equal(hitAt(entry).label,'T20');
  assert.equal(cast(game,entry).dart.hit.label,'S20');
  assert.equal(game.active.score,80);
  const state = makeSnapshot({game,id:matchId,equipment:{equipped:'brass',parts:{}}});
  const restored = resumeSnapshot(parseSave(JSON.stringify({...fresh(),active:state})).active);
  assert.deepEqual(restored.darts,game.darts);
  assert.equal(restored.active.score,80);
});

test('old champions enter a new season and can retry a stage without replaying prior wins',() => {
  const old = {...fresh(),trophies:[0,1,2,3,4]};
  delete old.season;
  delete old.settings.difficulty;
  const profile = parseSave(JSON.stringify(old));
  assert.equal(profile.settings.difficulty,'competitive');
  assert.equal(startEvent(profile,DEFENSE),true);
  const firstDraw = eventFor(DEFENSE,profile.event.season).opponents;
  assert.equal(profile.event.season.seed,4);
  const leg = winner => {
    const game = new Game(eventConfig(profile));
    game.result = {winner,reason:'checkout'};
    return settle(profile,game).progress;
  };
  leg(0);
  assert.equal(leg(0),'晉級 · 準決賽');
  leg(1);
  assert.equal(leg(1),'可重打 · 準決賽');
  assert.equal(profile.event.stage,1);
  assert.equal(profile.event.leg,0);
  assert.deepEqual(profile.event.wins,[0,0]);
  assert.deepEqual(parseSave(JSON.stringify(profile)).event,profile.event);
  leg(0);
  assert.equal(leg(0),'晉級 · 衛冕決賽');
  leg(0);
  leg(0);
  assert.equal(leg(0),'衛冕冠軍');
  assert.deepEqual(profile.season,{year:2,seed:2,titles:[{year:1,seed:4,losses:2,difficulty:'competitive'}]});
  assert.equal(profile.event,null);
  assert.equal(startEvent(profile,DEFENSE),true);
  assert.notDeepEqual(eventFor(DEFENSE,profile.event.season).opponents,firstDraw);
  assert.deepEqual(profile.trophies,old.trophies);
});

test('match point follows Double Out and Cricket scoring without changing either player',() => {
  const game = new Game({mode:'501',out:'double'});
  game.players[1].score = 32;
  assert.equal(game.onMatchPoint(1),true);
  assert.equal(game.canClinch(1,hitAt(point(16,'D'))),true);
  game.players[1].score = 39;
  assert.equal(game.onMatchPoint(1),false);

  const cricket = new Game({mode:'cricket'});
  for (const target of TARGETS) cricket.players[1].marks[target] = target === 25 ? 2 : 3;
  cricket.players[0].score = 25;
  const before = structuredClone(cricket.players);
  assert.equal(cricket.canClinch(1,hitAt(point(25,'S'))),false);
  assert.equal(cricket.canClinch(1,hitAt(point(25,'D'))),true);
  assert.equal(cricket.onMatchPoint(1),true);
  assert.deepEqual(cricket.players,before);
});
