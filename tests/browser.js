import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {point,checkout,hitAt} from '../js/scoring.js';
import {framesFor,resumeSnapshot} from '../js/session.js';
import {fresh} from '../js/save.js';

const cdp = process.env.DARTS_CDP ?? 'http://127.0.0.1:9237';
const url = process.env.DARTS_URL ?? 'http://127.0.0.1:8237';
const dest = process.env.DARTS_SHOTS ?? '/tmp/darts-screens';
await mkdir(dest,{recursive:true});
const target = await (await fetch(cdp+'/json/new?about:blank',{method:'PUT'})).json();
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve,reject) => {
  socket.addEventListener('open',resolve,{once:true});
  socket.addEventListener('error',reject,{once:true});
});
const handlers = new Map();
let flightFrames;
const errors = [];
let id = 0;
function call(method,params={}) {
  return new Promise((resolve,reject) => {
    handlers.set(++id,{resolve,reject});
    socket.send(JSON.stringify({id,method,params}));
  });
}
socket.addEventListener('message',message => {
  const response = JSON.parse(message.data);
  const handler = handlers.get(response.id);
  if (handler) {
    handlers.delete(response.id);
    if (response.error) handler.reject(new Error(JSON.stringify(response.error)));
    else handler.resolve(response.result);
  }
  if (response.method === 'Page.screencastFrame') {
    flightFrames?.push(response.params.data);
    call('Page.screencastFrameAck',{sessionId:response.params.sessionId}).catch(() => {});
  }
  if (response.method === 'Runtime.exceptionThrown') errors.push(response.params.exceptionDetails);
  if (response.method === 'Log.entryAdded' && response.params.entry.level === 'error') errors.push(response.params.entry);
  if (response.method === 'Runtime.consoleAPICalled' && response.params.type === 'error') errors.push(response.params.args);
});
async function evalIn(expression) {
  const response = await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
  if (response.exceptionDetails) throw new Error(JSON.stringify(response.exceptionDetails));
  return response.result.value;
}
const wait = ms => new Promise(resolve => setTimeout(resolve,ms));
async function until(expression, timeout=15000) {
  const end = Date.now()+timeout;
  while (Date.now() < end) {
    const value = await evalIn(expression);
    if (value) return value;
    await wait(29);
  }
  throw new Error('Timeout: '+expression);
}
const q = selector => `document.querySelector(${JSON.stringify(selector)})`;
const read = selector => evalIn(`${q(selector)}?.textContent.trim()`);
const action = (key,value) => `[data-action="${key}"]${value === undefined ? '' : `[data-value="${value}"]`}`;
async function touch(x,y) {
  await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
  await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
}
async function center(selector) {
  return evalIn(`(() => {
    const el = ${q(selector)};
    if (!el || el.disabled) throw Error('Missing or disabled: '+${JSON.stringify(selector)});
    if (el.getBoundingClientRect().bottom > innerHeight - 15) el.scrollIntoView({block:'center'});
    const r = el.getBoundingClientRect(); return [r.x+r.width/2,r.y+r.height/2];
  })()`);
}
const tap = async selector => touch(...await center(selector));
const go = async key => {
  if (['home','career','quick','shop','more'].includes(key)) await tap('.mobile-nav '+action('nav',key));
  else {
    await tap('.mobile-nav '+action('nav','more'));
    await tap('#screen '+action('nav',key));
  }
  await evalIn('scrollTo(0,0)');
};
async function image(name) {
  await evalIn('document.fonts.ready.then(()=>true)');
  const shot = await call('Page.captureScreenshot',{format:'jpeg',quality:76,captureBeyondViewport:false});
  await writeFile(dest+'/'+name+'.jpg',Buffer.from(shot.data,'base64'));
}
async function size(label) {
  const dimensions = await evalIn(`[innerWidth,innerHeight,document.documentElement.scrollWidth,
    document.documentElement.scrollHeight,Math.round(document.querySelector('#throw-button').getBoundingClientRect().bottom)]`);
  assert.equal(dimensions[0],430);
  assert.equal(dimensions[1],932);
  assert.ok(dimensions[2] <= 430,JSON.stringify(dimensions));
  assert.ok(dimensions[3] <= 933 && dimensions[4] <= 932,JSON.stringify(dimensions));
  console.log(label+' viewport / page / controls:',dimensions.join('/'));
}
async function ready() {
  return until(`document.querySelector('#match-dialog')?.open ? 'result'
    : document.querySelector('#throw-button')?.textContent.endsWith('開始投擲') ? 'throw' : false`);
}
async function lockAxis(axis,coordinate,loc) {
  await evalIn(`new Promise((resolve,reject) => {
    const line = document.querySelector('.scan-${axis.toLowerCase()}');
    const attribute = ${JSON.stringify(axis === 'X' ? 'x1' : 'y1')};
    const target = ${coordinate};
    const until = performance.now() + 6400;
    const seek = () => {
      const value = Number(line.getAttribute(attribute));
      if (line.getAttribute('visibility') === 'visible' && Math.abs(value-target)<2.4) return resolve(true);
      if (performance.now() > until) return reject(Error('Could not time '+attribute+' at '+target+' (was '+value+')'));
      requestAnimationFrame(seek);
    };
    requestAnimationFrame(seek);
  })`);
  await touch(...loc);
}
const pins = () => evalIn(`Array.from(document.querySelectorAll('.dart-pin')).map(el => {
  const {e:x,f:y} = el.transform.baseVal.getItem(0).matrix;
  return {x,y};
})`);
async function cast(n,ring,{instant=false, aim}={}) {
  assert.equal(await ready(),'throw');
  if (!aim) {
    const center = point(n,ring);
    const occupied = await pins();
    const target = hitAt(center).label;
    aim = [[0,0],[-9,0],[9,0],[0,6],[0,-6],[-12,0],[12,0]].map(([x,y]) => ({x:center.x+x,y:center.y+y}))
      .find(p => hitAt(p).label === target && occupied.every(d => Math.hypot(d.x-p.x,d.y-p.y) > 8)) ?? center;
  }
  aim.x = Math.max(-166,Math.min(166,aim.x));
  aim.y = Math.max(-166,Math.min(166,aim.y));
  const button = await center('#throw-button');
  await touch(...button);
  await until(`document.querySelector('#throw-button').textContent === '鎖定 X 軸'`);
  if (!instant) await lockAxis('X',aim.x,button);
  else await touch(...button);
  await until(`document.querySelector('#throw-button').textContent === '鎖定 Y 軸並投出'`);
  await lockAxis('Y',aim.y,button);
}
async function setSelect(selector,value) {
  await evalIn(`${q(selector)}.value=${JSON.stringify(value)}; ${q(selector)}.dispatchEvent(new Event('change',{bubbles:true})); true`);
}
async function finishCork() {
  for (let i=0;i<8;i++) {
    if (!String(await read('#round')).startsWith('SIDE BULL')) { await ready(); return; }
    await ready();
    if (!String(await read('#round')).startsWith('SIDE BULL')) return;
    await cast(25,'D',{aim:point(25,'D')});
    await ready();
  }
  throw new Error('Side Bull did not decide a starter');
}

