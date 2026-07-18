let colorInputField = document.querySelector('#colorInput')
let colorForm = document.querySelector('form')
let colorList = document.querySelector('.colorList')
let body = document.querySelector('body');
let clearBtn = document.querySelector('.clearBtn')
let repeatBtn = document.querySelector('.repeatBtn')
let backBtn = document.querySelector('.backBtn')
let colorListContainer = [];

export function MainHandler(e){
  e.preventDefault();
  let colors = colorInputField.value;
  let InputColors = colorListContainer.push(colors)
  body.style.backgroundColor = colors
  setTimeout(() => {
    colorInputField.value = '';
    colorList.innerHTML = colorListContainer
  }, 1000);
}

export function removeColor(){
   colorListContainer.pop()
   setInterval(() => {
    colorListContainer
    colorList.innerHTML = colorListContainer
   }, 1000);
}

export function clearList(){
   colorList.innerHTML = '';
   colorListContainer = [];
}

export function repeatColor() {
   let index = 0;
    const interval = setInterval(() => {
        body.style.backgroundColor = colorListContainer[index];
        index++;
        if (index === colorListContainer.length) {
            clearInterval(interval);
        }
    }, 3000);
}

