const loadBtn = document.querySelector('#load-btn');
const loadUl = document.querySelector('#load-ul');
const loadStatus = document.querySelector('#load-status');

loadBtn.addEventListener('click',async function(){
  loadStatus.textContent = '加载中...';
  
  try{
  const promise = fetch('quotes.json');
  const response = await promise;
  let text = await response.json();

  loadUl.innerHTML = '';
  console.log(text);
  for(const one of text){
    const Text = `
    <li>${one}</li>
    `
    loadUl.innerHTML += Text;
  }
  loadStatus.textContent = `加载完成,共有${text.length}条`;
  }catch(e){
    loadStatus.textContent = `加载失败,原因是:` + e;
  }
})