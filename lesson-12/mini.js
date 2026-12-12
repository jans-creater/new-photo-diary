import {game} from './mini-data.js';

for(const one of game){
  const gamelist = `
  · ${one}
  `
  console.log(gamelist);
}