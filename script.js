const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const xScore = document.getElementById("xScore");
const oScore = document.getElementById("oScore");
const playerVsPlayerBtn = document.getElementById("playerVsPlayer");
const playerVsComputerBtn = document.getElementById("playerVsComputer");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = false;
let xWins = 0;
let oWins = 0;
let isComputer = false;

const winConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

initializeGame();

function initializeGame() {
  cells.forEach((cell) => cell.addEventListener("click", cellClicked));
  restartBtn.addEventListener("click", restartGame);
  playerVsPlayerBtn.addEventListener("click", () => setMode(false));
  playerVsComputerBtn.addEventListener("click", () => setMode(true));
  running = true;
}

function setMode(vsComputer) {
  isComputer = vsComputer;
  playerVsPlayerBtn.classList.toggle("active", !vsComputer);
  playerVsComputerBtn.classList.toggle("active", vsComputer);
  restartGame();
}

function cellClicked() {
  const cellIndex = this.getAttribute("data-index");

  if (board[cellIndex] !== "" || !running) return;

  updateCell(this, cellIndex);
  checkWinner();

  if (isComputer && running) {
    setTimeout(computerMove, 500);
  }
}

function updateCell(cell, index) {
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
}

function changePlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWinner() {
  let roundWon = false;

  for (let condition of winConditions) {
    const [a, b, c] = condition;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      roundWon = true;
      cells[a].classList.add("win-glow");
      cells[b].classList.add("win-glow");
      cells[c].classList.add("win-glow");
      break;
    }
  }

  if (roundWon) {
    statusText.innerHTML = `🏆 Player <span style="color:#00f2fe;">${currentPlayer}</span> Wins!`;
    if (currentPlayer === "X") xWins++;
    else oWins++;
    xScore.textContent = xWins;
    oScore.textContent = oWins;
    running = false;
  } else if (!board.includes("")) {
    statusText.textContent = "😮 It's a Draw!";
    running = false;
  } else {
    changePlayer();
  }
}

function restartGame() {
  board.fill("");
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("x", "o", "win-glow");
  });
  currentPlayer = "X";
  running = true;
  statusText.textContent = "Player X's turn";
}

function computerMove() {
  let availableCells = board.map((val, i) => (val === "" ? i : null)).filter((v) => v !== null);
  if (availableCells.length === 0) return;

  // Smart random move
  const bestMove = availableCells[Math.floor(Math.random() * availableCells.length)];
  const cell = cells[bestMove];
  updateCell(cell, bestMove);
  checkWinner();
}
