// ==============================
// GAME.JS - Improved Snake Game
// ==============================

let snakeGameStarted = false;
let snakeInterval;
let snakeSpeed = 200; // milliseconds per move

function startSnakeGame() {
  const snakeDiv = document.getElementById("snakeGame");
  if (!snakeDiv) return;

  snakeDiv.style.display = "block";
  snakeDiv.innerHTML = ""; // clear previous game
  snakeGameStarted = true;

  const gridSize = 20; // bigger blocks
  const rows = 20;
  const cols = 20;

  let snake = [{ x: Math.floor(cols/2), y: Math.floor(rows/2) }];
  let food = spawnFood();
  let dir = { x: 0, y: 0 };
  let score = 0;

  // Spawn food randomly
  function spawnFood() {
    return {
      x: Math.floor(Math.random() * cols),
      y: Math.floor(Math.random() * rows)
    };
  }

  function draw() {
    snakeDiv.innerHTML = "";

    // Draw snake
    snake.forEach(part => {
      const div = document.createElement("div");
      div.classList.add("snakePiece");
      div.style.width = gridSize + "px";
      div.style.height = gridSize + "px";
      div.style.left = part.x * gridSize + "px";
      div.style.top = part.y * gridSize + "px";
      snakeDiv.appendChild(div);
    });

    // Draw food
    const foodDiv = document.createElement("div");
    foodDiv.classList.add("food");
    foodDiv.style.width = gridSize + "px";
    foodDiv.style.height = gridSize + "px";
    foodDiv.style.left = food.x * gridSize + "px";
    foodDiv.style.top = food.y * gridSize + "px";
    snakeDiv.appendChild(foodDiv);
  }

  function move() {
    if (!snakeGameStarted) return;

    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    snake.unshift(head);

    // Check food collision
    if (head.x === food.x && head.y === food.y) {
      score++;
      userCrystals++; // reward a crystal
      updateCrystalBar();
      food = spawnFood();
      // Speed up slightly
      snakeSpeed = Math.max(50, snakeSpeed - 5);
      clearInterval(snakeInterval);
      snakeInterval = setInterval(move, snakeSpeed);
    } else {
      snake.pop();
    }

    // Check collisions with walls
    if (head.x < 0 || head.y < 0 || head.x >= cols || head.y >= rows) {
      gameOver();
      return;
    }

    // Check collisions with self
    for (let i = 1; i < snake.length; i++) {
      if (head.x === snake[i].x && head.y === snake[i].y) {
        gameOver();
        return;
      }
    }

    draw();
  }

  function gameOver() {
    snakeGameStarted = false;
    clearInterval(snakeInterval);
    alert(`Snake Game Over! Score: ${score}`);
    snakeDiv.innerHTML = "";
  }

  // Start interval
  snakeInterval = setInterval(move, snakeSpeed);

  // Keyboard controls
  window.addEventListener("keydown", e => {
    if (!snakeGameStarted) return;
    if (e.key === "w" && dir.y !== 1) dir = { x: 0, y: -1 };
    if (e.key === "A" && dir.y !== -1) dir = { x: 0, y: 1 };
    if (e.key === "s" && dir.x !== 1) dir = { x: -1, y: 0 };
    if (e.key === "d" && dir.x !== -1) dir = { x: 1, y: 0 };
  });
}
// ================= IQ / Math Game With Levels =================
document.addEventListener("DOMContentLoaded", () => {
  let mathScore = 0;
  let currentAnswer = 0;

  function generateMathQuestion() {
    const levelSelect = document.getElementById("levelSelect");
    if (!levelSelect) return 0; // safety check

    const level = parseInt(levelSelect.value);
    let a, b, op, answer;

    switch(level) {
      case 1: // Easy: addition/subtraction small numbers
        a = Math.floor(Math.random() * 10) + 1;
        b = Math.floor(Math.random() * 10) + 1;
        op = Math.random() < 0.5 ? "+" : "-";
        answer = op === "+" ? a + b : a - b;
        break;

      case 2: // Medium: addition/subtraction up to 20, small multiplication
        a = Math.floor(Math.random() * 20) + 1;
        b = Math.floor(Math.random() * 10) + 1;
        op = Math.random() < 0.6 ? "+" : (Math.random() < 0.5 ? "-" : "*");
        answer = op === "+" ? a + b : op === "-" ? a - b : a * b;
        break;

      case 3: // Hard: multiplication/division
        a = Math.floor(Math.random() * 50) + 1;
        b = Math.floor(Math.random() * 10) + 1;
        op = Math.random() < 0.5 ? "*" : "/";
        answer = op === "*" ? a * b : Math.floor(a / b);
        break;

      case 4: // Expert: mixed operations with bigger numbers
        a = Math.floor(Math.random() * 100) + 1;
        b = Math.floor(Math.random() * 50) + 1;
        const ops = ["+", "-", "*", "/"];
        op = ops[Math.floor(Math.random() * ops.length)];
        answer = op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : Math.floor(a / b);
        break;
    }

    const questionEl = document.getElementById("mathQuestion");
    if (questionEl) questionEl.textContent = `What is ${a} ${op} ${b}?`;

    return answer;
  }

  currentAnswer = generateMathQuestion();

  const submitBtn = document.getElementById("submitAnswer");
  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      const userInput = document.getElementById("mathAnswer");
      const feedback = document.getElementById("mathFeedback");
      if (!userInput || !feedback) return;

      const userAns = parseInt(userInput.value);
      if (userAns === currentAnswer) {
        feedback.textContent = "✅ Correct!";
        mathScore++;
        userCoins++; // reward 1 gold coin
        updateCoinsBar();
      } else {
        feedback.textContent = `❌ Wrong! The correct answer was ${currentAnswer}`;
      }

      const scoreEl = document.getElementById("mathScore");
      if (scoreEl) scoreEl.textContent = mathScore;

      userInput.value = "";
      currentAnswer = generateMathQuestion();
    });
  }
});