// Here where will i write the rock, paper and scissors logic

let computerScore = 0;
let humanScore    = 0;

function getComputerChoice() {
    let computerChoice = Math.random();

    if (computerChoice > 0.66)
        return ("rock");
    if (computerChoice > 0.33)
        return ("paper");
    else
        return ("scissor");
}

function getHumanChoice() {
    let humanChoice = prompt("Please enter your choice (Rock - Paper - Scissor ) : ");

    return (humanChoice || "paper");
}

function gameIsOver() {
    return (computerScore === 5 || humanScore === 5);
}

function playerWonGame(playerScore) {
    return (playerScore === 5);
}

function showGameResult(counterShow, humanScore, computerScore) {
    counterShow.textContent = "You : " + humanScore + " VS Computer : " + computerScore;
}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    const msgWin  = document.createElement("div");
    const msgLost = document.createElement("div");
    const msgDraw = document.createElement("div");
    const resultShow  = document.querySelector(".result");
    const counterShow = document.querySelector(".counter");

    counterShow.textContent = "You : " + humanScore + " VS Computer : " + computerScore;

    if (gameIsOver())
        return ;

    if (humanChoice === computerChoice)
    {
        msgDraw.textContent = "Draw";
        resultShow.appendChild(msgDraw);
        return;
    }

    if (humanChoice === "rock" && computerChoice === "scissor" 
        || humanChoice === "raper" && computerChoice === "rock"
        || humanChoice === "scissor" && computerChoice === "paper"
        )
    {
        msgWin.textContent = "You Win! " + humanChoice + " beats " + computerChoice + "!";
        resultShow.appendChild(msgWin);
        humanScore++;
        showGameResult(counterShow, humanScore, computerScore);
    }
    else
    {
        msgLost.textContent = "You Lose! " + computerChoice + " beats " + humanChoice + "!";
        resultShow.appendChild(msgLost);
        computerScore++;
        showGameResult(counterShow, humanScore, computerScore);
    }

    if (playerWonGame(computerScore))
    {
        msgLost.textContent = "Computer is the Winner of the game!! Good luck next time!";
        resultShow.appendChild(msgLost);
    }

    if (playerWonGame(humanScore))
    {
        msgWin.textContent = "Congrats You Won the game!!!";
        resultShow.appendChild(msgWin);
    }
}

const playerRock = document.querySelector(".rock");
const playerPaper = document.querySelector(".paper");
const playerScissor = document.querySelector(".scissors");

playerRock.addEventListener("click", () => playRound("rock", getComputerChoice()));
playerPaper.addEventListener("click", () => playRound("paper", getComputerChoice()));
playerScissor.addEventListener("click", () => playRound("scissor", getComputerChoice()));