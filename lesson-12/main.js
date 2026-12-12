import {diaries} from './diaries.js';
import chalk from 'chalk';

console.log(chalk.green('照片日记·命令行版'));
console.log('作者:李俊豪');
console.log('-------------------');
console.log(`共${diaries.length}条`);

let index = 1;
let happy = 0;

for(const one of diaries){
  const card =`
  ${index}. ${one.title} ${one.date} ${one.img} ${one.text} ${one.mood}
  `
  console.log(card);
  index = index + 1;

  if(one.mood === '开心'){
    happy = happy + 1;
  }
}

console.log('[开心]:' + happy + '条');