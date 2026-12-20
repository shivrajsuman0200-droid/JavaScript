let randomNumber = parseInt(Math.random()*100+1); // the number will be between 0 to 100.

const submit = document.getElementById('subt')
const userInput = document.getElementById('guessField')
const guessSlot = document.querySelector('.guesses')
const remaining = document.querySelector('.lastResult')
const result = document.querySelector('.lowOrHigh')
const startOver = document.querySelector('.resultParas')

const pa = document.createElement('p')

let prevGuess = []
let numGuess = 1

let playGame = true

if(playGame){
    submit.addEventListener('click',function(e){
        e.preventDefault()
        let guess = parseInt(userInput.value)
        // console.log(guess);
        const validation = validateGuess(guess)
    })
}

// validation => will check if the input provided is valid or not
function validateGuess(guess){
    if(isNaN(guess)){
        alert('Please enter a valid number')
    }
    else if(guess<1){
        alert('Please enter a number more than or equal to 1')
    }
    else if(guess>100){
        alert('Please enter a number less than or equal to 100')
    }
else{
    prevGuess.push(guess)
}
if(numGuess===11){
displayGuess(guess)
displayMessage(`Game over. Random number was ${randomNumber}`)
endGame()
}
else{
    displayGuess(guess)
    checkGuess(guess)
}
    
}

// Check guess => will check if the guess matches the random number
function checkGuess(guess){
    if(guess===randomNumber){
        displayMessage(`You guessed it right`)
        endGame()
    }
    else if(guess<randomNumber){
        displayMessage(`Number is Too Low`)
    }
    else if(guess>randomNumber){
        displayMessage(`Number is Too High`)
    }
}

// displaying the guess => displays the guess you provided 
function displayGuess(guess){
    userInput.value = ""  
    guessSlot.innerHTML += ` ${guess}`
    numGuess++;
    remaining.innerHTML = `${11-numGuess}`
}

// displaying the result => Dom manipulation 
function displayMessage(message){
    result.innerHTML = `<h2>${message}</h2>`
}

// End game 
function endGame(){
    userInput.value=""
    userInput.setAttribute('disabled','') // make sure the user is not able to add more values
    submit.setAttribute('disabled','')
    pa.classList.add('button')
    pa.innerHTML=`<h2 id="newGame">Start new Game</h2>`;
    startOver.appendChild(pa);
    // console.log(p);
    
    playGame  = false;
    newGame()
}

// start a new game
function newGame(){
    const newGame = document.querySelector('.button')
    newGame.addEventListener('click',function(e){
        prevGuess=[]
        numGuess=1
        randomNumber = parseInt(Math.random()*100+1);
        guessSlot.innerHTML=''
        remaining.innerHTML=`${11-numGuess}`
        userInput.removeAttribute('disabled')
        submit.removeAttribute('disabled')
        startOver.removeChild('pa')

        playGame = true

    })

}





























