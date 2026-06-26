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

    return (humanChoice);
}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    console.log("You : " + humanChoice + " VS " + "Computer : " + computerChoice)
    if (humanChoice === computerChoice)
        return;

    if (humanChoice === "Rock" && computerChoice === "Scissor" 
        || humanChoice === "Paper" && computerChoice === "Rock"
        || humanChoice === "Scissor" && computerChoice === "Paper"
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

playRound(getHumanChoice(), getComputerChoice());
