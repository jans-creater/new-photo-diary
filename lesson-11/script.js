const Defaultdiaries = [
  {title:'第一天',date:'1',img:'01.jpg',text:'1'},
  {title:'第二天',date:'2',img:'02.jpg',text:'2'},
  {title:'第三天',date:'3',img:'03.jpg',text:'3'}
]
let diaries = Defaultdiaries;

const saved = localStorage.getItem('diaries');

const noticeEl = document.querySelector('#notice');
const cardList = document.querySelector('#card-list');
const Inputtitle = document.querySelector('#input-title');
const Inputdate = document.querySelector('#input-date');
const Inputtext = document.querySelector('#input-text');
const addBtn = document.querySelector('#add-btn');
const H1title = document.querySelector('#h1-title');

if(saved === null){
  noticeEl.textContent = '存档为空,使用默认存档';
  diaries = Defaultdiaries;
}else{
  try{
  diaries = JSON.parse(saved);
  noticeEl.textContent = '存档加载正常';
  }catch(e){
    diaries = Defaultdiaries;
    noticeEl.textContent = '存档已损坏,返回默认存档';
  }
};

 cardList.innerHTML ='';

  for(const one of diaries){
    const card = `
    <article class="diary-card">
      <h2>${one.title}</h2>
      <time>${one.date}</time>
      <img src="${one.img}" alt="${one.title}">
      <p>${one.text}</p>
    </article>
    `
    cardList.innerHTML += card;
  }

  addBtn.addEventListener('click',function(){
    const newDiary = {title:Inputtitle.value,date:Inputdate.value,img:'01.jpg',text:Inputtext.value};

    diaries.push(newDiary);
    localStorage.setItem('diaries',JSON.stringify(diaries));

    const card = `
    <article class="diary-card">
      <h2>${newDiary.title}</h2>
      <time>${newDiary.date}</time>
      <img src="${newDiary.img}" alt="${newDiary.title}">
      <p>${newDiary.text}</p>
    </article>
    `
    cardList.innerHTML += card;

    Inputtitle.value ='';
    Inputdate.value ='';
    Inputtext.value ='';

    H1title.textContent = `共有${diaries.length}条日记`;
  });


const loadBtn = document.querySelector('#load-btn');
const loadStatus = document.querySelector('#load-status');

loadBtn.addEventListener('click',async function(){
  loadStatus.textContent = "加载中...";
  try{
    let promise = fetch('diaries.json');
    let response = await promise;
    diaries = await response.json();

    cardList.innerHTML = '';
    for(const one of diaries){
      
      const card = `
      <article class="diary-card">
        <h2>${one.title}</h2>
        <time>${one.date}</time>
        <img src="${one.img}" alt="${one.title}">
        <p>${one.text}</p>
      </article>
      `

      cardList.innerHTML += card;
    }
    loadStatus.textContent = `加载完成,共${diaries.length}条`;
    H1title.textContent = `共${diaries.length}条`;
  }catch(e){
    loadStatus.textContent = `加载失败,原因是:` + e;
  };
});