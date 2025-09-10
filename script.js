const board = document.getElementById("board");
const statusText = document.getElementById("status");
const resultScreen = document.getElementById("resultScreen");
const resultMessage = document.getElementById("resultMessage");

let cells = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

// Winning combinations
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Create board
function createBoard() {
  board.innerHTML = "";
  cells.forEach((cell, index) => {
    const div = document.createElement("div");
    div.classList.add("cell");
    div.setAttribute("data-index", index);
    div.innerText = cell;
    div.addEventListener("click", handleClick);
    board.appendChild(div);
  });
}

function handleClick(e) {
  const index = e.target.getAttribute("data-index");

  if (cells[index] !== "" || !gameActive) return;

  cells[index] = currentPlayer;
  e.target.innerText = currentPlayer;

  if (checkWin()) {
    showResult(`🎉 Player ${currentPlayer} Wins!`);
    gameActive = false;
  } else if (cells.every(cell => cell !== "")) {
    showResult("😮 It's a Draw!");
    gameActive = false;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.innerText = `Player ${currentPlayer}'s turn`;
  }
}

function checkWin() {
  return winPatterns.some(pattern => {
    return pattern.every(index => cells[index] === currentPlayer);
  });
}

function showResult(message) {
  resultMessage.innerText = message;
  resultScreen.style.display = "flex";
}

function resetGame() {
  cells = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.innerText = "Player X's turn";
  createBoard();
}

function newGame() {
  resetGame();
  resultScreen.style.display = "none";
}

createBoard();
