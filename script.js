let numberToGuess = Math.round(Math.random() * 100) + 1;
let tries = 0;
let scores = JSON.parse(localStorage.getItem("scores")) || [];
let gameOver = false;
const headline = document.getElementById("headline");
const displayTries = document.getElementById("displayTries");
const myNumber = document.getElementById("myNumber");
const scoreList = document.getElementById("scoreList");



function guessTheNumber() {

    if (gameOver) {
      return;
    }

    tries = tries + 1;
    displayTries.innerHTML = 'Versuche:' + tries;

    if(numberToGuess == myNumber.value) {
      headline.innerHTML = '🥳 Glückwunsch DU hast gewonnen!!! 🥳';
      let jsConfetti = new JSConfetti();
      jsConfetti.addConfetti();

      document.getElementById("saveArea").style.display = "block";

      gameOver = true;
    }


    else if (numberToGuess > myNumber.value) {
      headline.innerHTML = 'Die Zahl ist größer';
    }


    else {
      headline.innerHTML = 'Die Zahl ist kleiner';
    }

    myNumber.value = '';

}

function resetGame() {
    numberToGuess = Math.floor(Math.random() * 100) + 1;
    tries = 0;

    displayTries.innerHTML = "Versuche: 0";
    headline.innerHTML = "Rate die richtige Zahl!";

    myNumber.value = "";
    saveArea.style.display = "none";

    gameOver = false;
}


function saveScore() {
      const name = document.getElementById("playerName").value;

      scores.push({
      name: name,
      tries: tries
    });

    scores.sort(function(a, b) {
      return a.tries - b.tries;
    })

    scores = scores.slice(0, 10);

    localStorage.setItem("scores", JSON.stringify(scores));

    showScore();

    document.getElementById("saveArea").style.display = "none";
}

function showScore() {
   
    scoreList.innerHTML = "";

      scores.forEach(function(score) {
           const li = document.createElement("li");
           li.textContent = score.name + "  -  "  +  score.tries  +  "Versuche";
           scoreList.appendChild(li);
    });
}

showScore();

