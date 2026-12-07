const firstDiary = { title:'测试',date:'测试',text:'测试' };

console.log(firstDiary);

let ChangeTitle  =  document.querySelector('#change-title');
let Firsth2 = document.querySelector('.diary-card h2');
let Firstp = document.querySelector('.diary-card p');

ChangeTitle.addEventListener('click',function(){
  Firsth2.textContent = firstDiary.title;
  Firstp.textContent = firstDiary.date;
  ChangeTitle.textContent = '已换好';
  console.log('按钮被点了');
});
