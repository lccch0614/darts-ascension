import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ORDER, TARGETS, point, hitAt, checkout, roundAwards} from '../js/scoring.js';
import {Game,gameStats} from '../js/game.js';
import {scanPoint,SCAN_LIMIT} from '../js/throw.js';
import {DARTS,gearFor,buy} from '../js/equipment.js';
import {fresh,parseSave,load,save} from '../js/save.js';
import {startEvent,eventConfig,settle} from '../js/career.js';
import {aiThrow} from '../js/ai.js';

const cast = (game,n,ring) => game.throw(point(n,ring),point(n,ring));

test('geometry, 20 sectors, split/fat bull and miss',() => {
  for (const n of ORDER) for (const [ring,m] of [['S',1],['D',2],['T',3]]) {
    assert.deepEqual(hitAt(point(n,ring)),{n,m,score:n*m,label:ring+n});
  }
  assert.equal(hitAt(point(25)).score,25);
  assert.equal(hitAt(point(25,'D')).score,50);
  assert.equal(hitAt(point(25),true).score,50);
  assert.equal(hitAt({x:160,y:-10}).score,0);
});
test('501 checkout validity, Bust and restoration of entire visit',() => {
  const game = new Game({mode:'501',out:'double'});
  game.active.score = game.startScore = 61;
  cast(game,20,'S');
  assert.equal(game.active.score,41);
  const result = cast(game,20,'D');
  assert.equal(game.active.score,61);
  assert.equal(game.active.points,0);
  assert.equal(game.active.darts,2);
  assert.ok(result.awards.includes('Bust'));
  game.advance();
  assert.equal(game.turn,1);
  assert.equal(game.round,1);
});
test('open, double and master finishes including fat bull identity',() => {
  for (const [out,score,n,ring,win,fat=false] of [
    ['open',1,1,'S',true], ['double',60,20,'T',false],
    ['master',60,20,'T',true], ['master',40,20,'D',true],
    ['double',50,25,'D',true], ['double',50,25,'S',false,true],
    ['open',50,25,'S',true,true], ['open',20,20,'D',false]
  ]) {
    const game = new Game({mode:'501',out,fat});
    game.active.score = game.startScore = score;
    const result = cast(game,n,ring);
    assert.equal(result.result?.winner,win ? 0 : undefined);
    if (!win) assert.equal(game.active.score,score);
  }
});
test('checkout returns legal, shortest routes for standard finishes',() => {
  assert.equal(checkout(170,2,'double',false),null);
  assert.deepEqual(checkout(170,3,'double',false).map(s=>s.h.label),['T20','T20','D-BULL']);
  assert.equal(checkout(169,3,'double',false),null);
  assert.equal(checkout(1,3,'double',false),null);
  assert.equal(checkout(1,1,'open',false)[0].h.score,1);
  assert.equal(checkout(40,3,'double',false)[0].h.label,'D20');
});
test('Cricket excess marks score only while opponent remains open and victory requires lead or tie',() => {
  const game = new Game({mode:'cricket'});
  cast(game,20,'D');
  cast(game,20,'T');
  assert.equal(game.active.marks[20],3);
  assert.equal(game.active.score,40);
  cast(game,25,'D'); game.advance();
  cast(game,20,'T'); cast(game,20,'T');
  assert.equal(game.active.score,0);
  cast(game,25,'D'); game.advance();
  assert.equal(cast(game,20,'T').dart.effective,0);
  assert.equal(game.active.score,40);
  assert.equal(gameStats(game,0).marks,7);
  game.rival.score = 78;
  for (const n of TARGETS) game.active.marks[n] = 3;
  assert.equal(cast(game,19,'S').result,null);
  const next = {...point(19,'S'),y:point(19,'S').y+7};
  assert.equal(game.throw(next,next).result.winner,0);
});
test('Count-Up is exactly 24 darts and Practice continues without settlement',() => {
  const game = new Game({mode:'count'});
  for (let i=0;i<24;i++) {
    const target = {x:[-8,0,8][i%3],y:-95};
    const result = game.throw(target,target);
    if (result.end && !result.result) game.advance();
  }
  assert.equal(game.round,8);
  assert.equal(game.players[0].score,1440);
  assert.equal(gameStats(game,0).ppd,60);
  assert.equal(game.players[0].awards['Ton 80'],8);
  assert.equal(game.result.winner,0);
  assert.equal(cast(game,20,'T'),null);
  const practice = new Game({mode:'practice',drill:'bull'});
  for (let i=0;i<48;i++) {
    const target = {x:[-6,0,6][i%3],y:0};
    if (practice.throw(target,target).end) practice.advance();
  }
  assert.equal(practice.result,null);
  assert.equal(practice.players[0].trained,48);
});
test('Award categories, overlap precedence and Cricket eligibility',() => {
  const awards = (hits,mode='count',effective=3) => roundAwards(hits.map(([n,ring]) => ({hit:hitAt(point(n,ring)),effective})),mode);
  assert.deepEqual(awards([[25,'D'],[25,'S'],[25,'D']]),['Hat Trick']);
  assert.deepEqual(awards([[20,'T'],[20,'T'],[20,'T']]),['Ton 80']);
  assert.deepEqual(awards([[20,'T'],[19,'T'],[18,'T']],'cricket'),['White Horse']);
  assert.deepEqual(awards([[20,'T'],[19,'T'],[18,'T']],'cricket',0),[]);
  assert.deepEqual(awards([[20,'T'],[19,'T'],[18,'T']]),['High Ton']);
  assert.deepEqual(awards([[20,'D'],[19,'D'],[18,'D']]),['Low Ton']);
  assert.deepEqual(awards([[18,'D'],[18,'D'],[18,'D']]),['Three in a Bed']);
});
test('lock-only axes can reach center, the board edges and the miss margin',() => {
  const gear = gearFor(fresh());
  assert.equal(scanPoint(0,'X',gear.speed),-SCAN_LIMIT);
  assert.equal(scanPoint(860,'X',gear.speed),0);
  assert.equal(scanPoint(1570,'Y',gear.speed),SCAN_LIMIT);
  assert.equal(scanPoint(3440,'X',gear.speed),-SCAN_LIMIT);
  const advanced = gearFor({...fresh(),equipped:DARTS[4].id});
  assert.ok(scanPoint(860,'X',advanced.speed) < 0);
});

