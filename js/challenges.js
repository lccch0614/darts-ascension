export const PRESSURE = {
  'checkout-96': {
    name:'三鏢結 96',mode:'501',level:3,score:[96,32],
    description:'你只有一輪三鏢。對手已經剩 D16。'
  },
  'cricket-save': {
    name:'Cricket 反擊',mode:'cricket',level:3,score:[0,25],
    description:'落後 25 分。你尚欠一個 20，對手尚欠一個 Bull。'
  }
};

export function pressureConfig(id) {
  const scenario = Object.hasOwn(PRESSURE,id) ? PRESSURE[id] : null;
  return scenario ? {mode:scenario.mode,level:scenario.level,out:'double',pressure:id} : null;
}

export function pressureStarter(game) {
  const scenario = PRESSURE[game.config.pressure];
  game.players.forEach((player,side) => {
    player.score = scenario.score[side];
    if (game.mode === 'cricket') {
      for (const n of Object.keys(player.marks)) player.marks[n] = 3;
      player.marks[side ? 25 : 20] = 2;
    }
  });
}
