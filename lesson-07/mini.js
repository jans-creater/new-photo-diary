const wordList = [];

const List = document.querySelector('#list');
const inputWord = document.querySelector('#input-word');
const addBtn = document.querySelector('#add-btn');

addBtn.addEventListener('click',function(){
  const word = {word:inputWord.value};
  wordList.push(word);

  const newlist = `
  <li>${word.word}</li>
  `
  List.innerHTML += newlist;

  inputWord.value='';
})