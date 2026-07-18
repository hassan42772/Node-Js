import {MainHandler ,removeColor,clearList,repeatColor} from './controller.js'

let colorForm = document.querySelector('form')
let clearBtn = document.querySelector('.clearBtn')
let repeatBtn = document.querySelector('.repeatBtn')
let backBtn = document.querySelector('.backBtn')

colorForm.addEventListener('submit' , MainHandler)
clearBtn.addEventListener('click' , clearList)
repeatBtn.addEventListener('click' , repeatColor)
backBtn.addEventListener('click' , removeColor)

