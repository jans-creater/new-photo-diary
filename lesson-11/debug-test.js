const diaries = [
  { title: '第一天', mood: '开心' },
  { title: '第二天', mood: '难过' },
  { title: '第三天', mood: '开心' },
  { title: '第四天', mood: '开心' }
];

let happyCount = 0;

for (const one of diaries) {
  if (one.mood === '开心') {
    happyCount = happyCount + 1;
  }
  console.log(one.title, happyCount);
}

document.querySelector('#result').textContent = `开心有 ${happyCount} 条`;
