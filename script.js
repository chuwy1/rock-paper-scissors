let humanScore = 0;
let computerScore = 0;

const playRound = (humanChoice, computerChoice) => {
    // HUMAN ROCK
    if (humanChoice === "rock" && computerChoice === "paper") {
        computerScore++;
        console.log(`You Picked: ${humanChoice}
        AI Picked: ${computerChoice}
        You Lose!
        Score → You: ${humanScore} | AI: ${computerScore}`);
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        humanScore++;
        console.log(`You Picked: ${humanChoice}
        AI Picked: ${computerChoice}
        You Win!
        Score → You: ${humanScore} | AI: ${computerScore}`);
    } else if (humanChoice === "rock" && computerChoice === "rock") {
        console.log(`You Picked: ${humanChoice}
        AI Picked: ${computerChoice}
        It's a tie!
        Score → You: ${humanScore} | AI: ${computerScore}`);
    // HUMAN PAPER
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerScore++;
        console.log(`You Picked: ${humanChoice}
        AI Picked: ${computerChoice}
        You Lose!
        Score → You: ${humanScore} | AI: ${computerScore}`);
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore++;
        console.log(`You Picked: ${humanChoice}
        AI Picked: ${computerChoice}
        You Win!
        Score → You: ${humanScore} | AI: ${computerScore}`);
    } else if (humanChoice === "paper" && computerChoice === "paper") {
        console.log(`You Picked: ${humanChoice}
        AI Picked: ${computerChoice}
        It's a tie!
        Score → You: ${humanScore} | AI: ${computerScore}`);
    // HUMAN SCISSORS
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        computerScore++;
        console.log(`You Picked: ${humanChoice}
        AI Picked: ${computerChoice}
        You Lose!
        Score → You: ${humanScore} | AI: ${computerScore}`);
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore++;
        console.log(`You Picked: ${humanChoice}
        AI Picked: ${computerChoice}
        You Win!
        Score → You: ${humanScore} | AI: ${computerScore}`);
    } else if (humanChoice === "scissors" && computerChoice === "scissors") {
        console.log(`You Picked: ${humanChoice}
        AI Picked: ${computerChoice}
        It's a tie!
        Score → You: ${humanScore} | AI: ${computerScore}`);
    }
};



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

const playGame = () => {
    let rounds = 0;
    while (rounds != 5) {
        playRound(getHumanChoice(), getComputerChoice())
        rounds++
    }

    if (humanScore > computerScore) {
        console.log('YOU WON THE GAME! CONGRATS!')
    } else if (humanScore < computerScore) {
        console.log('YOU LOST! TRY AGAIN!')
    } else {
        console.log("ITS A TIE!")
    }

}

playGame();