async function finish501(out,fat=false) {
  for (let i=0;i<36 && await ready() !== 'result';i++) {
    const score = Number(await read('.score-side strong'));
    const darts = 3-await evalIn('document.querySelectorAll("#dart-count .used").length');
    const hit = checkout(score,darts,out,fat)?.[0]?.h;
    if (hit) await cast(hit.n,' SDT'[hit.m]);
    else if (score > 60) await cast(20,'T');
    else {
      const setup = [20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1]
        .find(n => score-n >= (out === 'open' ? 1 : 2) && score-n <= 40) ?? 1;
      await cast(setup,'S');
    }
  }
  await until('document.querySelector("#match-dialog").open');
}

async function checkRoadmap() {
  await go('settings');
  await tap('[data-setting=skip]');
  await go('quick'); await tap(action('quick-start'));
  await size('Side Bull');
  assert.match(await read('#round'),/^SIDE BULL/);
  await image('side-bull');
  await finishCork();
  const session = () => evalIn('JSON.parse(localStorage.getItem("darts-ascension")).active');
  assert.ok((await session()).log.length >= 2);
  assert.equal(await read('.score-side strong'),'501');

  await cast(20,'T');
  await ready();
  assert.equal(await read('.score-side strong'),'441');
  const [occupied] = await pins();
  assert.ok(occupied);
  await call('Page.reload'); await until(q('.hero')+' !== null');
  await tap(action('resume'));
  await ready();
  assert.equal(await read('.score-side strong'),'441');
  assert.deepEqual(await pins(),[occupied]);
  const before = resumeSnapshot(await session());
  await cast(20,'T',{aim:{x:occupied.x+3,y:occupied.y+4}});
  await ready();
  const locked = (await session()).log.at(-1);
  const planned = before.preview({x:locked[0],y:locked[1]});
  assert.equal(await read('#dart-strip div:nth-child(2) b'),planned.hit.label);
  assert.equal(Number(await read('.score-side strong')),441-planned.hit.score);
  await image('contact-resume');

  await finish501('open');
  assert.equal(await read('#dialog-content h2'),'勝出');
  const won = await evalIn('JSON.parse(localStorage.getItem("darts-ascension"))');
  assert.equal(won.active,null);
  assert.equal(won.stats.wins,1);
  await tap(action('replay'));
  assert.match(await read('#replay-result'),/Side Bull/);
  await tap(action('replay-step','1'));
  assert.match(await read('#replay-result'),/先手|重擲/);
  const frame = framesFor(won.replays[0]).findIndex(frame => !frame.cork)+2;
  await evalIn(`(() => {
    const el=document.querySelector('#replay-position');
    el.value=${frame}; el.dispatchEvent(new Event('input',{bubbles:true}));
  })()`);
  assert.match(await read('#replay-result'),new RegExp(planned.hit.label));
  await image('match-replay');
  await tap(action('replay-back'));
  await call('Page.reload'); await until(q('.hero')+' !== null');
  const after = await evalIn('JSON.parse(localStorage.getItem("darts-ascension"))');
  assert.equal(after.gold,won.gold);
  assert.equal(after.records.length,1);

  await tap('#screen '+action('nav','daily'));
  const headline = await read('.panel h2');
  await image('daily');
  await tap(action('daily-start'));
  await size('Daily');
  assert.doesNotMatch(await read('#round'),/SIDE BULL/);
  if (headline.includes('Double Out')) await finish501('double');
  else {
    for (let i=0;i<24;i++) await cast(i%3 === 0 ? 25 : 20,i%3 === 0 ? 'D' : i%3 === 1 ? 'S' : 'T');
    await until('document.querySelector("#match-dialog").open');
    assert.ok(Number(await read('.result-score')) >= 600);
  }
  await tap(action('match-return'));
  const dailySave = await evalIn('JSON.parse(localStorage.getItem("darts-ascension"))');
  assert.equal(Object.keys(dailySave.dailyBest).length,1);
  assert.equal(dailySave.gold,won.gold);
  await call('Page.reload'); await until(q('.hero')+' !== null');
  await tap('#screen '+action('nav','daily'));
  await tap(action('replay'));
  assert.match(await read('#replay-result'),/第 1 回合/);
  assert.deepEqual(errors,[]);
  console.log('PASS — Side Bull, mid-visit reload, contact scoring, completed 501, single payout, daily best and replay.');
}

