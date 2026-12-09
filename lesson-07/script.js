const diaries = [
  {title:'第一天',date:'1',img:'01.jpg',text:'1'},
  {title:'第二天',date:'2',img:'02.jpg',text:'2'},
  {title:'第三天',date:'3',img:'03.jpg',text:'3'}
]

const cardList = document.querySelector('#card-list');

for(const one of diaries){
  const card = `
  <div class="diary-card">
    <h2>${one.title}</h2>
    <p>${one.date}</p>
    <img src="${one.img}">
    <p>${one.text}</p>
  </div>
  `
  cardList.innerHTML += card;
}

const inputTitle = document.querySelector('#input-title');
const inputDate = document.querySelector('#input-date');
const inputText = document.querySelector('#input-text');
const addBtn = document.querySelector('#add-btn');
const h1Title = document.querySelector('#h1-title');

addBtn.addEventListener('click',function(){
  const newDiary = {title:inputTitle.value,date:inputDate.value,img:'01.jpg',text:inputText.value};
   diaries.push(newDiary);
  
  const newCard = `
    <div class="diary-card">
      <h2>${newDiary.title}</h2>
      <p>日期:${newDiary.date}</p>
      <img src="${newDiary.img}">
      <p>${newDiary.text}</p>
    </div>
  `
  cardList.innerHTML += newCard;
  
  inputTitle.value='';
  inputDate.value='';
  inputText.value='';

  h1Title.textContent = `共${diaries.length}条`;
});