// Generate a random number between 1 and 100
let randomNum = Math.round(Math.random() * 100) + 1;
console.log(randomNum);

const submit = document.querySelector(".guessSubmit");
const userInput = document.querySelector(".guessField");
const guessSlot = document.querySelector(".guesses");
const remaining = document.querySelector(".lastResult");
const lowOrHi = document.querySelector(".lowOrHi");
const gameOver = document.querySelector(".resultParas");

const p = document.createElement("p");

let attempts = 0;
let playGame = true;

if (playGame) {
  submit.addEventListener("click", function (e) {
    e.preventDefault();

    const num = parseInt(userInput.value);
    valid(num);
  });
}

function valid(num) {
  if (num < 1 || num === "" || num > 100 || isNaN(num)) {
    alert("Please enter a valid number between 1 and 100");
    return;
  }

  updateGuess(num);
  checkGuess(num);

  if (attempts >= 10) {
    displayMessage(`Game Over! The number was ${randomNum}`);
    endGame();
    return;
  }
}

function checkGuess(num) {
  if (num == randomNum) {
    displayMessage(`You guessed it right!`);
    endGame();
    return;
  }

  if (num < randomNum) {
    displayMessage(`Your guess is too low!`);
    return;
  }

  if (num > randomNum) {
    displayMessage(`Your guess is too high!`);
    return;
  }
}

function updateGuess(num) {
  userInput.value = "";
  guessSlot.textContent += num + " ";
  attempts++;
  remaining.textContent = `${Math.max(0, 10 - attempts)}`;
}

function displayMessage(message) {
  lowOrHi.textContent = message;
}

function endGame() {
  userInput.value = "";
  userInput.setAttribute("disabled", "");
  p.classList.add("button");
  p.innerHTML = "<h2 id = 'newGame'> Start new Game </h2>";
  gameOver.appendChild(p);
  playGame = false;
  newGame();
}

function newGame() {
  document.querySelector("#newGame").addEventListener("click", function (e) {
    randomNum = Math.round(Math.random() * 100) + 1;
    attempts = 1;
    guessSlot.textContent = "";
    remaining.textContent = 10;
    lowOrHi.textContent = "";
    userInput.removeAttribute("disabled");
    gameOver.removeChild(p);
    playGame = true;
  });
}