async function full501(out,fat=false,deliberateBust=false) {
  await go('quick');
  await tap(action('mode','501'));
  await setSelect('#out',out);
  if (fat && !await evalIn('document.querySelector("#fat").checked')) await tap('#fat');
  if (!fat && await evalIn('document.querySelector("#fat").checked')) await tap('#fat');
  await tap(action('quick-start'));
  await size('501 '+out);
  await finishCork();
  if (out === 'double') await image('501');
  let sawBust = false;
  let round = "";
  let start = 501;
  for (let i=0;i<37;i++) {
    if (await ready() === 'result') break;
    const score = Number((await read('.score-side strong')).replaceAll(',',''));
    const currentRound = await read('#round');
    if (round !== currentRound) { round = currentRound; start = score; }
    const remaining = 3 - await evalIn('document.querySelectorAll("#dart-count .used").length');
    if (deliberateBust && score <= 101 && score > 60 && !sawBust && remaining >= 2) {
      await cast(20,'T'); await ready();
      const after = Number(await read('.score-side strong'));
      if (after < 60) {
        await cast(20,'T'); await ready();
        const restored = await read('.score-side strong');
        sawBust = Number(restored) === start;
      }
      continue;
    }
    const p = checkout(score,remaining,out,fat)?.[0]?.h;
    if (p) await cast(p.n,' SDT'[p.m]);
    else if (score > 61) await cast(20,'T');
    else if (score > 40) await cast(score-32,'S');
    else await cast(score-32 > 0 ? score-32 : score-2,'S');
  }
  await until('document.querySelector("#match-dialog").open');
  assert.equal(await read('#dialog-content h2'),'勝出');
  if (deliberateBust) assert.equal(sawBust,true);
  console.log('501 '+out+(fat ? ' Fat Bull' : '')+': '+await read('.result-score')+(sawBust ? ' / Bust restored' : ''));
  await tap(action('match-return'));
}

