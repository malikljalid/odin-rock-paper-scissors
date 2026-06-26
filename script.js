// Here where will i write the rock, paper and scissors logic

let computerScore = 0;
let humanScore    = 0;

function getComputerChoice() {
    let computerChoice = Math.random();

    if (computerChoice > 0.66)
        return ("Rock");
    if (computerChoice > 0.33)
        return ("Paper");
    else
        return ("Scissor");
}

function getHumanChoice() {
    let humanChoice = prompt("Please enter your choice (Rock - Paper - Scissor ) : ");

    return (humanChoice);
}

