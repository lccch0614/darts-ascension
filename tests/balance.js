import {Game,gameStats} from '../js/game.js';
import {aiThrow,OPPONENTS} from '../js/ai.js';

let seed = 405201;
const rng = () => {
  seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
  return (seed + .5)/2**32;
};

for (const [level,opponent] of OPPONENTS.entries()) {
  const means = [];
  for (const mode of ['501','cricket']) {
    let darts = 0;
    let total = 0;
    let caps = 0;
    for (let i=0;i<350;i++) {
      const game = new Game({mode,level,out:'double',fat:false,first:i%2});
      while (!game.result) {
        const shot = aiThrow(game,level,rng);
        const outcome = game.throw(shot.landing,shot.aim);
        if (outcome.end && !game.result) game.advance();
      }
      const one = gameStats(game,0);
      const two = gameStats(game,1);
      const [key,multiplier] = mode === '501' ? ['points',1] : ['marks',3];
      darts += one.darts + two.darts;
      total += multiplier * (one[key]+two[key]);
      caps += Number(game.result.reason === 'roundLimit');
    }
    means.push((total/darts).toFixed(2)+' / '+(100*caps/350).toFixed(1)+'% limit');
  }
  console.log(opponent.tier.padEnd(13), '501 PPD:',means[0], ' Cricket MPR:',means[1]);
}
