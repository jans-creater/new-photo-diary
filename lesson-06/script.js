const diaries = [
  {title:'第一天',date:'1',img:'01.jpg',text:'今天去了图书馆'},
  {title:'第二天',date:'2',img:'02.jpg',text:'今天打了羽毛球'},
  {title:'第三天',date:'3',img:'03.jpg',text:'今天打了会游戏'}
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