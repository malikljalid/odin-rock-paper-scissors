// Here where will i write the rock, paper and scissors logic

function getComputerChoice() {
    let computerChoice = Math.random();

    console.log(computerChoice);

    if (computerChoice > 0.66)
        return ("Rock");
    if (computerChoice > 0.33)
        return ("Paper");
    else
        return ("Scissor");
}
