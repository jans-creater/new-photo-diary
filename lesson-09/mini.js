const inputword = document.querySelector('#word');
const addBtn = document.querySelector('#add-btn');
const Notice = document.querySelector('#notice');
const wordList = document.querySelector('#word-list');

const Word = [];
let oldword = Word;

const word1 = localStorage.getItem('oldword');

if(word1 === null){
  Notice.textContent = "数据为空";
}else{
  try{
    oldword = JSON.parse(word1);
    Notice.textContent = "已加载数据";
  }catch(e){
    oldword = Word;
    Notice.textContent = "数据已损坏";
  }
}

for(const one of oldword){
  const z =`
  <h2>${one}</h2>
  `
  wordList.innerHTML += z;
}

addBtn.addEventListener('click',function(){
  const newword = inputword.value;
  oldword.push(newword);
  localStorage.setItem('oldword',JSON.stringify(oldword));

  const x = `
    <h2>${newword}</h2>
  `
  wordList.innerHTML += x;

  inputword.value ='';
})

