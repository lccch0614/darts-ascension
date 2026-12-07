export class AudioManager {
  constructor(settings) { this.settings = settings; }
  unlock() {
    try {
      if (!this.ctx) {
        const Context = window.AudioContext || window.webkitAudioContext;
        if (!Context) return;
        this.ctx = new Context();
        this.channels = Object.fromEntries(['music','fx','voice'].map(key => {
          const gain = this.ctx.createGain();
          gain.connect(this.ctx.destination);
          return [key,gain];
        }));
        this.sync();
        this.noise = this.ctx.createBuffer(1,this.ctx.sampleRate * .65,this.ctx.sampleRate);
        const samples = this.noise.getChannelData(0);
        for (let i=0;i<samples.length;i++) samples[i] = Math.random()*2-1;
      }
      if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {});
    } catch {}
  }
  sync() {
    if (!this.ctx) return;
    for (const key of Object.keys(this.channels)) this.channels[key].gain.value = this.settings[key]/100;
  }
  tone(frequency,length,volume=.2,delay=0,type='sine',end=frequency,kind='fx') {
    if (!this.ctx) return;
    const t = this.ctx.currentTime+delay;
    const oscillator = this.ctx.createOscillator();
    const envelope = this.ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency,t);
    oscillator.frequency.exponentialRampToValueAtTime(end,t+length);
    envelope.gain.setValueAtTime(.001,t);
    envelope.gain.exponentialRampToValueAtTime(volume,t+.012);
    envelope.gain.exponentialRampToValueAtTime(.001,t+length);
    oscillator.connect(envelope);
    envelope.connect(this.channels[kind]);
    oscillator.start(t);
    oscillator.stop(t+length+.02);
  }
  burst(type, duration, volume) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const source = this.ctx.createBufferSource();
    const filter = this.ctx.createBiquadFilter();
    const amp = this.ctx.createGain();
    source.buffer = this.noise;
    filter.type = 'bandpass';
    filter.frequency.value = type;
    amp.gain.setValueAtTime(volume,t);
    amp.gain.exponentialRampToValueAtTime(.001,t+duration);
    source.connect(filter); filter.connect(amp); amp.connect(this.channels.fx);
    source.start(t); source.stop(t+duration);
  }
  play(name) {
    const chords = {
      Bull:[480,760], 'Hat Trick':[440,550,660,880], 'Ton 80':[294,392,587,784,1174],
      'Low Ton':[300,450,600], 'High Ton':[330,494,660,988], 'Three in a Bed':[300,400,500,800],
      'White Horse':[349,466,698,932], 'Game Shot':[392,587,784,1047], Bust:[175,112],
      Victory:[262,330,392,523,659,784], Defeat:[330,294,247,165], draw:[310,310],
      'SIDE BULL':[250,375,595], 'DECIDING LEG':[160,160,445],
      'MATCH POINT':[280,420,672,940], CHAMPION:[392,523,659,784,1047,1397],
      coin:[690,950,1450], change:[350,270], round:[245,370], X:[550], Y:[760]
    };
    if (name === 'throw') { this.burst(1700,.17,.13); return; }
    if (name === 'brush') { this.burst(3000,.075,.11); this.tone(606,.095,.09,0,'triangle',430); return; }
    if (name === 'focus') { this.tone(104,.36,.12,0,'sine',52); return; }
    if (name === 'crowd') { this.burst(1200,.59,.18); this.burst(480,.43,.14); return; }
    if (name === 'bounce') { this.burst(2050,.11,.22); this.tone(370,.14,.16,0,'triangle',142); return; }
    if (name === 'miss') { this.burst(460,.10,.12); return; }
    if (name === 'hit') { this.burst(800,.10,.29); this.tone(180,.10,.25,0,'triangle',65); return; }
    const chord = chords[name];
    if (!chord) return;
    const music = ['Victory','Defeat','draw'].includes(name);
    chord.forEach((freq,i) => this.tone(freq,music ? .46 : .19,music ? .095 : .19,i*(music ? .15 : .075),'triangle',freq,music ? 'music' : 'fx'));
    if (['Victory','Ton 80','White Horse','Hat Trick'].includes(name)) this.burst(980,.63,.2);
    if (['Game Shot','change','Victory','Defeat'].includes(name)) this.announce(name);
  }
  announce(name) {
    if (!this.settings.voice) return;
    const slug = {'Game Shot':'game-shot',change:'player-change',Victory:'victory',Defeat:'defeat'}[name];
    const fallback = () => {
      if (!window.speechSynthesis) return;
      const voice = new SpeechSynthesisUtterance(name === 'change' ? 'Player change' : name);
      voice.lang = 'en-GB'; voice.rate = .86; voice.volume = this.settings.voice/100;
      speechSynthesis.speak(voice);
    };
    if (this.voiceCache?.[slug] && this.ctx) {
      const source = this.ctx.createBufferSource();
      source.buffer = this.voiceCache[slug];
      source.connect(this.channels.voice);
      source.start();
    } else fallback();
  }
  async preload() {
    if (!this.ctx || this.voiceLoading) return;
    this.voiceLoading = true;
    this.voiceCache = {};
    await Promise.all(['game-shot','player-change','victory','defeat'].map(async slug => {
      try {
        const response = await fetch(`./assets/${slug}.wav`);
        if (response.ok) this.voiceCache[slug] = await this.ctx.decodeAudioData(await response.arrayBuffer());
      } catch {}
    }));
  }
}
