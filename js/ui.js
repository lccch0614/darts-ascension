import {Game, MODES, PHYSICS_VERSION} from './game.js';
import {point, hitAt, TARGETS} from './scoring.js';
import {boardSVG, scanGuides, aimMarker, dartMarkers, feedbackMarkers, impactLabel} from './board.js';
import {SCAN_LIMIT, DIFFICULTIES, difficultyKey, sweep, sweepAt} from './throw.js';
import {aiThrow, OPPONENTS} from './ai.js';
import {AnimationManager} from './animation.js';
import {AudioManager} from './audio.js';
import {DARTS, PARTS, buy, gearFor} from './equipment.js';
import {EVENTS, DEFENSE, ROUNDS, eventFor, formatFor, startEvent, eventConfig} from './career.js';
import {load, save, parseSave} from './save.js';
import {dailyFor, dailyConfig, dailyLabel} from './daily.js';
import {cleanGear, makeSnapshot, resumeSnapshot, newId, settleMatch, framesFor, highlights} from './session.js';
import {PRESSURE, pressureConfig} from './challenges.js';
import {CONTACT_LABELS} from './contact.js';

const $ = selector => document.querySelector(selector);
const app = $('#app');
const fmt = n => Intl.NumberFormat('zh-HK').format(n);
const fixed = n => Number.isFinite(n) ? n.toFixed(2) : '—';
const pct = (n,total) => total ? (100*n/total).toFixed(1)+'%' : '—';
const esc = value => String(value).replace(/[&<>"']/g,char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const iv = {home:'M3 11 12 4l9 7v9h-6v-6H9v6H3z',career:'M8 20h8m-4-4v4M7 4h10v6a5 5 0 0 1-10 0V4Zm0 2H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4',quick:'m13 2-9 12h7l-1 8 10-13h-8z',training:'M12 2v4m0 12v4M2 12h4m12 0h4m-3 0a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-7-2v4m-2-2h4',shop:'M3 7h18l-2 13H5L3 7Zm5 0V5a4 4 0 0 1 8 0v2',gear:'m3 21 6-6m0 0L18 4l2 2L9 15Zm4-5-2-5 7-2 4 4-2 7-5-2',profile:'M20 21a8 8 0 0 0-16 0m12-12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',records:'M5 3h14v18H5zm3 5h8m-8 4h8m-8 4h5',trophies:'M12 2 8 5 3 5 3 10 1 14l4 3 1 5 6-2 6 2 1-5 4-3-2-4V5h-5z',settings:'m9 3 6 0 1 3 3 1 2 5-2 2v4l-4 2-3-1-3 1-4-2v-4l-2-2 2-5 3-1z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',more:'M5 12h1m5 0h2m5 0h1',arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',sound:'M4 9h4l5-4v14l-5-4H4zm13-1a5 5 0 0 1 0 8m2-10a8 8 0 0 1 0 12'};
const icon = name => `<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="${iv[name] ?? iv.training}"/></svg>`;
const tabs = {home:'首頁',career:'職業生涯',quick:'快速比賽',training:'練習場',lab:'60 鏢校準',daily:'每日挑戰',pressure:'關鍵局挑戰',shop:'裝備商店',gear:'個人裝備',profile:'玩家資料',records:'比賽紀錄',trophies:'成就及獎盃',settings:'遊戲設定',more:'更多'};
const mobileTabs = ['home','career','quick','shop','more'];
const {profile:initial,notice} = load();
let profile = initial;
let page = 'home';
let quick = {mode:'501',level:0,out:'open',fat:false};
let market = 'darts';
let run = null;
let replayView = null;
let toastTimer;
const audio = new AudioManager(profile.settings);
const fx = new AnimationManager(profile.settings);

function toast(message) {
  clearTimeout(toastTimer);
  $('#toast').textContent = message;
  $('#toast').classList.add('show');
  toastTimer = setTimeout(() => $('#toast').classList.remove('show'),3000);
}
function persist() {
  if (!save(profile)) { toast('儲存未成功。請檢查其他遊戲分頁或匯出存檔'); return false; }
  return true;
}
const btn = (label,action,val='',style='primary') => `<button type="button" class="btn ${style}" data-action="${action}" data-value="${val}">${label}</button>`;
const title = (en,zh,text='') => `<header class="page-title"><span class="eyebrow">${en}</span><h1>${zh}</h1>${text ? `<p>${text}</p>` : ''}</header>`;
const brand = `<img src="./assets/emblem.svg" width="32" height="32" alt=""><span>DARTS<strong>ASCENSION</strong></span>`;
const level = () => Math.floor(profile.xp/240)+1;
const stat = (value,label) => `<div class="stat"><strong>${value}</strong><span>${label}</span></div>`;
const navButton = key => `<button type="button" data-action="nav" data-value="${key}" ${page === key || (key === 'more' && !mobileTabs.includes(page)) ? 'aria-current="page"' : ''}>${icon(key)}<span>${tabs[key]}</span></button>`;

function shell(content) {
  return `<div class="shell">
    <header class="topbar"><button class="brand" data-action="nav" data-value="home" aria-label="Darts Ascension 首頁">${brand}</button>
      <button class="wallet" data-action="nav" data-value="profile" aria-label="玩家資料，${profile.gold} 遊戲幣"><i>G</i> ${fmt(profile.gold)}</button></header>
    <aside class="rail"><nav aria-label="主要導航">${Object.keys(tabs).filter(key => key !== 'more').map(navButton).join('')}</nav>
    <div class="rail-player"><span class="player-icon">${icon('profile')}</span><div><strong>${esc(profile.name)}</strong><small>LV. ${level()} / RT ${profile.rating}</small></div></div></aside>
    <main class="main" id="screen">${content}</main>
    <nav class="mobile-nav" aria-label="主要導航">${mobileTabs.map(navButton).join('')}</nav>
    </div>`;
}

const hasReplay = id => Boolean(id) && profile.replays.some(replay => replay.id === id);
function resumeCard() {
  const match = profile.active;
  if (!match) return '';
  const {config} = match;
  const label = config.pressure ? PRESSURE[config.pressure].name : config.daily ? '每日挑戰' : config.career ? config.venue+' · '+MODES[config.mode] : MODES[config.mode];
  return `<section class="panel resume-card"><h2>繼續未完比賽</h2><p class="muted">${label}</p>
    <div class="two-actions">${btn('繼續投擲','resume')}${btn('放棄本局','discard','','secondary')}</div></section>`;
}

function dailyPage() {
  const daily = dailyFor();
  const best = profile.dailyBest[daily.date];
  const bestLabel = daily.kind === 'checkout'
    ? best?.score === 0 ? `${best.darts} 鏢完成` : best ? `剩餘 ${best.score} 分` : '—'
    : best ? fmt(best.score)+' 分' : '—';
  return title('DAILY CHALLENGE','每日挑戰','每日按香港時間更新。使用同一套入門飛鏢比較成績。')+
    `<section class="panel"><span class="eyebrow">${daily.date}</span><h2>${dailyLabel(daily)}</h2>
    <p class="muted">${daily.kind === 'checkout' ? '九鏢內用 Double 結鏢。Bust 後按原局規則回分。' : '八個回合，Bull 和 Triple 計分。彈鏢同樣消耗一鏢。'}</p>
    <div class="dashboard-stats daily-result">${stat(bestLabel,'今日最佳')}</div>
    <div class="two-actions">${btn('開始挑戰','daily-start')}${hasReplay(best?.id) ? btn('最佳回放','replay',best.id,'secondary') : ''}</div></section>`;
}

function pressurePage() {
  return title('CLUTCH DARTS','關鍵局挑戰','由關鍵比分開始。每關只得一個出鏢回合。')+
    Object.entries(PRESSURE).map(([id,scenario]) => {
      const best = profile.pressureBest[id];
      return `<article class="panel pressure-card"><h2>${scenario.name}</h2><p>${scenario.description}</p>
        <p class="muted">${best ? '最佳 · '+best.darts+' 鏢勝出' : '尚未過關'}</p>
        <div class="two-actions">${btn('開始挑戰','pressure-start',id)}
        ${hasReplay(best?.id) ? btn('最佳精華','replay',best.id,'secondary') : ''}</div></article>`;
    }).join('');
}

const LAB_TARGETS = [['T20',20,'T'],['D16',16,'D'],['D-BULL',25,'D']];
const labIndex = darts => Math.min(2,Math.floor(darts/20));
const labLabel = id => id === 'legacy' ? 'v1.6 基準' : DIFFICULTIES[id].label;
const selectDifficulty = () => `<label class="field">難度<select data-setting="difficulty">
  ${Object.entries(DIFFICULTIES).map(([id,value]) => `<option value="${id}" ${profile.settings.difficulty === id ? 'selected' : ''}>${value.label}</option>`).join('')}
  </select></label>`;

function labPage() {
  return title('ACCURACY LAB','60 鏢校準','用入門鏢各擲 20 鏢，對照 T20、D16、內牛的命中率。每鏢清靶。')+
    ['legacy',...Object.keys(DIFFICULTIES)].map(id => {
      const scores = profile.lab[id];
      return `<section class="panel lab-card"><h2>${labLabel(id)}</h2>
        <div class="lab-stats">${LAB_TARGETS.map(([name],i)=>stat(scores ? pct(scores[i],20) : '—',name)).join('')}</div>
        ${btn('開始 60 鏢','lab-start',id,'secondary')}</section>`;
    }).join('');
}

function seasonCard() {
  const {year,seed,titles}=profile.season;
  const active=profile.event?.season ? profile.event : null;
  if (!profile.trophies.includes(4)) return '<section class="panel"><h2>世界衛冕賽</h2><p class="muted">首奪世界總決賽冠軍後開放。</p></section>';
  const event=eventFor(DEFENSE,{year,seed});
  return `<section class="panel pressure-card"><span class="eyebrow">WORLD TITLE DEFENSE</span>
    <h2>第 ${year} 季 · 第 ${seed} 種子</h2>
    <p>衛冕冠軍 ${titles.length ? '· 最近 '+titles.length+' 季有紀錄' : '· 首季'}</p>
    <ol class="season-line">${event.opponents.map((level,i)=>`<li ${i===active?.stage ? 'aria-current="step"' : ''}>
      <span>${ROUNDS[i]} · Best of ${formatFor(event,i).length}</span><strong>${OPPONENTS[level].name}</strong>
      ${i === active?.stage ? `<small>第 ${active.leg+1} 局 · ${active.wins.join('–')}${active.retry ? ' · 可重打' : ''}</small>` : ''}
    </li>`).join('')}</ol>
    ${active ? btn(active.retry ? '重打此站' : '繼續衛冕','event-next') :
      profile.event ? '<p class="muted">完成目前賽事後可展開衛冕。</p>' : btn('展開衛冕賽季','event-start',DEFENSE)}
  </section>`;
}

function home() {
  const next = profile.event ? profile.event.index : profile.trophies.includes(4) ? DEFENSE : profile.trophies.length;
  const event = eventFor(next,profile.event?.season ?? profile.season);
  return `<section class="hero">
    <div class="hero-content"><div class="hero-kicker"><i></i> DARTS CAREER SIMULATOR</div>
    <h1>DARTS<br><em>ASCENSION</em></h1>
    <p>從地區聯賽，一鏢一鏢登上世界賽場。</p>
    ${btn('進入職業生涯 '+icon('arrow'),'nav','career')}</div>
    <div class="hero-index">HK · SOFT-TIP DARTS</div>
    </section>
    <section class="dashboard-stats" aria-label="玩家數據">${stat(String(level()).padStart(2,'0'),'玩家等級')}${stat(profile.rating,'遊戲 RATING')}${stat(fmt(profile.stats.high),'COUNT-UP 紀錄')}</section>
    <section class="featured">
      <div class="section-head"><div><span class="eyebrow">CAREER CIRCUIT</span><h2>${profile.event ? '進行中賽事' : '生涯賽事'}</h2></div><button data-action="nav" data-value="career" class="text-btn">查看賽程 ${icon('arrow')}</button></div>
      <button class="event-strip" data-action="nav" data-value="career"><span class="event-icon">${icon('career')}</span><span><strong>${event.name}</strong><small>${event.en}</small></span><span class="event-prize">${fmt(event.prize)} G</span>${icon('arrow')}</button>
    </section>
    <section class="shortcut-list">
      <button data-action="nav" data-value="quick">${icon('quick')}<span><strong>快速比賽</strong><small>501・CRICKET・COUNT-UP</small></span>${icon('arrow')}</button>
      <button data-action="nav" data-value="pressure">${icon('training')}<span><strong>關鍵局挑戰</strong><small>最後三鏢 · 賽點反擊</small></span>${icon('arrow')}</button>
      <button data-action="nav" data-value="daily">${icon("training")}<span><strong>每日挑戰</strong><small>固定賽例・挑戰個人最佳</small></span>${icon("arrow")}</button>
      <button data-action="nav" data-value="training">${icon('training')}<span><strong>進入練習場</strong><small>雙軸投擲及鏢路訓練</small></span>${icon('arrow')}</button>
    </section>`;
}

function career() {
  const active = profile.event;
  return title('CAREER','職業生涯','贏取冠軍可解鎖下一級賽事。')+`<section class="panel">${selectDifficulty()}<p class="muted">${active ? '當前賽事 · '+DIFFICULTIES[difficultyKey(active.difficulty)].label : '新賽事會鎖定所選難度。'}</p></section>`+seasonCard()+`<section class="event-list">${EVENTS.map((event,i) => {
    const locked = i > profile.trophies.length;
    const current = active?.index === i;
    return `<article class="event-card ${locked ? 'locked' : ''}" style="--event:${event.color}">
      <span class="event-card-icon">${icon('career')}</span>
      <div class="event-copy"><small>${event.en}</small><h2>${event.name}</h2><p>${event.venue} · ${event.format.length === 1 ? '單局' : 'Best of '+event.format.length}
      ${event.opponents.length > 1 ? ' · 淘汰賽' : ''} · ${event.format.map(m => m === 'cricket' ? 'C' : '501').join(' / ')}</p>
      <p class="event-meta">${fmt(event.prize)} G${event.reward ? ' · '+event.reward : ''}${profile.trophies.includes(i) ? ' · 已奪冠' : ''}</p>
      ${current ? `<p>${event.opponents.length > 1 && active.stage === 0 ? '準決賽' : '決賽'} · 第 ${active.leg+1} 局 · 局數 ${active.wins.join('–')}</p>` : ''}</div>
      ${locked ? '<span class="locked-label">未解鎖</span>' : current ? btn('繼續賽事','event-next') : active ? '<span class="locked-label">已有賽事</span>' : btn('參賽','event-start',i,'secondary')}
    </article>`;
  }).join('')}</section>${active ? btn('退出目前賽事','event-drop','','ghost danger') : ''}`;
}
function quickPage() {
  return title('QUICK MATCH','快速比賽','選擇賽制，立即進場。')+`<div class="choice-row">${['501','cricket','count'].map(m => `<button type="button" class="choice ${quick.mode === m ? 'selected' : ''}" data-action="mode" data-value="${m}" aria-pressed="${quick.mode === m}">${MODES[m]}</button>`).join('')}</div>
    <section class="panel">
    ${selectDifficulty()}
    ${quick.mode !== 'count' ? `<label class="field">AI 對手<select id="opponent">${OPPONENTS.map((p,i) => `<option value="${i}" ${i === quick.level ? 'selected' : ''}>${p.tier} · ${p.name}</option>`).join('')}</select></label><p class="muted">${OPPONENTS[quick.level].style}</p>` :
      '<p>8 回合、24 鏢。每一鏢計入總分，完成可獲得獎金。</p>'}
    ${quick.mode === '501' ? `<p class="rule-line"><span>開鏢</span><strong>Open In</strong></p><label class="field">結鏢<select id="out">
      ${[['open','Open Out'],['double','Double Out'],['master','Master Out']].map(([value,label]) => `<option value="${value}" ${quick.out === value ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
      <label class="toggle-row">Fat Bull <small>外牛及內牛均計 50 分</small><input id="fat" type="checkbox" ${quick.fat ? 'checked' : ''}></label>` : ''}
    ${quick.mode === 'cricket' ? '<p>15–20 及 Bull 各需 3 Marks。封數後可搶分，直至對手封數。封齊而分數不少於對手即勝。</p>' : ''}
    </section>${btn('開始比賽 '+icon('arrow'),'quick-start','','primary wide')}`;
}
function training() {
  const drills = [['guided','雙軸入門','由慢到快練習鎖定指針，觀察最近 10 鏢落點。'],['free','自由練習','用 X／Y 掃瞄線練習任何分區。'],['bull','Bull 專項','反覆練習命中外牛或內牛。'],['triple','Triple 20 專項','把落點保持在 T20 窄環內。'],['double','Double Out 專項','按回合練習 D16、D20、D8 及 D-Bull。']];
  return title('TRAINING','練習場','不限鏢數，觀察落點偏差及命中率。')+`<section class="panel">${selectDifficulty()}${btn('對照 v1.6 的命中率','nav','lab','secondary')}</section><section class="shortcut-list drills">${drills.map(([key,label,desc]) => `<button data-action="drill" data-value="${key}">${icon('training')}<span><strong>${label}</strong><small>${desc}</small></span>${icon('arrow')}</button>`).join('')}</section>`;
}
function inventory(ownedOnly) {
  const items = market === 'parts' ? PARTS : DARTS;
  const ownedList = market === 'parts' ? profile.ownedParts : profile.owned;
  const equipment = gearFor(profile);
  return title(ownedOnly ? 'MY DARTS' : 'PRO SHOP',ownedOnly ? '個人裝備' : '裝備商店',
    ownedOnly ? '目前使用 '+equipment.name+' · 指針 '+Math.round(equipment.speed*100)+'% · 掃瞄線 '+equipment.zone : '裝備可調整指針掃瞄速度及線條。')+
    `<div class="choice-row"><button data-action="market" data-value="darts" class="choice ${market==='darts'?'selected':''}" aria-pressed="${market==='darts'}">整鏢</button>
    <button data-action="market" data-value="parts" class="choice ${market==='parts'?'selected':''}" aria-pressed="${market==='parts'}">部件</button></div>
    <section class="${market === 'parts' ? 'parts-list' : 'dart-list'}">${items.filter(item => !ownedOnly || ownedList.includes(item.id)).map(item => {
      const isPart = market === 'parts';
      const owned = ownedList.includes(item.id);
      const equipped = isPart ? profile.parts[item.slot ?? item.id] === item.id : profile.equipped === item.id;
      const pos = Math.min(DARTS.indexOf(item),4)*25;
      const controls = equipped ? (isPart ? btn('卸下','unequip',item.id,'secondary') : '<span class="equipped">使用中</span>') : owned ?
        btn('裝備','equip',item.id,'secondary') : item.price === null ? '<span class="equipped">賽事獎勵</span>' :
        btn(fmt(item.price)+' G','buy',item.id);
      return `<article class="product" style="--product:${item.color ?? '#bff77c'}">
        ${isPart ? '' : `<div class="product-image ${item.id === 'crown' ? 'crown' : ''}" style="--row:${pos}%" role="img" aria-label="${item.name} 飛鏢"></div>`}
        <div class="product-info"><div><span class="eyebrow">${isPart ? item.label : item.grade}</span><h2>${item.name}</h2></div>${controls}</div>
        <p>${isPart ? item.description : item.text}</p>
        ${isPart ? `<div class="product-spec">${item.stat.toUpperCase()}</div>` :
          `<div class="product-spec"><span>指針 <b>${Math.round(item.speed*100)}%</b></span><span>掃瞄線 <b>${item.zone}</b></span></div>`}
      </article>`;
    }).join('') || '<p class="muted">尚未擁有部件。</p>'}</section>
    ${!ownedOnly ? `<button data-action="nav" data-value="records" class="text-btn tail">查看金錢紀錄 ${icon('arrow')}</button>` : ''}`;
}
function playerPage() {
  const s = profile.stats;
  return title('PLAYER PROFILE','玩家資料')+`<section class="panel"><form id="name-form" class="inline-form"><label class="field">玩家名稱<input name="name" value="${esc(profile.name)}" maxlength="22" required></label>
    <button type="submit" class="btn secondary">儲存名稱</button></form>
    <div class="player-progress"><span>LV. ${level()}</span><progress max="240" value="${profile.xp%240}"></progress><span>${profile.xp%240} / 240 XP</span></div></section>
    <section class="data-grid">
    ${stat(profile.rating,'本遊戲 RATING')}${stat(s.wins+' / '+s.losses+' / '+s.draws,'勝 / 負 / 和')}${stat(pct(s.wins,s.wins+s.losses+s.draws),'勝率')}
    ${stat(s.scoreDarts ? fixed(s.points/s.scoreDarts) : '—','生涯 PPD')}${stat(s.cricketDarts ? fixed(s.marks*3/s.cricketDarts) : '—','生涯 MPR')}${stat(fmt(s.high),'COUNT-UP 最高分')}
    ${stat(pct(s.bulls,s.darts),'BULL 命中率')}${stat(pct(s.triples,s.darts),'TRIPLE 命中率')}${stat(s.awards['Hat Trick'] ?? 0,'HAT TRICK')}
    ${stat(s.awards['Ton 80'] ?? 0,'TON 80')}${stat(profile.owned.length,'飛鏢收藏')}${stat(profile.trophies.length,'冠軍獎盃')}
    </section><p class="muted">Rating 用於 501 及 Cricket，依勝負與 AI 等級按 Elo 更新（K=24）。每 240 XP 升一級。</p>`;
}
function records() {
  const time = date => Number.isFinite(Date.parse(date)) ? new Date(date).toLocaleDateString('zh-HK',{timeZone:'Asia/Hong_Kong'}) : '—';
  return title('MATCH RECORDS','比賽紀錄')+(hasReplay(profile.bestReplay) ? btn('Count-Up 個人最佳回放','replay',profile.bestReplay,'secondary') : '')+`<section class="panel log"><h2>近期比賽</h2>${profile.records.map(r => `<div class="log-row"><div><strong>${MODES[r.mode]}</strong><small>${time(r.date)} · ${r.mode === 'cricket' ? fixed(r.mpr)+' MPR' : fixed(r.ppd)+' PPD'}</small></div><b>${r.score}${r.rival === null ? '' : ' : '+r.rival}</b><span>${r.mode === 'count' ? '完成' : r.winner === 0 ? '勝' : r.winner === 1 ? '負' : '和'}</span>${hasReplay(r.id) ? btn('回放','replay',r.id,'secondary') : ''}</div>`).join('') || '<p class="muted">完成比賽後會顯示紀錄。</p>'}</section>
    <section class="panel log"><h2>金錢紀錄</h2>${profile.ledger.map(r => `<div class="log-row"><div><strong>${esc(r.label)}</strong><small>${time(r.date)}</small></div><b>${r.amount > 0 ? '+' : ''}${fmt(r.amount)} G</b></div>`).join('') || '<p class="muted">尚未有交易。</p>'}</section>`;
}
function trophies() {
  const awards = ['Hat Trick','Ton 80','Three in a Bed','White Horse','High Ton'];
  return title('TROPHY ROOM','成就及獎盃')+`<section class="panel log"><h2>賽事冠軍</h2>${EVENTS.map((event,index) => `<div class="log-row"><div><strong>${event.name}</strong><small>${event.en}</small></div><span>${profile.trophies.includes(index) ? '已獲得' : '待解鎖'}</span></div>`).join('')}</section><section class="panel log"><h2>Awards</h2>${awards.map(name => `<div class="log-row"><strong>${name}</strong><b>${profile.stats.awards[name] ?? 0}</b></div>`).join('')}</section>`;
}
function settings() {
  return title('SETTINGS','遊戲設定')+`<section class="panel settings"><h2>音效</h2>
  ${[['music','音樂'],['fx','音效'],['voice','旁白']].map(([key,label]) => `<label class="volume-row"><span>${label}</span><input type="range" data-setting="${key}" min="0" max="100" value="${profile.settings[key]}"><output>${profile.settings[key]}%</output></label>`).join('')}
  ${btn('播放音效及旁白','audio-test','','secondary')}</section>
  <section class="panel settings"><h2>比賽特效</h2>
  ${[['reduced','簡化動態及粒子效果'],['skipFlight','略過投擲動畫'],['skip','略過 Award 動畫']].map(([key,label]) => `<label class="toggle-row">${label}<input type="checkbox" data-setting="${key}" ${profile.settings[key] ? 'checked' : ''}></label>`).join('')}</section>
  <section class="panel"><h2>存檔</h2><p class="muted">進度儲存在此瀏覽器。匯出 JSON 可備份或移到另一部裝置。</p>
  <div class="two-actions">${btn('匯出存檔','export','','secondary')}${btn('匯入存檔','import','','secondary')}</div><input type="file" id="import-file" hidden accept=".json,application/json"></section>`;
}
function more() {
  const pages = ['training','lab','daily','pressure','gear','profile','records','trophies','settings'];
  return title('PLAYER MENU','更多')+`<section class="shortcut-list drills">${pages.map(key => `<button data-action="nav" data-value="${key}">${icon(key)}<span><strong>${tabs[key]}</strong></span>${icon('arrow')}</button>`).join('')}</section>`;
}
const views = {home,career,quick:quickPage,training,lab:labPage,daily:dailyPage,pressure:pressurePage,shop:()=>inventory(false),gear:()=>inventory(true),profile:playerPage,records,trophies,settings,more};
function render(next = page) {
  const changed = page !== next;
  if (replayView) { clearTimeout(replayView.timer); replayView = null; }
  page = next;
  app.innerHTML = shell((['home','career','quick','daily','pressure'].includes(next) ? resumeCard() : '')+views[next]());
  if (changed) window.scrollTo(0,0);
}

const drillAim = game => {
  const drill = game.config.drill;
  if (game.config.lab) { const [,n,ring] = LAB_TARGETS[labIndex(game.players[0].darts)]; return point(n,ring); }
  if (game.deciding) return point(25,'D');
  if (drill === 'triple' || drill === 'guided') return point(20,'T');
  if (drill === 'double') return point([16,20,8,25][(game.round-1)%4],'D');
  return point(25,'D');
};
const endLabel = game => game.config.daily ? (game.result.winner === 0 ? '完成挑戰' : '九鏢用完') : game.result?.winner === -1 ? '和局' : game.mode === 'count' ? '完成挑戰' : game.result?.winner === 0 ? '勝出' : '落敗';

function canStart() {
  if (!profile.active) return true;
  toast('請先繼續或放棄未完成的比賽');
  return false;
}

function begin(config, from = page, snapshot = null) {
  config = {...config,difficulty:config.difficulty ?? (config.daily ? 'competitive' : profile.settings.difficulty)};
  const game = snapshot ? resumeSnapshot(snapshot) : new Game(config);
  if (!game || (!snapshot && game.mode !== 'practice' && !canStart())) return;
  const equipment = snapshot?.gear ?? cleanGear(config.daily || config.pressure || config.lab ? null : profile);
  const match = {id:snapshot?.id ?? newId(),game,from,equipment,gear:gearFor(equipment),recent:[],labHits:config.lab ? [0,0,0] : null,stage:'aim',aim:null,frame:0};
  match.aim = null;
  if (game.mode !== 'practice' && !snapshot) { profile.active = makeSnapshot(match); persist(); }
  run = match;
  page = 'match';
  const decider = config.career && config.wins[0] > 0 && config.wins.every(wins =>
    wins === Math.ceil(formatFor(eventFor(config.index,config.season),config.stage).length/2)-1);
  match.decider = decider;
  app.innerHTML = `<main class="match-wrap" id="screen" data-pressure="${Boolean(config.pressure || decider)}" data-venue="${config.career ? config.index : 'quick'}">
    <header class="match-head">
      <button type="button" class="icon-btn" data-action="leave" aria-label="退出比賽">${icon('back')}</button>
      <div><span class="eyebrow">${config.venue ?? (config.mode === 'practice' ? 'TRAINING FLOOR' : 'QUICK MATCH')}</span>
      <h1>${config.lab ? '60 鏢校準' : config.pressure ? PRESSURE[config.pressure].name : config.daily ? '每日挑戰' : MODES[config.mode]}</h1></div>
      <button type="button" class="icon-btn" data-action="match-info" aria-label="查看回合紀錄">${icon('records')}</button>
    </header>
    <section class="match-score" id="score"></section>
    <div class="turn-line"><strong id="turn"></strong><span id="dart-count"></span><span id="round"></span></div>
    <section class="arena" aria-label="投擲區">${boardSVG()}<canvas id="fx" aria-hidden="true"></canvas>
      <div id="award" class="award" aria-hidden="true"><small></small><strong></strong><span></span>
      <button type="button" data-action="skip-effect" class="skip-effect">跳過</button></div>
    </section>
    <div id="dart-strip" class="dart-strip"></div>
    <div id="match-tip" class="match-tip"></div>
    <div class="throw-controls">
      <div class="aim-readout"><span>落點 <b id="aim-label"></b></span><span id="phase-label"></span></div><progress id="sweep-clock" class="sweep-clock" max="1" value="1" hidden aria-label="這軸剩餘時間"></progress>
      <div class="timing">
        <div class="timing-x"><b>X</b><div class="track" data-axis="X"><i class="needle"></i></div></div>
        <div class="timing-y"><b>Y</b><div class="track" data-axis="Y"><i class="needle"></i></div></div>
      </div>
      <button type="button" id="throw-button" class="btn primary throw-button" data-action="throw"></button>
    </div>
    <dialog id="match-dialog"><div id="dialog-content"></div></dialog>
    </main>`;
  $('#match-dialog').addEventListener('close',syncSweepPause);
  const board = $('.board');
  $('#throw-button').addEventListener('pointerdown',event => {
    if (event.button !== 0) return;
    audio.unlock(); audio.preload();
    lock(match,event.timeStamp);
  });
  board.querySelectorAll('text').forEach(el => el.setAttribute('stroke','none'));
  board.style.setProperty('--scan-width',String(.9+match.gear.zone*.07));
  fx.mount();
  window.scrollTo(0,0);
  drawTarget(match);
  dartMarkers(board,game.darts,game.turn === 1);
  if (game.result) {
    match.summary = settleMatch(profile,match);
    if (match.summary) persist();
    match.stage = 'done';
    updateMatch();
    if (match.summary) showResult(match);
    return;
  }
  if (!snapshot && (decider || config.pressure) && !profile.settings.skip && !fx.reduced) {
    match.stage = 'busy';
    updateMatch();
    audio.play('crowd');
    audio.play('DECIDING LEG');
    fx.award('DECIDING LEG',profile.name,config.pressure ? PRESSURE[config.pressure].description : '賽點 · 先擲牛決定先手')
      .then(() => { if (run === match) nextThrow(match); });
  } else nextThrow(match);
  audio.play('round');
}

function drawTarget(match) {
  const game = match.game;
  const target = game.deciding || game.config.lab || ['guided','triple','bull','double'].includes(game.config.drill);
  aimMarker($('.board'),target && game.turn === 0 ? drillAim(game) : null);
}

function scoreCard(game,side) {
  const p = game.players[side];
  const name = side ? OPPONENTS[game.config.level].name : profile.name;
  let metric;
  if (game.config.lab) metric = labLabel(game.config.lab)+' · Brass Rookie';
  else if (game.mode === 'cricket') metric = p.darts ? fixed((p.marksHit??0)*3/p.darts)+' MPR' : '0.00 MPR';
  else if (game.mode === 'practice') metric = p.darts ? fixed(p.distance/p.darts)+' 平均偏差' : '平均偏差 —';
  else {
    const pending = game.turn === side && !game.result && game.darts.length < 3 && !game.bust;
    const points = p.points + (pending ? Math.abs(game.startScore-p.score) : 0);
    metric = (p.darts ? fixed(points/p.darts) : '0.00')+' PPD';
  }
  return `<div class="score-side ${game.turn === side ? 'current' : ''} ${side ? 'rival' : ''}">
    <span>${esc(name)}</span><strong>${fmt(p.score)}</strong><small>${metric}</small></div>`;
}
const marks = n => ['·','╱','×','⊗'][n];
function updateMatch() {
  const {game,stage,aim} = run;
  const {darts} = game;
  const score = $('#score');
  score.className = 'match-score'+(game.single ? ' single' : '');
  score.innerHTML = scoreCard(game,0)+(game.single ? (game.config.lab ? stat(game.active.darts+' / 60','校準進度') : game.config.daily ?
    stat(Math.max(0,game.config.daily.limit-game.players[0].darts),'剩餘飛鏢') : game.mode === 'count' ? stat(profile.stats.high,'個人紀錄') :
    stat(pct(game.players[0].trained,game.players[0].darts),'專項命中率')) : scoreCard(game,1));
  if (game.mode === 'cricket') score.innerHTML += `<div class="cricket-marks" aria-label="Cricket Marks">
    ${TARGETS.map(n => `<div><b aria-label="玩家 ${game.players[0].marks[n]} Marks">${marks(game.players[0].marks[n])}</b><span>${n === 25 ? 'B' : n}</span>
      <b aria-label="對手 ${game.players[1].marks[n]} Marks">${marks(game.players[1].marks[n])}</b></div>`).join('')}</div>`;
  $('#turn').textContent = game.deciding ? (game.turn ? 'AI 擲牛' : '你擲牛') : game.result ? endLabel(game) : game.turn === 0 ? '你的回合' : 'AI 回合';
  const threat = game.onMatchPoint(1) && !game.result;
  $('#turn').classList.toggle('opponent',game.turn === 1);
  $('.turn-line').dataset.threat = String(threat);
  if (threat && game.turn === 0) $('#turn').textContent = '你的回合 · 對手一鏢可勝';
  else if (threat && game.turn === 1) $('#turn').textContent = 'AI 賽點 · 一鏢可勝';
  $('#dart-count').innerHTML = Array.from({length:3},(_,i) => `<i class="${i < darts.length ? 'used' : ''}"></i>`).join('');
  $('#round').textContent = 'R '+game.round+(Number.isFinite(game.maxRounds) ? ' / '+game.maxRounds : '');
  $('#dart-strip').innerHTML = Array.from({length:3},(_,i) => `<div><span>${i+1}</span><b>${darts[i]?.hit.label ?? '—'}</b></div>`).join('');
  if (game.deciding) {
    $('#round').textContent = 'SIDE BULL · '+game.cork.pair;
    const distances = [0,1].map(side => {
      const shot = game.cork.shots.find(entry => entry.side === side);
      return `<div class="cork-score"><span>${side ? 'AI' : '你'}</span><b>${shot ? (shot.valid ? fixed(shot.distance) : 'MISS') : '—'}</b></div>`;
    });
    $('#dart-strip').innerHTML = distances.join('');
  }
  const tips = {guided:'雙軸入門 · '+drillSpeed(game)+'% 速度',free:'鎖定 X，再鎖定 Y',bull:'目標 · Bull',triple:'目標 · T20',double:'目標 · '+hitAt(drillAim(game)).label};
  const route = game.turn === 0 && !game.result && !game.bust && game.route;
  const out = {open:'Open Out',master:'Master Out',double:'Double Out'};
  const recent = run.recent.at(-1);
  const tip = game.deciding ? (run.corkNotice ?? 'SIDE BULL · 各擲一鏢，較近牛心者先手') :
    run.corkNotice ?? (game.config.lab ? '校準 · '+LAB_TARGETS[labIndex(game.active.darts)][0]+' · '+(game.active.darts % 20)+' / 20' : game.config.pressure ? (route ? '賽點 · '+route.map(step => step.h.label).join(' → ') :
      PRESSURE[game.config.pressure].description) : game.config.daily ? dailyLabel(game.config.daily)+(route ? ' · '+route.map(step=>step.h.label).join(' → ') : '') :
      game.mode === '501' ? (route ? 'CHECKOUT　'+route.map(step => step.h.label).join(' → ') :
    out[game.config.out] + (game.fat ? ' · Fat Bull' : ' · Split Bull')) : game.mode === 'practice' ? tips[game.config.drill] :
    game.mode === 'cricket' ? 'STANDARD CRICKET · MARKS' : 'COUNT-UP · 24 鏢');
  const recentContact = recent?.contacts?.map(contact=>CONTACT_LABELS[contact.part]).join(' / ');
  $('#match-tip').textContent = (run.expired ? '鎖定超時 · MISS' : tip) + (recentContact ? ' · '+recentContact : '') + (recent ? ` · X ${signed(recent.landing.x-recent.aim.x)} / Y ${signed(recent.landing.y-recent.aim.y)}` : '');
  $('#match-tip').classList.toggle('cork-note',game.deciding || Boolean(run.corkNotice));
  $('#aim-label').textContent = aim && game.turn === 0 && !game.result ? impactLabel(aim,game.fat) : '—';
  $('#phase-label').textContent = stage === 'X' || stage === 'Y' ? '鎖定時機 · '+stage : game.turn === 0 && stage === 'aim' ? '先鎖左右，再鎖上下' : '';
  const labels = {aim:game.deciding ? '擲牛 · 開始投擲' : '開始投擲', X:'鎖定 X 軸',Y:'鎖定 Y 軸並投出',busy:game.turn ? 'AI 投擲中' : '飛鏢投出',done:'賽事結果'};
  const button = $('#throw-button');
  button.textContent = labels[stage];
  button.disabled = stage === 'busy' || (game.turn === 1 && stage !== 'done');
  $('.timing').dataset.stage = stage;
}

function needle(axis,value) {
  const needle = `[data-axis="${axis}"] .needle`;
  $(needle).style.setProperty('--position',((value/SCAN_LIMIT)*50+50)+'%');
}
const signed = value => (value >= 0 ? '+' : '−') + Math.abs(value).toFixed(1);
const drillSpeed = game => game.players[0].darts < 3 ? 65 : game.players[0].darts < 6 ? 82 : 100;

function startSweep(match, axis, timestamp) {
  const {game,gear} = match;
  const practice = game.mode === 'practice';
  const training = game.config.drill === 'guided' ? drillSpeed(game)/100 : 1;
  match.stage=axis;
  match.started=timestamp;
  match.scan=sweep(match.id,game.players[0].darts + (game.deciding ? game.cork.pair : 0),
    axis,game.config.difficulty,gear,{practice:practice && !game.config.lab,training,
      legacy:game.rules < PHYSICS_VERSION || game.config.lab === 'legacy'});
  $('#sweep-clock').hidden = !match.scan.limited;
  animateTiming(match);
}

function animateTiming(match, now = performance.now()) {
  if (run !== match || !['X','Y'].includes(match.stage)) return;
  if (match.pausedAt !== undefined) {
    match.frame=requestAnimationFrame(time => animateTiming(match,time));
    return;
  }
  const elapsed=Math.max(0,now-match.started);
  const scan=match.scan;
  if (scan.limited) {
    $('#sweep-clock').value=Math.max(0,1-elapsed/scan.period);
    if (elapsed >= scan.period) { releaseDart(match,{x:168,y:168},true); return; }
  }
  const value=sweepAt(scan,elapsed);
  match.pointer=value;
  const board=$('.board');
  needle(scan.axis,value);
  if (scan.axis === 'X') scanGuides(board,value);
  else {
    scanGuides(board,match.x,value,true);
    $('#aim-label').textContent=impactLabel({x:match.x,y:value},match.game.fat);
  }
  match.frame=requestAnimationFrame(time => animateTiming(match,time));
}

function releaseDart(match, point, expired=false) {
  cancelAnimationFrame(match.frame);
  match.stage='busy';
  match.aim=point;
  match.expired=expired;
  $('#sweep-clock').hidden=true;
  scanGuides($('.board'),null);
  updateMatch();
  applyThrow(match,point,point);
}

function lock(match,timestamp) {
  if (!match || run !== match || match.game.turn !== 0 || match.pausedAt !== undefined) return;
  const {stage} = match;
  if (stage === 'busy' || stage === 'done') return;
  cancelAnimationFrame(match.frame);
  if (stage === 'aim') {
    if (!match.game.deciding) match.corkNotice=null;
    match.expired=false;
    if (match.labHits) {
      // Clear the board between all 60 attempts to measure timing alone.
      match.game.darts=[];
      dartMarkers($('.board'),[],false);
    }
    needle('Y',0);
    startSweep(match,'X',timestamp);
  } else if (match.scan.limited && timestamp-match.started >= match.scan.period) {
    releaseDart(match,{x:168,y:168},true);
    return;
  } else if (stage === 'X') {
    audio.play('X');
    match.x=match.pointer;
    startSweep(match,'Y',timestamp);
  } else {
    audio.play('Y');
    releaseDart(match,{x:match.x,y:match.pointer});
    return;
  }
  updateMatch();
}

const pause = ms => new Promise(resolve => setTimeout(resolve,ms));
async function applyThrow(match,p,aim) {
  const {game} = match;
  const side = game.turn;
  audio.play('throw');
  const board = $('.board');
  const arena = board.closest('.arena');
  const planned = game.preview(p);
  const close = game.canClinch(side,planned.hit) &&
    (match.decider || Boolean(game.config.pressure) || game.onMatchPoint(1-side));
  const wasThreat=game.onMatchPoint(1);
  if (close && !fx.reduced && !profile.settings.skip && !profile.settings.skipFlight) {
    arena.dataset.focus='true';
    audio.play('focus');
  }
  await fx.fly(board,planned.landing,side === 1,{entry:p,close,brush:planned.contact === 'brush'});
  delete arena.dataset.focus;
  if (run !== match) return;
  const outcome = game.throw(p,aim);
  const hit = outcome.dart.hit;
  const cork = outcome.phase === 'cork';
  const bounced = hit.label === 'BOUNCE OUT';
  const newThreat=!wasThreat && game.onMatchPoint(1);
  if (game.mode !== 'practice') {
    if (outcome.result) match.summary = settleMatch(profile,match);
    else profile.active = makeSnapshot(match);
    persist();
  } else {
    match.recent.push(outcome.dart);
    if (match.recent.length > 10) match.recent.shift();
    feedbackMarkers(board,match.recent);
  }
  if (newThreat && !profile.settings.skip && !fx.reduced) audio.play('crowd');
  if (match.labHits) {
    const index = labIndex(game.players[0].darts-1);
    if (hit.label === LAB_TARGETS[index][0]) match.labHits[index]++;
  }
  audio.play(outcome.dart.contact === 'brush' ? 'brush' : bounced ? 'bounce' : hit.m ? 'hit' : 'miss');
  dartMarkers(board,cork ? [outcome.dart] : game.darts,side === 1,!fx.reduced && !profile.settings.skipFlight);
  fx.strike(board,{...outcome.dart,before:hitAt(p,game.fat).label},side === 1);
  if (!cork && hit.m && !fx.reduced && !profile.settings.skipFlight) {
    $('#score').animate([{filter:'brightness(1.35)'},{filter:'brightness(1)'}],180);
  }
  if (cork) {
    const distances = outcome.current ? [outcome.previous,outcome.current].sort((a,b)=>a.side-b.side)
      .map(({valid,distance}) => valid ? fixed(distance) : 'MISS').join(' : ') : '';
    match.corkNotice = outcome.tied ? '擲牛重擲 · '+distances :
      outcome.winner != null ? (outcome.winner ? 'AI 先手' : '你先手')+' · '+distances :
        (side ? 'AI' : '你')+' · '+(hit.m ? fixed(Math.hypot(p.x,p.y)) : 'MISS');
    updateMatch();
    if (outcome.current && !profile.settings.skip && !fx.reduced) {
      audio.play('SIDE BULL');
      await fx.award('SIDE BULL','你 / AI',match.corkNotice);
    } else await pause(profile.settings.skipFlight ? 50 : 265);
    if (run !== match) return;
    dartMarkers(board,[],false);
    match.aim = null;
    nextThrow(match);
    return;
  }
  match.corkNotice = null;
  updateMatch();
  if (bounced) await fx.deflect(board,p,side === 1);
  if (run !== match) return;
  const celebration = outcome.awards.filter(name => name !== 'Bull');
  if (outcome.awards.includes('Bull')) {
    audio.play('Bull');

  }
  for (const name of celebration) {
    if (run !== match) return;
    if (name === 'Game Shot' && outcome.result) continue;
    audio.play(name);
    await fx.award(name,side ? 'AI' : profile.name);
  }
  if (run !== match) return;
  if (match.labHits && game.players[0].darts === 60) {
    profile.lab[game.config.lab]=[...match.labHits];
    persist();
    match.stage='done';
    updateMatch();
    showResult(match);
    return;
  }
  if (outcome.result) {
    const sound = game.result.winner === 0 ? 'Victory' : game.result.winner === 1 ? 'Defeat' : 'draw';
    const championship = ['賽事冠軍','衛冕冠軍'].includes(match.summary?.progress);
    const show = championship ? 'CHAMPION' : game.result.reason === 'checkout' ? 'MATCH POINT' : sound;
    audio.play(sound);
    if (championship) { audio.play('crowd'); audio.play('CHAMPION'); }
    else if (show === 'MATCH POINT') audio.play('MATCH POINT');
    await fx.award(show,championship || game.result.winner === 0 ? profile.name : 'AI',
      show === 'MATCH POINT' ? (game.result.winner === 0 ? (wasThreat ? '化解賽點 · 反勝' : '你結鏢勝出') : 'AI 結鏢勝出') : undefined);
    if (run !== match) return;
    audio.play('coin');
    match.stage = 'done';
    updateMatch();
    showResult(match);
    return;
  }
  if (outcome.end) {
    await pause(profile.settings.skip ? 60 : 365);
    if (run !== match) return;
    game.advance();
    dartMarkers($('.board'),[],false);
    if (!game.single) audio.play('change');
    if (!game.turn) audio.play('round');

  }
  nextThrow(match);
}

function nextThrow(match) {
  if (match.game.turn === 1) opponentTurn(match);
  else {
    match.stage = 'aim';
    match.aim = null;
    drawTarget(match);
    updateMatch();
  }
}

async function opponentTurn(match) {
  match.stage = 'busy';
  const shot = aiThrow(match.game,match.game.config.level);
  aimMarker($('.board'),shot.aim);
  updateMatch();
  await pause(profile.settings.skip ? 85 : 580);
  if (run === match) await applyThrow(match,shot.landing,shot.aim);
}

function syncSweepPause() {
  if (!run || !['X','Y'].includes(run.stage)) return;
  const now = performance.now();
  if (document.hidden || $('#match-dialog').open) run.pausedAt ??= now;
  else if (run.pausedAt !== undefined) {
    run.started += now-run.pausedAt;
    delete run.pausedAt;
  }
}

document.addEventListener('visibilitychange',syncSweepPause);

function matchDialog(content) {
  const dialog = $('#match-dialog');
  $('#dialog-content').innerHTML = content;
  if (!dialog.open) dialog.showModal();
  syncSweepPause();
}
function showResult(match) {
  const {game,summary} = match;
  if (match.labHits && match.stage === 'done') {
    matchDialog(`<h2>60 鏢完成</h2><p>${labLabel(game.config.lab)}</p><div class="lab-stats">
      ${LAB_TARGETS.map(([name],i)=>stat(pct(match.labHits[i],20),name)).join('')}</div>
      ${btn('返回校準','match-return','','secondary wide')}`);
    return;
  }
  if (!summary) return;
  const daily = game.config.daily;
  matchDialog(`<span class="eyebrow">${MODES[game.mode]} · RESULT</span><h2>${endLabel(game)}</h2>
    <div class="result-score">${summary.record.score}${game.single ? '' : ' : '+summary.record.rival}</div>
    ${game.result.reason === 'roundLimit' && !game.single && !game.config.pressure ? '<p>達到回合上限，按分數及封數決定結果。</p>' : ''}
    <div class="result-stats">${stat(game.mode === 'cricket' ? fixed(summary.p.mpr) : fixed(summary.p.ppd),game.mode === 'cricket' ? 'MPR' : 'PPD')}${daily || game.config.pressure ? stat(game.players[0].darts,'已投飛鏢') : stat('+'+fmt(summary.prize)+' G','獎金')}</div>
    ${summary.pressureBest ? '<p class="result-progress">刷新關鍵局最佳</p>' : ''}
    ${summary.dailyBest ? '<p class="result-progress">刷新今日最佳</p>' : ''}
    ${summary.progress ? `<p class="result-progress">${summary.progress}</p>` : ''}
    <div class="two-actions">${btn('返回','match-return','','secondary')}
    ${hasReplay(match.id) ? btn('回放','replay',match.id,'secondary') : ''}
    ${game.config.career ? (profile.event ? btn('繼續賽事','event-next') : '') : btn('再玩一局','rematch')}</div>`);
}

function showHistory(match) {
  const {game} = match;
  if (match.stage === 'done') { showResult(match); return; }
  matchDialog(`<span class="eyebrow">SCORE HISTORY</span><h2>回合紀錄</h2>
    ${game.config.career ? `<p>${eventFor(game.config.index,game.config.season).name} · 第 ${game.config.leg+1} 局 · 局數 ${game.config.wins.join('–')}</p>` : ''}
    <div class="match-history">${[...game.history].reverse().map(row => `<div class="log-row"><span>R ${row.round} · ${row.turn ? 'AI' : '你'}</span><span>${row.darts.map(dart => dart.hit.label).join(' / ')}</span><b>${row.bust ? 'BUST' : row.points}</b></div>`).join('') || '<p>完成首個回合後會顯示投擲紀錄。</p>'}</div>
    ${btn('返回比賽','close-dialog','','secondary wide')}`);
}
function abort() {
  const next = run.from;
  const match = run;
  run = null;
  cancelAnimationFrame(match.frame);
  fx.stop();
  render(next);
}

function openReplay(id) {
  const snapshot = profile.replays.find(entry => entry.id === id);
  if (!snapshot) return;
  const frames = framesFor(snapshot);
  if (!frames.length) { toast('無法讀取該場回放'); return; }
  if (run) abort();
  const from = page;
  page = 'replay';
  replayView = {frames,from,index:0,timer:0,playing:false,config:snapshot.config};
  app.innerHTML = shell(`<section class="panel replay-panel">
    ${title('MATCH REPLAY','逐鏢回放',snapshot.config.daily ? dailyLabel(snapshot.config.daily) : MODES[snapshot.config.mode])}
    <div class="replay-result" id="replay-result" aria-live="polite"></div>
    <div id="replay-marks"></div>
    <div class="highlight-strip">${highlights(frames).map(({name,index})=>btn(name,'replay-jump',index,'secondary')).join('')}</div>
    <div class="arena replay-arena">${boardSVG()}</div>
    <label class="field">逐鏢位置<input id="replay-position" type="range" min="1" max="${frames.length}" value="1"></label>
    <div class="replay-keys">${btn('上一鏢','replay-step',-1,'secondary')}
      ${btn('播放','replay-play')}${btn('下一鏢','replay-step',1,'secondary')}</div>
    ${btn('返回','replay-back','','secondary wide')}</section>`);
  window.scrollTo(0,0);
  paintReplay();
}

function paintReplay() {
  const {frames,index,playing,config} = replayView;
  const frame = frames[index];
  const board = $('.board');
  aimMarker(board,frame.dart.aim);
  feedbackMarkers(board,[frame.dart]);
  dartMarkers(board,frame.darts,frame.side === 1);
  const phase = frame.cork ? 'Side Bull '+frame.pair : '第 '+frame.round+' 回合';
  const {aim,landing:target} = frame.dart;
  const offset = frame.cork
    ? '距離牛心 '+fixed(Math.hypot(target.x,target.y))
    : (frame.dart.contact === 'brush' ? hitAt(frame.dart.entry,config.fat).label+' → '+frame.dart.hit.label+' · ' : '')+
      (frame.dart.contacts?.length ? frame.dart.contacts.map(hit=>CONTACT_LABELS[hit.part]).join(' / ')+' · ' : '')+
      '落點偏差 X '+signed(target.x-aim.x)+' / Y '+signed(target.y-aim.y);
  const message = frame.cork && frame.tied ? ' · 重擲' : frame.cork && frame.winner != null
    ? (frame.winner ? ' · AI 先手' : ' · 你先手') : frame.bust ? ' · Bust' : '';
  const score = config.daily || config.mode === 'count' ? frame.scores[0] : frame.scores.join(' : ');
  $('#replay-result').innerHTML = `<span>${phase} · ${frame.side ? 'AI' : '你'}<br><strong>${frame.dart.hit.label}${message}</strong><br><small class="muted">${offset}</small></span>
    <span>${score}<br>${index+1} / ${frames.length}</span>`;
  $('#replay-marks').innerHTML = frame.marks ? `<div class="cricket-marks">${TARGETS.map(n =>
    `<div><b>${marks(frame.marks[0][n])}</b><span>${n === 25 ? 'B' : n}</span><b>${marks(frame.marks[1][n])}</b></div>`).join('')}</div>` : '';
  $('#replay-position').value = index+1;
  $('[data-action=replay-play]').textContent = playing ? '暫停' : '播放';
  $('[data-action=replay-step][data-value="-1"]').disabled = index === 0;
  $('[data-action=replay-step][data-value="1"]').disabled = index === frames.length-1;
}

function moveReplay(index) {
  if (!replayView) return;
  clearTimeout(replayView.timer);
  replayView.playing = false;
  replayView.index = Math.max(0,Math.min(replayView.frames.length-1,index));
  paintReplay();
}

function playReplay() {
  const view = replayView;
  if (!view) return;
  if (view.playing) { moveReplay(view.index); return; }
  if (view.index === view.frames.length-1) view.index = 0;
  view.playing = true;
  paintReplay();
  const step = () => {
    if (replayView !== view || !view.playing) return;
    if (view.index === view.frames.length-1) { moveReplay(view.index); return; }
    view.index++;
    paintReplay();
    view.timer = setTimeout(step,700);
  };
  view.timer = setTimeout(step,700);
}

const actions = {
  replay:openReplay,
  'replay-jump':index => moveReplay(Number(index)),
  'replay-step':by => moveReplay(replayView.index+Number(by)),
  'replay-play':playReplay,
  'replay-back':() => render(replayView.from),
  nav:key => render(key),
  mode:key => { quick.mode = key; render(); },
  'quick-start':() => begin({...quick,cork:quick.mode !== 'count'}),
  'pressure-start':id => { const config=pressureConfig(id); if (config) begin(config,'pressure'); },
  'daily-start':() => begin(dailyConfig(dailyFor()),'daily'),
  'lab-start':id=>{if (id === 'legacy' || Object.hasOwn(DIFFICULTIES,id)) begin({mode:'practice',drill:'lab',lab:id,difficulty:difficultyKey(id,'arcade')},'lab');},
  drill:key => begin({mode:'practice',drill:key}),
  'event-start':key => { if (canStart() && startEvent(profile,Number(key))) { persist(); begin(eventConfig(profile),'career'); } },
  'event-next':() => {
    if (profile.active?.config.career) actions.resume();
    else if (profile.event) begin(eventConfig(profile),'career');
  },
  resume:() => {
    const snapshot = profile.active;
    if (!snapshot) return;
    const from = snapshot.config.pressure ? 'pressure' : snapshot.config.daily ? 'daily' : snapshot.config.career ? 'career' : 'quick';
    begin(snapshot.config,from,snapshot);
  },
  discard:() => {
    if (profile.active && window.confirm('放棄本局已投的飛鏢及分數？')) { profile.active = null; persist(); render(); }
  },
  'event-drop':() => {
    if (window.confirm('退出賽事並清除本次淘汰賽進度？')) { profile.event = null; if (profile.active?.config.career) profile.active = null; persist(); render(); }
  },
  market:key => { market = key; render(); },
  buy:key => {
    if (!buy(profile,key)) { toast('金錢不足'); return; }
    persist(); audio.play('coin'); toast('已購入裝備'); render();
  },
  equip:key => {
    if (profile.owned.includes(key)) profile.equipped = key;
    const part = PARTS.find(item => item.id === key);
    if (part && profile.ownedParts.includes(key)) profile.parts[part.slot ?? key] = key;
    persist(); toast('已裝備'); render();
  },
  unequip:key => {
    const part = PARTS.find(item => item.id === key);
    if (part) { delete profile.parts[part.slot ?? key]; persist(); render(); }
  },
  throw:(_,event) => {
    if (run?.stage === 'done') showResult(run);
    else if (event.detail === 0) lock(run,event.timeStamp);
  },
  'skip-effect':() => fx.stop(),
  'match-info':() => showHistory(run),
  leave:() => {
    if (run.stage === 'done' || (run.game.mode === 'practice' && run.stage !== 'busy')) abort();
    else matchDialog(`<h2>返回大堂？</h2><p>${run.game.mode === 'practice' ? '本次練習會結束。' : '會保留最後一次已結算的投擲。'}</p>
      <div class="two-actions">${btn('繼續比賽','close-dialog','','secondary')}${btn('返回大堂','match-return','','primary')}</div>`);
  },
  'close-dialog':() => $('#match-dialog').close(),
  'match-return':abort,
  rematch:() => { const {rules,...config}=run.game.config; begin(config,run.from); },
  'audio-test':() => { audio.play('Victory'); toast('正在播放音樂、音效及旁白'); },
  export:() => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(profile,null,2)],{type:'application/json'}));
    const link = document.createElement('a'); link.href = url; link.download = 'darts-ascension-save.json';
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url),1000);
  },
  import:() => $('#import-file').click()
};

document.addEventListener('click',event => {
  const el = event.target.closest('[data-action]');
  if (el && !el.disabled) { audio.unlock(); audio.preload(); actions[el.dataset.action]?.(el.dataset.value,event); }
});
document.addEventListener('keydown',event => {
  if (event.code !== 'Space' || event.repeat || !run || $('#match-dialog').open || event.target.matches('button,input,select')) return;
  event.preventDefault();
  audio.unlock(); audio.preload();
  if (run.stage === 'done') showResult(run);
  else lock(run,event.timeStamp);
});
document.addEventListener('submit',event => {
  if (event.target.id !== 'name-form') return;
  event.preventDefault();
  profile.name = new FormData(event.target).get('name').trim().slice(0,22) || 'PLAYER 01';
  persist(); render(); toast('已儲存玩家名稱');
});
document.addEventListener('input',event => {
  const el = event.target;
  if (el.id === 'replay-position') { moveReplay(Number(el.value)-1); return; }
  if (el.type !== 'range' || !el.dataset.setting) return;
  profile.settings[el.dataset.setting] = Number(el.value);
  el.nextElementSibling.value = el.value+'%';
  audio.sync();
});
document.addEventListener('change',async event => {
  const el = event.target;
  if (el.id === 'opponent') { quick.level = Number(el.value); render(); }
  if (el.id === 'out') quick.out = el.value;
  if (el.id === 'fat') quick.fat = el.checked;
  if (el.dataset.setting === 'difficulty') {
    profile.settings.difficulty=difficultyKey(el.value);
    persist(); render(); return;
  }
  if (el.dataset.setting) {
    profile.settings[el.dataset.setting] = el.type === 'checkbox' ? el.checked : Number(el.value);
    persist();
  }
  if (el.id !== 'import-file' || !el.files[0]) return;
  const file = el.files[0]; el.value = '';
  try {
    if (file.size > 3000000) throw new Error('檔案超過 3 MB');
    const data = parseSave(await file.text());
    if (!window.confirm('以此備份取代目前進度？')) return;
    profile = data;
    audio.settings = data.settings; fx.settings = data.settings; audio.sync();
    if (persist()) toast('已匯入存檔');
    render('settings');
  } catch (error) { toast(error instanceof SyntaxError ? '無效的 JSON 存檔' : error.message); }
});

render();
if (notice) toast(notice);
