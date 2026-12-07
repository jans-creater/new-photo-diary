const oneword = {title:'1',date:'1',text:'1'};

let changeword = document.querySelector('#change');
let changetext = document.querySelector('.oneword p');

changeword.addEventListener('click',function(){
  changetext.textContent = oneword.text;
  console.log('changetext');
});