async function checkThrowEffects() {
  await go('settings');
  await tap('[data-setting=skip]');
  await go('training');
  await tap(action('drill','triple'));
  await size('Practice flight');
  const record = process.env.DARTS_RECORD_FLIGHT === '1';
  if (record) {
    flightFrames = [];
    await call('Page.startScreencast',{format:'jpeg',quality:67,maxWidth:430,maxHeight:932,everyNthFrame:1});
  }
  await cast(20,'T');
  assert.equal(await evalIn('document.querySelector("#fx").dataset.flight'),'full');
  assert.equal(await read('#dart-strip b'),'—');
  await until(`(() => {
    const canvas = document.querySelector('#fx');
    return canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data
      .some((value,i) => i % 4 === 3 && value > 160);
  })()`);
  await ready();
  assert.equal(await read('#dart-strip b'),'T20');
  assert.equal(await read('.strike-cue'),'T20');
  assert.equal(await evalIn('document.querySelectorAll(".dart-pin .dart-settle").length'),1);
  if (record) {
    await wait(680);
    await call('Page.stopScreencast');
    assert.ok(flightFrames.length >= 8);
    const frames = flightFrames;
    flightFrames = null;
    await Promise.all(frames.map((jpeg,i) =>
      writeFile(dest+'/flight-'+String(i).padStart(3,'0')+'.jpg',Buffer.from(jpeg,'base64'))));
    console.log('Recorded flight and impact frames:',frames.length);
  }

  await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await cast(20,'T');
  assert.equal(await evalIn('document.querySelector("#fx").dataset.flight'),'reduced');
  await ready();
  assert.equal(await evalIn('document.querySelector(".strike-cue").dataset.motion'),'reduced');
  assert.equal(await evalIn('document.querySelectorAll(".dart-settle").length'),0);
  assert.equal(await evalIn('document.querySelectorAll(".dart-pin").length'),2);
  await call('Emulation.setEmulatedMedia',{features:[]});

  await cast(0,'S',{aim:{x:180,y:0}});
  await until('document.querySelector(".strike-cue[data-hit=miss]")?.textContent === "MISS"');
  assert.equal(await evalIn('document.querySelectorAll(".dart-pin").length'),2);
  await ready();
  await tap(action('leave'));

  await go('settings');
  await tap('[data-setting=skipFlight]');
  await go('training');
  await tap(action('drill','triple'));
  await cast(20,'T');
  await ready();
  assert.equal(await read('#dart-strip b'),'T20');
  assert.equal(await evalIn('!!document.querySelector("#fx[data-flight],.strike-cue,.dart-settle")'),false);
  await tap(action('leave'));
  await go('settings');
  await tap('[data-setting=skipFlight]');
  await go('quick');
  await tap(action('quick-start'));
  await finishCork();
  for (let i=0;i<3;i++) await cast(20,'T');
  await until('document.querySelector("#turn").classList.contains("opponent") && document.querySelector("#fx").dataset.flight === "full"');
  assert.deepEqual(errors,[]);
  console.log('PASS — full flight, pin, impact, reduced motion, miss, explicit skip and AI flight.');
}

