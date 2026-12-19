const randomNumber = parseInt(Math.random()*100+1); // the number will be between 0 to 100.

const submit = document.getElementById('subt')
const userInput = document.getElementById('guessField')
const guessSlot = document.querySelector('.guesses')
const guessRem = document.querySelector('.lastResult')
const result = document.querySelector('.lowOrHigh')
const startOver = document.querySelector('resultParas')

const p = document.createElement('p')

let prevGuess = []
let numGuess = 1

let playGame = true





























