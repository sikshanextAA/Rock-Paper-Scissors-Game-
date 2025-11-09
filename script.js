// --- DOM Elements ---
const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const resultMessageEl = document.getElementById('result-message');
const choiceButtons = document.querySelectorAll('.choice-btn');
const resetButton = document.getElementById('reset-btn');

// --- Game State ---
let playerScore = 0;
let computerScore = 0;
const choices = ['rock', 'paper', 'scissors'];

// --- Functions ---

/**
 * Generates a random choice for the computer.
 * @returns {string} - 'rock', 'paper', or 'scissors'.
 */
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

/**
 * Determines the winner of a round.
 * @param {string} playerChoice - The player's move.
 * @param {string} computerChoice - The computer's move.
 * @returns {object} - An object containing the result ('win', 'lose', 'tie') and a message.
 */
function playRound(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return { result: 'tie', message: `It's a Tie! Both chose ${playerChoice}.` };
    }

    const winConditions = {
        rock: 'scissors',
        paper: 'rock',
        scissors: 'paper',
    };

    if (winConditions[playerChoice] === computerChoice) {
        playerScore++;
        return { result: 'win', message: `You Win! ${playerChoice} beats ${computerChoice}.` };
    } else {
        computerScore++;
        return { result: 'lose', message: `You Lose! ${computerChoice} beats ${playerChoice}.` };
    }
}

/**
 * Updates the scoreboard and result message on the UI.
 * @param {object} roundResult - The result object from playRound().
 */
function updateUI(roundResult) {
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
    
    // Update message and apply color class
    resultMessageEl.textContent = roundResult.message;
    resultMessageEl.className = roundResult.result; // Removes old classes and adds new one
}

/**
 * Resets the game to its initial state.
 */
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
    resultMessageEl.textContent = 'Choose your move to start the game!';
    resultMessageEl.className = ''; // Remove win/lose/tie class
}

/**
 * Handles the player's choice click event.
 * @param {Event} e - The click event object.
 */
function handlePlayerChoice(e) {
    const playerChoice = e.currentTarget.dataset.choice;
    const computerChoice = getComputerChoice();
    const result = playRound(playerChoice, computerChoice);
    updateUI(result);
}

// --- Event Listeners ---

// Add a click listener to each choice button
choiceButtons.forEach(button => {
    button.addEventListener('click', handlePlayerChoice);
});

// Add a click listener to the reset button
resetButton.addEventListener('click', resetGame);