function playGame() {
    let computerScore = 0;
    let playerScore = 0;
    const rounds = 5;

    const getComputerChoice = () => {
        const choices = ['rock', 'paper', 'scissors'];
        return choices[Math.floor(Math.random() * 3)];
    }

    const getPlayerChoice = () => {
        const choice = window.prompt('Enter your choice:');
        return choice.toLocaleLowerCase();
    }

    const playRound = () => {
        const computerChoice = getComputerChoice();
        const playerChoice = getPlayerChoice();

        if (playerChoice === computerChoice) {
            console.log("Tie");
        } else if (
            (playerChoice === 'rock' && computerChoice === 'paper') ||
            (playerChoice === 'paper' && computerChoice === 'scissors') ||
            (playerChoice === 'scissors' && computerChoice === 'rock')
        ) {
            window.alert(`Computer won the round!\n\nComputer: ${computerChoice}\nPlayer: ${playerChoice}`);
            computerScore++;
        } else {
            window.alert(`You won the round!\n\nComputer: ${computerChoice}\nPlayer: ${playerChoice}`);
            playerScore++;
        }
    }

    window.alert(`Welcome to Rock-Paper-Scissors\nRounds: ${rounds}`);

    for (let i = 0; i < rounds; i++) {
        playRound();
    }

    if (playerScore > computerScore) {
        window.alert(`You won the game!\n\n\tPlayer Score: ${playerScore}\nComputer Score: ${computerScore}`);
    } else if (playerScore === computerScore) {
        window.alert(`Tie game!\n\nPlayer Score: ${playerScore}\nComputer Score: ${computerScore}`);
    } else {
        window.alert(`You lost!\n\nPlayer Score: ${playerScore}\nComputer Score: ${computerScore}`);
    }
}

playGame();