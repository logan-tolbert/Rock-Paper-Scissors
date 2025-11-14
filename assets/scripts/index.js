const playGameBtn = document.querySelector('#play-btn');
const choicesContainer = document.querySelector('#choice-btns');
const choiceBtns = document.querySelectorAll('.choice-btn');
const infoContainer = document.querySelector('#game-info');

const playerChoiceEl = document.querySelector('#player-choice');
const computerChoiceEl = document.querySelector('#computer-choice');
const playerScoreEl = document.querySelector('#player-score');
const computerScoreEl = document.querySelector('#computer-score');

const winnerDisplay = document.querySelector('#winner-display');

let computerScore = 0;
let playerScore = 0;
const maxScore = 5;

playGameBtn.addEventListener('click', () => {
    winnerDisplay.style.display = 'none';
    playGameBtn.style.display = 'none';
    choicesContainer.style.display = 'flex';
    infoContainer.style.display = 'flex';
    startGame();
});

function startGame() {
    playerScore = 0;
    computerScore = 0;

    playerScoreEl.textContent = 0;
    computerScoreEl.textContent = 0;

    playerChoiceEl.textContent = '';
    computerChoiceEl.textContent = '';

    winnerDisplay.textContent = '';
}

const getComputerChoice = () => {
    const choices = ['rock', 'paper', 'scissors'];
    return choices[Math.floor(Math.random() * choices.length)];
};

choiceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {

        const playerChoice = btn.id;
        const computerChoice = getComputerChoice();

        playerChoiceEl.textContent = playerChoice;
        computerChoiceEl.textContent = computerChoice;

        if (playerChoice !== computerChoice) {
            const playerWins =
                (playerChoice === 'rock' && computerChoice === 'scissors') ||
                (playerChoice === 'paper' && computerChoice === 'rock') ||
                (playerChoice === 'scissors' && computerChoice === 'paper');

            if (playerWins) {
                playerScore++;
                playerScoreEl.textContent = playerScore;
            } else {
                computerScore++;
                computerScoreEl.textContent = computerScore;
            }
        }

        if (playerScore === maxScore || computerScore === maxScore) {
            endGame();
        }
    });
});

function endGame() {
    const result =
        playerScore > computerScore
            ? 'You won!'
            : playerScore === computerScore
                ? 'Tie game!'
                : 'You lost!';

    choicesContainer.style.display = 'none';
    infoContainer.style.display = 'none';

    winnerDisplay.textContent = result;
    winnerDisplay.style.display = 'block';

    playGameBtn.textContent = 'Play Again';
    playGameBtn.style.display = 'block';
}