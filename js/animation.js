import {dartColor, paintDart} from './dart-art.js';

const COLORS = {
  Bull:['#ffd390',16,240,'+ BULL'], 'Hat Trick':['#b6fc78',64,1000,'3 × BULL'],
  'Low Ton':['#8ee6a3',18,740,'100–150'], 'High Ton':['#88dcf2',44,820,'151+'],
  'Ton 80':['#ffb860',90,1320,'T20 / T20 / T20'], 'Three in a Bed':['#c6a1f9',55,920,'THREE MATCHING BEDS'],
  'White Horse':['#edfffc',80,1200,'3 DISTINCT CRICKET TRIPLES'], 'Game Shot':['#adf585',52,920,'LEG COMPLETE'],
  Bust:['#ffa190',22,760,'分數回復至回合起點'], Victory:['#dcff83',90,1150,'勝出'],
  Defeat:['#b8a6ca',21,630,'落敗'],
  'SIDE BULL':['#79e8da',30,680,'擲牛決先手'],
  'DECIDING LEG':['#ffc66f',38,820,'決勝局'],
  'MATCH POINT':['#ffac75',37,760,'決勝結鏢'],
  'CHAMPION':['#ffe180',105,1380,'冠軍鏢']
};

export class AnimationManager {
  constructor(settings) { this.settings = settings; }
  mount() {
    this.canvas = document.querySelector('#fx');
    this.overlay = document.querySelector('#award');
    this.context = this.canvas.getContext('2d');
  }
  stop() {
    cancelAnimationFrame(this.frame);
    this.clear();
    this.overlay?.classList.remove('show');
    this.overlay?.setAttribute('aria-hidden','true');
    this.complete?.();
    this.complete = null;
  }
  clear() {
    if (!this.context) return;
    this.context.save();
    this.context.resetTransform();
    this.context.clearRect(0,0,this.canvas.width,this.canvas.height);
    this.context.restore();
  }
  get reduced() { return this.settings.reduced || matchMedia('(prefers-reduced-motion: reduce)').matches; }
  fit() {
    const {width,height} = this.canvas.getBoundingClientRect();
    const ratio = Math.min(2,devicePixelRatio || 1);
    this.canvas.width = Math.round(width*ratio);
    this.canvas.height = Math.round(height*ratio);
    this.context.setTransform(ratio,0,0,ratio,0,0);
    return {width,height};
  }
  run(duration, draw) {
    if (!this.context) return Promise.resolve();
    this.stop();
    const started = performance.now();
    return new Promise(resolve => {
      this.complete = resolve;
      const paint = now => {
        const fraction = Math.min(1,(now-started)/duration);
        this.clear();
        draw(fraction);
        if (fraction < 1) this.frame = requestAnimationFrame(paint);
        else this.stop();
      };
      this.frame = requestAnimationFrame(paint);
    });
  }
  fly(board, p, opponent, {entry=p,close=false,brush=false}={}) {
    if (this.settings.skipFlight || !this.context) return Promise.resolve();
    const {width,height} = this.fit();
    const reduced = this.reduced;
    const color = dartColor(opponent);
    const {x,y} = this.project(board,p);
    const end = {x:Math.max(-20,Math.min(width+20,x)), y:Math.max(-20,Math.min(height+20,y))};
    const approach = brush && !reduced ? this.project(board,entry) : end;
    const start = reduced
      ? {x:end.x+(opponent ? -22 : 22), y:end.y+54}
      : {x:width*(opponent ? .24 : .76), y:height*.87};
    const lift = reduced ? 0 : Math.min(46,Math.abs(start.y-end.y)*.14);
    const bend = reduced ? 0 : width*(opponent ? -.06 : .06);
    const at = t => {
      if (brush && !reduced && t >= .84) {
        const blend = (t-.84)/.16;
        return {x:approach.x+(end.x-approach.x)*blend,y:approach.y+(end.y-approach.y)*blend};
      }
      const travel = brush && !reduced ? t/.84 : t;
      return {
        x:start.x + (approach.x-start.x)*travel + bend*Math.sin(Math.PI*travel),
        y:start.y + (approach.y-start.y)*travel - lift*Math.sin(Math.PI*travel)
      };
    };

    const flight = this.run(reduced ? 165 : close && !this.settings.skip ? 730 : 335, fraction => {
      const ctx = this.context;
      const t = close && !reduced && !this.settings.skip
        ? 1-(1-fraction)**2 : fraction * (.88+.12*fraction);
      const head = at(t);
      const direction = at(t+.012);
      const angle = Math.atan2(direction.y-head.y,direction.x-head.x);
      const scale = reduced ? .39-.09*t : .98-.69*t;
      if (!reduced && fraction > .035) {
        const tail = at(Math.max(0,t-.29));
        const middle = at(Math.max(0,t-.15));
        const trail = ctx.createLinearGradient(tail.x,tail.y,head.x,head.y);
        trail.addColorStop(0,color+'00');
        trail.addColorStop(.6,color+'45');
        trail.addColorStop(1,color+'bb');
        ctx.strokeStyle = trail;
        ctx.lineWidth = 1 + scale*5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tail.x,tail.y);
        ctx.quadraticCurveTo(middle.x,middle.y,head.x,head.y);
        ctx.stroke();
      }

      ctx.save();
      ctx.translate(head.x,head.y);
      ctx.rotate(angle);
      const roll = reduced ? 1 : .7+.3*Math.cos(t*Math.PI*4);
      ctx.scale(scale,scale*roll);
      paintDart(ctx,color);
      ctx.restore();
    });

