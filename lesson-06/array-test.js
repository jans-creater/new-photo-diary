const fruit = [{fruit:'apple'},{fruit:'banana'},{fruit:'orange'}];

const List = document.querySelector('#list');

for(const one of fruit){
  const Fruit = `
    <li>${one.fruit}</li>
  `
  List.innerHTML += Fruit;
}