async function checkV16() {
  await go('training');
  await tap(action('drill','triple'));
  await size('Axis training');
  const board = await center('.board');
  await touch(...board);
  assert.equal(await read('#throw-button'),'開始投擲');
  assert.equal(await read('#aim-label'),'—');
  const button = await center('#throw-button');
  await touch(...button);
  await until('document.querySelector(".scan-x").getAttribute("visibility") === "visible"');
  await image('dual-axis-x');
  await lockAxis('X',0,button);
  await until('document.querySelector(".scan-dot").getAttribute("visibility") === "visible"');
  await image('dual-axis-y');
  await lockAxis('Y',-96,button);
  await ready();
  assert.equal(await read('#dart-strip b'),'T20');
  let brushed;
  for (let i=0;i<7 && !brushed;i++) {
    const occupied = (await pins())[0];
    await cast(20,'T',occupied ? {aim:{x:occupied.x+2,y:occupied.y+7}} : {});
    await ready();
    brushed = await evalIn('document.querySelector(".strike-cue[data-hit=brush]")?.textContent');
  }
  assert.ok(brushed);
  await image('brush');
  await tap(action('leave'));
  console.log('PASS — board touch ignored; X/Y guides and '+brushed+'.');

  await go('pressure');
  await tap(action('pressure-start','checkout-96'));
  await until('document.querySelector("#award.show")?.dataset.type === "DECIDING LEG"');
  await image('pressure-intro');
  await tap(action('skip-effect'));
  await ready();
  assert.deepEqual(await evalIn('Array.from(document.querySelectorAll(".score-side strong"),el=>Number(el.textContent))'),[96,32]);
  for(let i=0;i<3 && await ready() !== 'result';i++) {
    const left=Number(await read('.score-side strong'));
    const route=checkout(left,3-i,'double',false);
    if (!route) break;
    await cast(route[0].h.n,' SDT'[route[0].h.m]);
    await until('document.querySelector("#award.show")?.dataset.type === "MATCH POINT" || document.querySelector("#throw-button").textContent === "開始投擲" || document.querySelector("#match-dialog").open');
    if (await evalIn('document.querySelector("#award.show")?.dataset.type === "MATCH POINT"')) {
      await image('match-point');
      await tap(action('skip-effect'));
      break;
    }
  }
  assert.equal(await ready(),'result');
  assert.equal(await read('#dialog-content h2'),'勝出');
  await tap(action('replay'));
  await tap('[data-action="replay-jump"]');
  assert.match(await read('#replay-result'),/0 : 32/);
  await image('highlight');
  await tap(action('replay-back'));
  await call('Page.reload');
  await until(q('.hero')+' !== null');
  await go('pressure');
  assert.match(await read('.pressure-card'),/最佳/);
  await tap(action('pressure-start','cricket-save'));
  await until('document.querySelector("#award.show")?.dataset.type === "DECIDING LEG"');
  await tap(action('skip-effect'));
  await ready();
  await size('Pressure Cricket');
  assert.deepEqual(await evalIn('Array.from(document.querySelectorAll(".score-side strong"),el=>Number(el.textContent))'),[0,25]);
  await cast(20,'S');
  await ready();
  await cast(25,'S',{aim:{x:15,y:0}});
  await until('document.querySelector("#award.show")?.dataset.type === "MATCH POINT"');
  await tap(action('skip-effect'));
  assert.equal(await ready(),'result');
  assert.equal(await read('#dialog-content h2'),'勝出');
  await tap(action('match-return'));

  await go('quick'); await tap(action('quick-start'));
  await cast(25,'D');
  await until('document.querySelector("#award.show")?.dataset.type === "SIDE BULL"');
  assert.match(await read('#award span'),/先手|重擲/);
  await image('side-bull-reveal');
  await tap(action('skip-effect'));
  await finishCork();
  assert.deepEqual(errors,[]);
  console.log('PASS — 96 checkout, Cricket comeback, replay jump, reload, and Side Bull reveal.');
}

