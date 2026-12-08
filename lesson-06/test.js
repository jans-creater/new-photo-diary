const diaries = [
  {title:'标题',date:'1',img:'01.jpg',text:'1'},
  {title:'标题',date:'2',img:'02.jpg',text:'2'},
  {title:'标题',date:'3',img:'03.jpg',text:'3'}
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