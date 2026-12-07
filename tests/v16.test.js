import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../js/game.js';
import {point} from '../js/scoring.js';
import {pressureConfig} from '../js/challenges.js';
import {makeSnapshot,settleMatch,framesFor,resumeSnapshot,highlights} from '../js/session.js';
import {fresh,parseSave} from '../js/save.js';

const cast = (game,p) => game.throw(p,p);
const session = game => ({game,id:'ef'.repeat(12),equipment:{equipped:'brass',parts:{}}});

test('most adjacent shots are unchanged or brush, while exact impact can bounce',() => {
  const pin = {x:0,y:-96};
  let brushes = 0, bounces = 0;
  for (let x=-7;x<=7;x++) for(let y=-7;y<=7;y++) {
    const game = new Game({mode:'count',rules:2});
    cast(game,pin);
    const entry = {x,y:pin.y+y};
    const preview = game.preview(entry);
    assert.deepEqual(preview,game.preview(entry));
    const {dart} = cast(game,entry);
    assert.deepEqual(dart.landing,preview.landing);
    assert.equal(dart.hit.label,preview.hit.label);
    if (dart.contact === 'brush') brushes++;
    if (dart.contact === 'bounce') bounces++;
    if (!dart.contact) assert.deepEqual(dart.landing,entry);
  }
  assert.ok(brushes > 20);
  assert.equal(bounces,1);
});

test('a brush can leave a dart in the original bed or cross into another scoring ring',() => {
  const same = new Game({mode:'count',rules:2});
  cast(same,{x:0,y:-96});
  const contact = cast(same,{x:2.8,y:-96}).dart;
  assert.equal(contact.contact,'brush');
  assert.equal(contact.hit.label,'T20');
  assert.notDeepEqual(contact.entry,contact.landing);
  const shifted = new Game({mode:'count',rules:2});
  cast(shifted,{x:0,y:-89});
  const change = cast(shifted,{x:0,y:-87.4}).dart;
  assert.equal(change.hit.label,'S20');
  assert.equal(shifted.active.score,80);
  assert.equal(shifted.darts[0].hit.label,'T20');
});

test('the third dart can contact either planted dart, and the next visit starts clear',() => {
  for (const x of [-9,9]) {
    const game = new Game({mode:'count',rules:2});
    cast(game,{x:-9,y:-95});
    cast(game,{x:9,y:-95});
    const entry = {x:x+2.5,y:-95};
    assert.equal(cast(game,entry).dart.contact,'brush');
    game.advance();
    assert.equal(cast(game,entry).dart.contact,null);
  }
});

test('finds highlights and plays a legacy replay by its original contact rules',() => {
  const profile = fresh();
  const old = session(new Game({mode:'count',rules:1}));
  for (let i=0;i<24;i++) {
    cast(old.game,{x:[0,3,10][i%3],y:-95});
    if(old.game.turnEnded) old.game.advance();
  }
  const snap = makeSnapshot(old);
  profile.replays.push(snap);
  const decoded = parseSave(JSON.stringify(profile)).replays[0];
  assert.equal(decoded.rules,1);
  assert.equal(resumeSnapshot(decoded).players[0].score,960);
  const frames = framesFor(decoded);
  assert.equal(frames[1].dart.contact,'bounce');
  assert.deepEqual(highlights(frames),[{name:'彈鏢',index:1},{name:'最後一鏢',index:23}]);
});

test('pressure 96 starts against D16, records a best and never pays career gold',() => {
  const profile=fresh();
  const match=session(new Game(pressureConfig('checkout-96')));
  profile.active=makeSnapshot(match);
  assert.deepEqual(match.game.players.map(p=>p.score),[96,32]);
  cast(match.game,point(20,'T'));
  const resumed=resumeSnapshot(parseSave(JSON.stringify(profile)).active);
  assert.equal(resumed.active.score,36);
  assert.equal(cast(match.game,point(18,'D')).result.winner,0);
  assert.equal(settleMatch(profile,match).pressureBest,true);
  assert.equal(profile.pressureBest['checkout-96'].darts,2);
  assert.equal(profile.gold,150);
  const frames=framesFor(profile.replays[0]);
  assert.deepEqual(highlights(frames),[{name:'決勝結鏢',index:1}]);
});

test('pressure Cricket can be turned around by closing 20 and scoring Bull',() => {
  const game=new Game(pressureConfig('cricket-save'));
  cast(game,point(20));
  assert.equal(game.active.marks[20],3);
  assert.equal(cast(game,point(25)).result.winner,0);
  assert.equal(game.active.score,25);
});

test('pressure allows only one player visit when the AI misses its response',() => {
  const game=new Game(pressureConfig('checkout-96'));
  const miss={x:168,y:0};
  for(let i=0;i<3;i++) cast(game,miss);
  game.advance();
  for(let i=0;i<3;i++) cast(game,miss);
  assert.equal(game.result.winner,1);
  assert.equal(game.round,1);
});
