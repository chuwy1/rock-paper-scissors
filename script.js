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

console.log(getComputerChoice())
console.log(getComputerChoice())
console.log(getComputerChoice())