async function checkV19() {
  assert.match(await evalIn('document.title'),/v1\.9/);
  await go('training');
  assert.equal(await evalIn(`${q('[data-setting="difficulty"]')}.value`),'competitive');
  await tap('#screen '+action('nav','lab'));
  assert.equal(await evalIn(`document.querySelectorAll(${JSON.stringify(action('lab-start'))}).length`),4);
  await tap(action('lab-start','legacy'));
  await size('60-dart lab');
  await tap('.board');
  assert.equal(await ready(),'throw');
  await cast(20,'T');
  assert.equal(await ready(),'throw');
  assert.match(await read('#match-tip'),/T20 · 1 \/ 20/);
  await tap(action('leave'));
  assert.match(await read('#screen h1'),/60 鏢校準/);
  await image('v1.9-accuracy-lab');

  await go('quick');
  await setSelect('[data-setting="difficulty"]','champion');
  await tap(action('mode','count'));
  await tap(action('quick-start'));
  await size('Champion Count-Up');
  await tap('#throw-button');
  assert.equal(await evalIn(`${q('#sweep-clock')}.hidden`),false);
  await tap(action('match-info'));
  await wait(2300);
  assert.equal(await evalIn(`${q('#match-dialog')}.open`),true);
  assert.equal(await read('#throw-button'),'鎖定 X 軸');
  await tap(action('close-dialog'));
  await until(`${q('#match-tip')}?.textContent.includes('鎖定超時')`);
  await ready();
  assert.equal(await evalIn(`JSON.parse(localStorage.getItem('darts-ascension')).active.log.length`),1);
  assert.equal(await read('#dart-strip div:first-child b'),'MISS');
  await image('v1.9-champion-timeout');

  const old = {...fresh(),trophies:[0,1,2,3,4]};
  delete old.season;
  delete old.settings.difficulty;
  await evalIn(`localStorage.setItem('darts-ascension',${JSON.stringify(JSON.stringify(old))}); true`);
  await call('Page.reload');
  await until(q('.hero')+' !== null');
  await go('career');
  assert.match(await read('.pressure-card h2'),/第 1 季 · 第 4 種子/);
  assert.equal(await evalIn(`document.querySelectorAll('.season-line li').length`),3);
  await image('v1.9-title-defense');
  await tap(action('event-start','5'));
  assert.match(await read('#round'),/^SIDE BULL/);
  assert.equal(await evalIn(`JSON.parse(localStorage.getItem('darts-ascension')).active.config.season.year`),1);
  await call('Page.reload');
  await until(q('.resume-card')+' !== null');
  await tap(action('resume'));
  assert.match(await read('#round'),/^SIDE BULL/);

  const testProfile = fresh();
  testProfile.settings = {...testProfile.settings,difficulty:'arcade',skip:true,skipFlight:true};
  await evalIn(`localStorage.setItem('darts-ascension',${JSON.stringify(JSON.stringify(testProfile))}); true`);
  await call('Page.reload');
  await until(q('.hero')+' !== null');
  await go('pressure');
  await tap(action('pressure-start','checkout-96'));
  assert.match(await read('#turn'),/對手一鏢可勝/);
  assert.equal(await evalIn(`${q('.turn-line')}.dataset.threat`),'true');
  await image('v1.9-match-point');
  assert.deepEqual(errors,[]);
  console.log('v1.9 mobile: dual-axis-only interaction, legacy benchmark, Champion timer/pause/MISS, old champion migration, Side Bull resume, and match-point warning passed');
}

async function checkModes(mode) {
  await go('settings');
  await tap('[data-setting=skip]');
  await tap('[data-setting=skipFlight]');
  await go('quick');
  await tap(action('mode',mode));
  await tap(action('quick-start'));
  await size(mode);
  if (mode === 'count') {
    for (let i=0;i<24;i++) await cast(3,'T');
    assert.equal(await ready(),'result');
    const stored=await evalIn('JSON.parse(localStorage.getItem("darts-ascension"))');
    assert.equal(stored.stats.scoreDarts,24);
    assert.ok(stored.stats.high >= 120);
    console.log('Count-Up · '+stored.stats.high+' on 24 darts.');
  } else {
    await finishCork();
    if (mode === '501') await finish501('open');
    else {
      for (const n of [20,19,18,20,17,16,15,25,25]) {
        if (await ready() === 'result') break;
        await cast(n,n === 25 ? 'D' : 'T');
      }
      for (let i=0;i<12 && await ready() !== 'result';i++) {
        const marks = await evalIn(`[...document.querySelectorAll('.cricket-marks b:first-child')].map(x=>Number(x.getAttribute('aria-label').match(/\\d+/)?.[0]))`);
        const open = marks.findIndex(mark=>mark<3);
        await cast(open === 6 ? 25 : open >= 0 ? 20-open : 19,open === 6 ? 'D' : 'T');
      }
    }
    assert.equal(await ready(),'result');
    assert.equal(await read('#dialog-content h2'),'勝出');
    console.log(mode+' · '+await read('.result-score'));
  }
  assert.deepEqual(errors,[]);
}

