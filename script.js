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

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice)
    {
        console.log("Draw!")
        return;
    }

    if (humanChoice === "rock" && computerChoice === "scissor" 
        || humanChoice === "raper" && computerChoice === "rock"
        || humanChoice === "scissor" && computerChoice === "paper"
        )
    {
        console.log("You Win! " + humanChoice + " beats " + computerChoice + "!");
        humanScore++;
    }
    else
    {
        console.log("You Lose! " + computerChoice + " beats " + humanChoice + "!");
        computerScore++;
    }
}

const playerRock = document.querySelector(".rock");
const playerPaper = document.querySelector(".paper");
const playerScissor = document.querySelector(".scissors");

playerRock.addEventListener("click", () => playRound("rock", getComputerChoice()));
playerPaper.addEventListener("click", () => playRound("paper", getComputerChoice()));
playerScissor.addEventListener("click", () => playRound("scissor", getComputerChoice()));