let player1Score = 0;
let player2Score = 0;
let player1High = localStorage.getItem("p1High") || 0;
let player2High = localStorage.getItem("p2High") || 0;
document.getElementById("p1-high").textContent = player1High;
document.getElementById("p2-high").textContent = player2High;

let player1Choice = null;
let player2Choice = null;
let currentPlayer = 1;
let mode = "player"; // default mode

function changeMode() {
  mode = document.getElementById("mode").value;
  resetGame();
}

function makeMove(choice, el) {
  if (document.getElementById("action-buttons").style.display === "block") {
    el.classList.add("shake");
    setTimeout(() => el.classList.remove("shake"), 500);
    return;
  }

  if (mode === "player") {
    if (currentPlayer === 1) {
      player1Choice = choice;
      document.getElementById("p1-choice").textContent = `Player 1 chose: ${emoji(choice)}`;
      currentPlayer = 2;
      document.getElementById("turn").textContent = "Player 2's Turn";
    } else if (currentPlayer === 2) {
      player2Choice = choice;
      document.getElementById("p2-choice").textContent = `Player 2 chose: ${emoji(choice)}`;
      currentPlayer = null;
      determineWinner();
    }
  } else {
    if (currentPlayer === 1) {
      player1Choice = choice;
      document.getElementById("p1-choice").textContent = `Player chose: ${emoji(choice)}`;
      player2Choice = computerChoice();
      document.getElementById("p2-choice").textContent = `Computer chose: ${emoji(player2Choice)}`;
      currentPlayer = null;
      determineWinner();
    }
  }

  el.querySelector(".card-inner").classList.add("card-pop");
  setTimeout(() => {
    el.querySelector(".card-inner").classList.remove("card-pop");
  }, 300);
}

function emoji(choice) {
  switch (choice) {
    case "rock": return "✊";
    case "paper": return "✋";
    case "scissors": return "✌️";
    default: return "❓";
  }
}

function computerChoice() {
  const options = ["rock", "paper", "scissors"];
  return options[Math.floor(Math.random() * options.length)];
}

function determineWinner() {
  const p1 = player1Choice;
  const p2 = player2Choice;
  let resultText = "";
  if (p1 === p2) {
    resultText = "It's a Tie!";
  } else if (
    (p1 === "rock" && p2 === "scissors") ||
    (p1 === "paper" && p2 === "rock") ||
    (p1 === "scissors" && p2 === "paper")
  ) {
    resultText = "Player 1 Wins!";
    player1Score++;
  } else {
    resultText = mode === "computer" ? "Computer Wins!" : "Player 2 Wins!";
    player2Score++;
  }

  document.getElementById("result").textContent = `Result: ${resultText}`;
  document.getElementById("result").classList.add("result-animate");
  setTimeout(() => {
    document.getElementById("result").classList.remove("result-animate");
  }, 800);

  document.getElementById("p1-score").textContent = player1Score;
  document.getElementById("p2-score").textContent = player2Score;

  if (player1Score > player1High) {
    player1High = player1Score;
    localStorage.setItem("p1High", player1High);
    document.getElementById("p1-high").textContent = player1High;
  }
  if (player2Score > player2High) {
    player2High = player2Score;
    localStorage.setItem("p2High", player2High);
    document.getElementById("p2-high").textContent = player2High;
  }

  document.getElementById("action-buttons").style.display = "block";
  document.getElementById("turn").textContent = "Game Over";
}

function nextRound() {
  player1Choice = null;
  player2Choice = null;
  currentPlayer = 1;
  document.getElementById("p1-choice").textContent = "Player 1 chose: ❓";
  document.getElementById("p2-choice").textContent = "Player 2 chose: ❓";
  document.getElementById("result").textContent = "Result: ❓";
  document.getElementById("action-buttons").style.display = "none";
  document.getElementById("turn").textContent = "Player 1's Turn";
}

function exitToMenu() {
  alert("Thanks for playing! Returning to menu.");
  resetGame();
}

function resetGame() {
  player1Score = 0;
  player2Score = 0;
  player1Choice = null;
  player2Choice = null;
  currentPlayer = 1;
  document.getElementById("p1-score").textContent = player1Score;
  document.getElementById("p2-score").textContent = player2Score;
  document.getElementById("p1-choice").textContent = "Player 1 chose: ❓";
  document.getElementById("p2-choice").textContent = "Player 2 chose: ❓";
  document.getElementById("result").textContent = "Result: ❓";
  document.getElementById("action-buttons").style.display = "none";
  document.getElementById("turn").textContent = "Player 1's Turn";
}

/* 🌙 Theme Toggle */
function toggleTheme() {
  document.body.classList.toggle("dark");
  const btn = document.getElementById("theme-btn");
  if (document.body.classList.contains("dark")) {
    btn.textContent = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    btn.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
}

window.onload = () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    document.getElementById("theme-btn").textContent = "☀️ Light Mode";
  }
};
