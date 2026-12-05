let playerScore = 0;
let computerScore = 0;

const buttons = document.querySelectorAll(".buttons button");

const result = document.querySelector("#result");
const score = document.querySelector("#score");
const winner = document.querySelector("#winner");
const restart = document.querySelector("#restart");

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];

    const randomIndex = Math.floor(Math.random() * choices.length);

    return choices[randomIndex];
}
function playRound(playerChoice, computerChoice) {

    if (playerChoice === computerChoice) {
        return "It's a tie!";
    }

    if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        playerScore++;
        return "You win this round!";
    }

    computerScore++;
    return "Computer wins this round!";
}
function updateScore() {
    score.textContent =
        `Player: ${playerScore} | Computer: ${computerScore}`;
}
function playGame(playerChoice) {

    if (playerScore === 5 || computerScore === 5) {
        return;
    }

    const computerChoice = getComputerChoice();

    const roundResult = playRound(playerChoice, computerChoice);

    result.textContent =
        `You chose ${playerChoice}. Computer chose ${computerChoice}. ${roundResult}`;

    updateScore();

    if (playerScore === 5) {
        winner.textContent = "Congratulations! You won the game!";
    } else if (computerScore === 5) {
        winner.textContent = "Computer won the game!";
    }
}
buttons.forEach(button => {
    button.addEventListener("click", () => {
        playGame(button.id);
    });
});
restart.addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;

    result.textContent = "";
    winner.textContent = "";

    updateScore();
});