async function checkGame() {
  assert.equal(await evalIn('innerWidth'),430);
  await image('home');
  await go('career'); await image('career');
  assert.equal(await evalIn('document.querySelectorAll(".event-card").length'),5);
  await go('training'); await tap(action('drill','triple'));
  await size('Practice');
  await cast(20,'T');
  const firstStrike = await until('document.querySelector("#dart-strip b").textContent !== "—" && document.querySelector("#dart-strip b").textContent');
  assert.equal(firstStrike,'T20');
  await ready();
  await tap(action('match-info')); assert.equal(await read('#dialog-content h2'),'回合紀錄');
  await tap(action('close-dialog'));
  await tap(action('leave'));
  await go('settings');
  await tap(action('audio-test'));
  const audio = await until('qaAudio.decoded === 4 && qaAudio.starts > 2 && qaAudio.state === "running" && qaAudio');
  console.log('Audio starts and decoded assets:',JSON.stringify(audio));
  await tap('[data-setting="reduced"]');
  await image('settings');
  await go('quick'); await image('quick');
  await tap(action('mode','count')); await tap(action('quick-start'));
  await size('Count-Up');
  for (let i=0;i<3;i++) await cast(20,'T');
  await until('document.querySelector("#award.show strong")?.textContent === "Ton 80"');
  await image('award');
  await tap(action('skip-effect'));
  for (let i=3;i<24;i++) await cast(20,'T');
  await until('document.querySelector("#match-dialog").open');
  const countScore = Number((await read('.result-score')).replaceAll(',',''));
  assert.ok(countScore >= 900 && countScore <= 1440);
  assert.equal(await evalIn('JSON.parse(localStorage.getItem("darts-ascension")).stats.scoreDarts'),24);
  await image('count-result');
  await tap(action('match-return'));
  await go('shop'); await image('shop');
  await tap(action('buy','silver'));
  await tap(action('equip','silver'));
  await go('gear'); await image('gear');
  assert.match(await read('.page-title p'),/Silver Vector/);
  await go('profile'); await image('profile');
  await go('records'); await image('records');
  await go('trophies'); await image('trophies');
  await call('Page.reload');
  await until(q('.dashboard-stats')+' !== null');
  await go('gear'); assert.match(await read('.page-title p'),/Silver Vector/);
  await go('settings'); await tap('[data-setting="skip"]'); await tap('[data-setting="skipFlight"]');
  await call('Page.setDownloadBehavior',{behavior:'allow',downloadPath:dest});
  await tap(action('export'));
  const {readFile} = await import('node:fs/promises');
  const backup = dest+'/darts-ascension-save.json';
  for (let i=0;i<30;i++) {
    try { JSON.parse(await readFile(backup,'utf-8')); break; } catch { await wait(60); }
  }
  const exported = JSON.parse(await readFile(backup,'utf-8'));
  assert.equal(exported.equipped,'silver');
  assert.equal(exported.stats.high,countScore);
  exported.name = '香港玩家';
  const importPath = dest+'/import-fixture.json';
  await writeFile(importPath,JSON.stringify(exported));
  await call('DOM.enable');
  const {root} = await call('DOM.getDocument');
  const {nodeId} = await call('DOM.querySelector',{nodeId:root.nodeId,selector:'#import-file'});
  const open = new Promise(resolve => {
    const onDialog = event => {
      const data = JSON.parse(event.data);
      if (data.method === 'Page.javascriptDialogOpening') {
        socket.removeEventListener('message',onDialog);
        resolve(call('Page.handleJavaScriptDialog',{accept:true}));
      }
    };
    socket.addEventListener('message',onDialog);
  });
  await call('DOM.setFileInputFiles',{nodeId,files:[importPath]});
  await open;
  await until('JSON.parse(localStorage.getItem("darts-ascension")).name === "香港玩家"');
  console.log('Export / import JSON round trip checked');
  await full501('double',false,true);
  await full501('master',true);
  await full501('open');
  await go('quick'); await tap(action('mode','cricket')); await tap(action('quick-start'));
  await size('Cricket');
  await finishCork();
  for (const n of [20,19,18,20,17,16,15,25,25]) {
    if (await ready() === 'result') break;
    await cast(n,n === 25 ? 'D' : 'T');
    if (n === 18) { await ready(); await image('cricket'); }
  }
  for (let i=0;i<9 && await ready() !== 'result';i++) await cast(19,'T');
  await until('document.querySelector("#match-dialog").open');
  assert.equal(await read('#dialog-content h2'),'勝出');
  console.log('Cricket: '+await read('.result-score'));
  await tap(action('match-return'));
  await go('career'); await tap(action('event-start','0'));
  await ready(); await cast(20,'T');
  await ready(); await tap(action('leave'));
  await until('document.querySelector("#match-dialog").open');
  await tap(action('match-return'));
  assert.ok(await evalIn('!!document.querySelector("[data-action=event-next]")'));
  await go('home');
  await call('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  await image('desktop');
  assert.equal(await evalIn('innerWidth'),1440);
  assert.equal(await evalIn('document.documentElement.scrollWidth'),await evalIn('document.documentElement.clientWidth'));
  assert.deepEqual(errors,[]);
  console.log('PASS — all mobile touch flows and desktop render; no page errors.');
}

try {
  await call('Page.bringToFront');
  await call('Page.enable');
  await call('Runtime.enable');
  await call('Log.enable');
  await call('Emulation.setDeviceMetricsOverride',{width:430,height:932,deviceScaleFactor:1,mobile:true,screenWidth:430,screenHeight:932});
  await call('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
  await call('Page.addScriptToEvaluateOnNewDocument',{source:`
    window.qaAudio = { starts:0, decoded:0, state:'uninitialized' };
    const original = AudioContext.prototype.resume;
    AudioContext.prototype.resume = async function() { await original.call(this); qaAudio.state=this.state; };
    const decode = AudioContext.prototype.decodeAudioData;
    AudioContext.prototype.decodeAudioData = async function(data) {
      const sound=await decode.call(this,data); if (sound.length > 4000) qaAudio.decoded++; qaAudio.state=this.state;
      return sound;
    };
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function(...args) { qaAudio.starts++; return start.apply(this,args); };
  `});
  if (process.env.DARTS_QA_DATE) {
    await call('Page.addScriptToEvaluateOnNewDocument',{source:`
      const RealDate=Date, testDate=RealDate.parse(${JSON.stringify(process.env.DARTS_QA_DATE)});
      window.Date=class extends RealDate {
        constructor(...args) { super(...(args.length ? args : [testDate])); }
        static now() { return testDate; }
      };
    `});
  }
  const origin = new URL(url).origin;
  if (origin !== 'null') await call('Storage.clearDataForOrigin',{origin,storageTypes:'local_storage'});
  await call('Page.navigate',{url});
  await until(q('.hero')+' !== null');
  if (process.env.DARTS_V19_ONLY === '1') {
    await checkV19();
  } else if (process.env.DARTS_V16_MODE) {
    await checkModes(process.env.DARTS_V16_MODE);
  } else if (process.env.DARTS_V16_ONLY === '1') {
    await checkV16();
  } else if (process.env.DARTS_ROADMAP_ONLY === '1') {
    await checkRoadmap();
  } else if (process.env.DARTS_FLIGHT_ONLY === '1') {
    await checkThrowEffects();
  } else {
    await checkGame();
  }
} finally {
  if (errors.length) console.dir(errors,{depth:3});
  socket.close();
}