test('career settles gold, unlocks stages, awards trophies and exclusive equipment',() => {
  const profile = fresh();
  assert.equal(startEvent(profile,2),false);
  assert.equal(startEvent(profile,0),true);
  const win = () => {
    const game = new Game({...eventConfig(profile),cork:false});
    game.turn = 0;
    if (game.mode === 'cricket') for (const n of TARGETS) game.active.marks[n] = n === 20 ? 0 : 3;
    else game.active.score = game.startScore = 40;
    cast(game,20,game.mode === 'cricket' ? 'T' : 'D');
    const summary = settle(profile,game);
    assert.equal(summary.record.winner,0);
    return summary;
  };
  win();
  assert.equal(profile.gold,575);
  assert.deepEqual(profile.trophies,[0]);
  assert.equal(buy(profile,'silver'),true);
  assert.equal(buy(profile,'silver'),false);
  assert.equal(startEvent(profile,1),true);
  win(); win();
  assert.ok(profile.ownedParts.includes('jade'));
  assert.deepEqual(profile.trophies,[0,1]);
  assert.equal(startEvent(profile,2),true);
  win(); win();
  assert.equal(profile.event.stage,1);
  assert.equal(eventConfig(profile).level,3);
  win(); win();
  for (const index of [3,4]) {
    assert.equal(startEvent(profile,index),true);
    for (let leg=0;leg<6;leg++) win();
  }
  assert.deepEqual(profile.trophies,[0,1,2,3,4]);
  assert.ok(profile.owned.includes('crown'));
  assert.equal(profile.event,null);
});
test('save validates, migrates v0 and restores previous valid state',() => {
  const storage = new Map();
  globalThis.localStorage = {getItem:key=>storage.get(key), setItem:(key,value)=>storage.set(key,value)};
  const p = fresh();
  save(p);
  p.name = '香港玩家'; p.gold = 810; save(p);
  assert.equal(load().profile.name,'香港玩家');
  storage.set('darts-ascension','{');
  assert.equal(load().profile.gold,150);
  assert.match(load().notice,/備份/);
  assert.equal(parseSave(JSON.stringify({version:0,name:'舊玩家',gold:45})).version,2);
  const legacy = parseSave(JSON.stringify({...fresh(),settings:{skip:true,reduced:true}}));
  assert.equal(legacy.settings.skip,true);
  assert.equal(legacy.settings.skipFlight,false);
  assert.throws(() => parseSave(JSON.stringify({version:900})));
  assert.throws(() => parseSave('null'));
});
test('AI chooses a valid checkout or active Cricket target and throws through geometry',() => {
  const game = new Game({mode:'501',out:'double',level:5});
  game.active.score = game.startScore = 32;
  const shot = aiThrow(game,5,() => .41);
  assert.equal(hitAt(shot.aim).label,'D16');
  assert.notDeepEqual(shot.landing,shot.aim);
  const cricket = new Game({mode:'cricket',level:5});
  cricket.active.marks[20] = cricket.rival.marks[20] = 3;
  assert.notEqual(hitAt(aiThrow(cricket,5,() => .41).aim).n,20);
});
