const getComputerChoice = () => {
    const dice = Math.random()
    if (dice <= 0.333) {
        return "rock"
    } else if (dice <= 0.667) {
        return "paper"
    } else {
        return "scissors"
    }
}

const getHumanChoice = () => {
    const choice = prompt("rock, paper or scissors?: ").toLowerCase();
    if (choice === "rock") {
        return choice
    } else if (choice === "paper") {
        return choice
    } else if (choice === "scissors") {
        return choice
    } else {
        return "Invalid Choice"
    }
}

console.log(getHumanChoice())