    // Clear the flight flag synchronously on finish or cancel, before the arena can change.
    const finish = this.complete;
    const canvas = this.canvas;
    canvas.dataset.flight = reduced ? 'reduced' : 'full';
    this.complete = () => { delete canvas.dataset.flight; finish(); };
    return flight;
  }

  project(board, p) {
    const rect = this.canvas.getBoundingClientRect();
    const point = new DOMPoint(p.x,p.y).matrixTransform(board.getScreenCTM());
    return {x:point.x-rect.left,y:point.y-rect.top,width:rect.width,height:rect.height};
  }

  deflect(board, p, opponent) {
    if (this.settings.skipFlight || this.reduced || !this.context) return Promise.resolve();
    this.fit();
    const {x,y} = this.project(board,p);
    const direction = opponent ? -1 : 1;
    const color = dartColor(opponent);
    return this.run(250, t => {
      const ctx = this.context;
      ctx.save();
      ctx.translate(x+direction*65*t,y-78*t+167*t*t);
      ctx.rotate(-2+direction*t*3.8);
      ctx.scale(.3+.12*t,.3+.12*t);
      paintDart(ctx,color);
      ctx.restore();
    });
  }

  strike(board, {landing, hit, contact, before}, opponent) {
    if (this.settings.skipFlight) return;
    const {x,y,width,height} = this.project(board,landing);
    const cue = document.createElement('div');
    const reduced = this.reduced;
    cue.className = 'strike-cue';
    cue.dataset.motion = reduced ? 'reduced' : 'full';
    cue.dataset.hit = contact === 'brush' ? 'brush' : hit.m ? 'hit' : hit.label === 'BOUNCE OUT' ? 'bounce' : 'miss';
    cue.setAttribute('aria-hidden','true');
    cue.style.left = Math.max(4,Math.min(width-4,x))+'px';
    cue.style.top = Math.max(18,Math.min(height-18,y))+'px';
    cue.style.setProperty('--strike-color',hit.m ? dartColor(opponent) : cue.dataset.hit === 'bounce' ? '#ffc080' : '#d6dcd9');
    cue.style.setProperty('--label-shift',
      Math.max(62,Math.min(width-62,x)) - Math.max(4,Math.min(width-4,x)) + 'px');
    if (y < 42) cue.dataset.low = 'true';
    const label = document.createElement('span');
    label.textContent = contact === 'brush' ? (before !== hit.label ? before+' → '+hit.label : '擦鏢 · '+hit.label) : hit.label;
    cue.append(label);
    this.cue?.remove();
    this.canvas.after(cue);
    this.cue = cue;
    cue.addEventListener('animationend', event => {
      if (event.target === cue) cue.remove();
    });
    if (hit.m && !reduced) {
      this.recoil?.cancel();
      this.recoil = board.animate([
        {transform:'translate(0,0)'},
        {transform:`translate(${opponent ? -1.5 : 1.5}px,-1.5px)`,offset:.18},
        {transform:'translate(0,.7px)',offset:.47},
        {transform:'translate(0,0)'}
      ],{duration:155,easing:'ease-out'});
    }
  }

  award(name,side,caption) {
    if (this.settings.skip || !COLORS[name]) return Promise.resolve();
    const [color,count,duration,subtitle] = COLORS[name];
    const {width,height} = this.fit();
    const particles = Array.from({length:this.reduced ? 0 : count},(_,i) => ({
      angle:i/count * Math.PI * 2 + Math.random()*.23, speed:25+Math.random()*width*.62, size:1+Math.random()*4
    }));
    const show = this.run(this.reduced ? Math.min(520,duration) : duration,f => {
      const {context:ctx} = this;
      ctx.globalAlpha = 1-f;
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      const x = width/2;
      const y = height*.40;
      const radius = width*.53*f;
      if (!this.reduced) {
        ctx.beginPath(); ctx.arc(x,y,8+radius,0,Math.PI*2); ctx.stroke();
        if (count > 50) { ctx.beginPath(); ctx.arc(x,y,7+radius*.66,0,Math.PI*2); ctx.stroke(); }
      }
      if (!this.reduced && ['Ton 80','White Horse','Bust','Hat Trick','Game Shot','Three in a Bed','Victory'].includes(name)) {
        ctx.lineWidth = 1.5;
        if (name === 'Hat Trick' || name === 'Three in a Bed') {
          for (let i=0;i<3;i++) {
            ctx.beginPath();
            ctx.arc(x+(i-1)*width*.22,y,5+radius*.37,0,Math.PI*2);
            ctx.stroke();
          }
        } else if (name === 'Game Shot') {
          ctx.strokeRect(x-radius*.7,y-radius*.32,radius*1.4,radius*.64);
          ctx.strokeRect(x-radius*.8,y-radius*.4,radius*1.6,radius*.8);
        } else {
          const slant = name === 'Bust' ? -1 : name === 'White Horse' ? .32 : 1;
          for (let i=0;i<(name === 'Bust' ? 3 : 7);i++) {
            const dx = (i-3)*width*.21;
            ctx.beginPath();
            ctx.moveTo(x+dx+radius,y-height*.45);
            ctx.lineTo(x+dx+radius+slant*height*.65,y+height*.55);
            ctx.stroke();
          }
        }
      }
      for (const p of particles) {
        const px = x+Math.cos(p.angle)*p.speed*f;
        const py = y+Math.sin(p.angle)*p.speed*f+f*f*45;
        if (count > 50) ctx.fillRect(px,py,p.size*2,p.size);
        else { ctx.beginPath(); ctx.arc(px,py,p.size*.65,0,Math.PI*2); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
    });
    if (name !== 'Bull') {
      this.overlay.style.setProperty('--award',color);
      this.overlay.dataset.type = name;
      this.overlay.dataset.motion = this.reduced ? 'low' : 'full';
      this.overlay.querySelector('small').textContent = side;
      this.overlay.querySelector('strong').textContent = name;
      this.overlay.querySelector('span').textContent = caption ?? subtitle;
      this.overlay.classList.add('show');
      this.overlay.setAttribute('aria-hidden','false');
    }
    return show;
  }
}
