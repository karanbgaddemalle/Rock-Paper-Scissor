// ===== Layer 1: DOM References =====

// Displays
const roundEl = document.getElementById("round");
const timerEl = document.getElementById("timer");
const playerScoreEl = document.getElementById("playerScore");
const computerScoreEl = document.getElementById("computerScore");
const resultEl = document.getElementById("result");
const resetBtn = document.getElementById("reset"); // FIXED: getElementById (singular)

// Buttons
const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");

// Optional: group buttons (useful later)
const buttons = [rockBtn, paperBtn, scissorsBtn];

// ===== Phase 2: Game State =====

// Match-level state
let playerScore = 0;
let computerScore = 0;
let roundNumber = 1;
let gameOver = false;

// Round-level state
let timeLeft = 10;
let roundActive = false;

let playerMove = null;
let computerMove = null;

let moveLocked = false;
let timeInterval = null;
resetBtn.classList.add("hidden");

function startRound() {
    roundActive = true;
    timeLeft = 10;
    moveLocked = false;
    playerMove = null;
    computerMove = null;

    roundEl.textContent = roundNumber;
    timerEl.textContent = timeLeft;
    resultEl.textContent = "Make your move!";
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;

    buttons.forEach(button => {
        button.disabled = false;
    });

    if(timeInterval){
        clearInterval(timeInterval);
        timeInterval = null;
    }
}

function startTimer(){
    if(timeInterval){
        return;
    }

    timeInterval = setInterval(() => {
        if(!roundActive){
            stopTimer();
            return;
        }

        timeLeft--;
        timerEl.textContent = timeLeft;
         
        if(timeLeft == 0){
            stopTimer();
            handleTimeout();
        }
    }, 1000);
}

function stopTimer(){
    if(timeInterval){
        clearInterval(timeInterval);
        timeInterval = null;
    }
}

function handleTimeout(){
    if(moveLocked){
        return;
    }
    buttons.forEach(button => {
        button.disabled = true;
    });
    moveLocked = true;
    roundActive = false;
    resultEl.textContent = "Time's up!";
    resolveRound();
}

function handlePlayerMove(move){
    if(!roundActive || moveLocked){
        return;
    }

    playerMove = move;
    roundActive = false;
    stopTimer();
    moveLocked = true;

    const moves = ["Rock","Paper","Scissors"];
    computerMove = moves[Math.floor(Math.random()*3)];

    buttons.forEach(button => {
        button.disabled = true;
    });

    resultEl.textContent = `You: ${playerMove} vs Computer: ${computerMove}`;
    resolveRound();
}

rockBtn.addEventListener("click", () => handlePlayerMove("Rock"));
paperBtn.addEventListener("click", () => handlePlayerMove("Paper"));
scissorsBtn.addEventListener("click", () => handlePlayerMove("Scissors"));

function resolveRound(){
    if (gameOver) return;

    if(playerMove == null){
        computerScore++;
        computerScoreEl.textContent = computerScore; // FIXED: Update display
        resultEl.textContent = "Computer wins this round by default!";
    }
    else if(playerMove == computerMove){
        resultEl.textContent = `Tie! Both chose ${playerMove}`;
    }
    else if((playerMove == "Rock" && computerMove == "Scissors") ||
            (playerMove == "Paper" && computerMove == "Rock") ||
            (playerMove == "Scissors" && computerMove == "Paper")){
        playerScore++;
        playerScoreEl.textContent = playerScore; // FIXED: Update display
        resultEl.textContent = `Player wins! ${playerMove} beats ${computerMove}`;
    }
    else{
        computerScore++;
        computerScoreEl.textContent = computerScore; // FIXED: Update display
        resultEl.textContent = `Computer wins! ${computerMove} beats ${playerMove}`;
    }
    
    if(playerScore == 5 || computerScore == 5){
        gameOver = true;
        buttons.forEach(btn => (btn.disabled = true));
        resultEl.textContent = playerScore === 5 ? "🎉 YOU WIN THE GAME!" : "💀 YOU LOSE THE GAME!";
        resetBtn.classList.remove("hidden");
        return;
    }

    roundNumber++;
    setTimeout(() => {
        startRound();
        startTimer();
    }, 2000);
}

// FIXED: Add reset button functionality
resetBtn.addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;
    roundNumber = 1;
    gameOver = false;
    resetBtn.classList.add("hidden"); // Hide button when resetting
    startRound();
    startTimer();
});

startRound();
startTimer();