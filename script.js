// ==============================
// FUNZONE SCRIPT.JS - FULL OPTIMIZED VERSION
// Author: 15-year-old FunZone Creator
// ==============================

// ===== CLICK SOUND =====
const clickSound = new Audio("click.mp3"); // Place click.mp3 in your project folder

// ================= LOGIN OVERLAY =================
document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("loginOverlay");
  if (!overlay) return;

  const loginBtn = document.getElementById("loginBtn");
  const emailInput = document.getElementById("loginEmail");
  const ageInput = document.getElementById("loginAge");
  const privacyCheckbox = document.getElementById("loginPrivacy");
  const errorLogin = document.getElementById("errorLogin");

  loginBtn.addEventListener("click", () => {
    const age = parseInt(ageInput.value);
    const email = emailInput.value.trim();

    // Validation
    if (!email) {
      errorLogin.textContent = "Please enter a valid email!";
      return;
    }
    if (!privacyCheckbox.checked) {
      errorLogin.textContent = "You must agree to the Privacy Policy!";
      return;
    }
    if (isNaN(age) || age < 5) {
      errorLogin.textContent = "Parental permission required for young users!";
      return;
    }

    // Play click sound
    if (clickSound) {
      clickSound.currentTime = 0;
      clickSound.play();
    }

    // Hide overlay
    overlay.style.display = "none";

    // Start Whack-a-Star game
    if (typeof startWhackGame === "function") startWhackGame();
  });

  // Initialize top bar for crystals
  initCrystalBar();
});

// ================= TABS HANDLER =================
function openTab(evt, tabName) {
  const tabcontents = document.getElementsByClassName("tabcontent");
  for (let i = 0; i < tabcontents.length; i++) {
    tabcontents[i].style.display = "none";
  }

  const tablinks = document.getElementsByClassName("tablink");
  for (let i = 0; i < tablinks.length; i++) {
    tablinks[i].classList.remove("active");
  }

  document.getElementById(tabName).style.display = "block";
  evt.currentTarget.classList.add("active");
}

// ================= RANDOM FACTS =================
const facts = [
  "Honey never spoils 🍯",
  "Octopuses have three hearts ❤️",
  "Bananas are berries, but strawberries aren’t 🍌",
  "Sharks existed before trees 🌳",
  "Sloths can hold their breath longer than dolphins 🐢",
  "Penguins propose with pebbles 🐧",
  "A day on Venus is longer than a year on Venus 🌌",
  "Butterflies can taste with their feet 🦋"
];

function showRandomFact() {
  const index = Math.floor(Math.random() * facts.length);
  document.getElementById("factText").textContent = facts[index];
}

// ================= WHACK-A-STAR GAME =================
let starInterval;
function startWhackGame() {
  const gameArea = document.getElementById("gameArea");
  const scoreText = document.getElementById("score");
  if (!gameArea || !scoreText) return;

  let score = 0;

  // Prevent multiple intervals
  if (starInterval) clearInterval(starInterval);

  function spawnStar() {
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.top = Math.random() * (gameArea.clientHeight - 50) + "px";
    star.style.left = Math.random() * (gameArea.clientWidth - 50) + "px";
    star.textContent = "⭐";

    star.style.transform = "scale(0)";
    star.style.transition = "transform 0.3s ease";
    setTimeout(() => star.style.transform = "scale(1)", 10);

    star.addEventListener("click", () => {
      score++;
      scoreText.textContent = score;
      if (clickSound) clickSound.play();

      // Pop animation
      star.style.transform = "scale(0)";
      setTimeout(() => star.remove(), 200);

      score++;
updateScoreDisplay(); // just for in-game score, not crystals
      userCrystals++;
      updateCrystalBar();
    });

    gameArea.appendChild(star);
    setTimeout(() => { if (star.parentElement) star.remove(); }, 2000);
  }

  starInterval = setInterval(spawnStar, 1000);
}

// ================= SNAKE GAME =================
let snakeGameStarted = false;
function startSnakeGame() {
  const snakeDiv = document.getElementById("snakeGame");
  if (!snakeDiv) return;

  snakeDiv.style.display = "block";
  snakeDiv.innerHTML = ""; 
  snakeGameStarted = true;

  const gridSize = 15;
  let snake = [{ x: 10, y: 10 }];
  let food = { x: 5, y: 5 };
  let dir = { x: 0, y: 0 };
  let score = 0;

  function draw() {
    snakeDiv.innerHTML = "";
    snake.forEach(part => {
      const div = document.createElement("div");
      div.classList.add("snakePiece");
      div.style.left = part.x * gridSize + "px";
      div.style.top = part.y * gridSize + "px";
      snakeDiv.appendChild(div);
    });

    const foodDiv = document.createElement("div");
    foodDiv.classList.add("food");
    foodDiv.style.left = food.x * gridSize + "px";
    foodDiv.style.top = food.y * gridSize + "px";
    snakeDiv.appendChild(foodDiv);
  }

  function move() {
    if (!snakeGameStarted) return;

    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
      score++;
      food.x = Math.floor(Math.random() * 15);
      food.y = Math.floor(Math.random() * 15);
     // reward 1 gold coin for eating food
userCoins++;
updateCoinsBar();

    } else {
      snake.pop();

    }

    if (head.x < 0 || head.y < 0 || head.x >= 15 || head.y >= 15) {
      snakeGameStarted = false;
      alert("Snake Game Over! Score: " + score);
      return;
    }

    for (let i = 1; i < snake.length; i++) {
      if (head.x === snake[i].x && head.y === snake[i].y) {
        snakeGameStarted = false;
        alert("Snake Game Over! Score: " + score);
        return;
      }
    }

    draw();
  }

  setInterval(move, 200);

  window.addEventListener("keydown", e => {
    if (e.key === "ArrowUp" && dir.y === 0) dir = { x: 0, y: -1 };
    if (e.key === "ArrowDown" && dir.y === 0) dir = { x: 0, y: 1 };
    if (e.key === "ArrowLeft" && dir.x === 0) dir = { x: -1, y: 0 };
    if (e.key === "ArrowRight" && dir.x === 0) dir = { x: 1, y: 0 };
  });
}

// ==================== CRYSTALS & STORE ====================
let userCrystals = 0;

function initCrystalBar() {
  if (!document.getElementById("crystalBar")) {
    const bar = document.createElement("div");
    bar.id = "crystalBar";
    bar.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 40px;
      background: linear-gradient(90deg, #764ba2, #667eea);
      color: white;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 15px;
      font-family: 'Comic Sans MS', cursive, sans-serif;
      z-index: 10000;
      box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    `;
    bar.innerHTML = `<span>FunZone</span><span>Crystals: <span id="crystalCount">0</span> 💎</span>`;
    document.body.appendChild(bar);
  }
  updateCrystalBar();
}

function updateCrystalBar() {
  const count = document.getElementById("crystalCount");
  if (count) count.textContent = userCrystals;
}

function openStore() {
  let store = document.getElementById("storeOverlay");
  if (!store) {
    store = document.createElement("div");
    store.id = "storeOverlay";
    store.style.cssText = `
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      background: rgba(0,0,0,0.85);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 10001;
    `;
    store.innerHTML = `
      <div id="storeBox" style="
        background: white;
        padding: 25px;
        border-radius: 15px;
        width: 400px;
        max-width: 90%;
        text-align: center;
        font-family: 'Comic Sans MS', cursive, sans-serif;
      ">
        <h2>FunZone Store 🛒</h2>
        <p>Buy boosters, cute animals & crystals!</p>
        <button onclick="buyItem('Booster',10)">Booster - 10 Coins</button>
        <button onclick="buyItem('Cute Animal',15)">Cute Animal - 15 Coins</button>
        <button onclick="buyCrystals(50,0.99)">50 Crystals - $0.99</button>
        <button onclick="buyCrystals(200,4.99)">200 Crystals - $4.99</button>
        <button onclick="buyCrystals(500,9.99)">500 Crystals - $9.99</button>
        <br><br>
        <button onclick="closeStore()">Close Store</button>
      </div>
    `;
    document.body.appendChild(store);
  }
  store.style.display = "flex";
}

function closeStore() {
  const store = document.getElementById("storeOverlay");
  if (store) store.style.display = "none";
}

function buyItem(item, cost){
  alert(`You bought: ${item}! Coins deduction coming soon.`);
  if(clickSound) clickSound.play();
}

function buyCrystals(amount, dollars){
  userCrystals += amount;
  updateCrystalBar();
  alert(`You bought ${amount} crystals for $${dollars}!`);
  if(clickSound) clickSound.play();
}
let userCoins = 0;

function initCoinsBar() {
  if (!document.getElementById("coinsBar")) {
    const bar = document.createElement("div");
    bar.id = "coinsBar";
    bar.style.cssText = `
      position: fixed;
      top: 40px; /* below crystals bar */
      left: 0;
      width: 100%;
      height: 30px;
      background: #f5d742;
      color: black;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      padding: 0 15px;
      font-family: 'Comic Sans MS', cursive, sans-serif;
      z-index: 10000;
      box-shadow: 0 1px 5px rgba(0,0,0,0.2);
    `;
    bar.innerHTML = `Gold Coins: <span id="coinsCount">0</span> 🪙`;
    document.body.appendChild(bar);
  }
  updateCoinsBar();
}

function updateCoinsBar() {
  const count = document.getElementById("coinsCount");
  if (count) count.textContent = userCoins;
}
// ================= IQ / Math Game =================
let mathScore = 0;

function generateMathQuestion() {
  const a = Math.floor(Math.random() * 20) + 1;
  const b = Math.floor(Math.random() * 20) + 1;
  const operations = ["+", "-", "*"];
  const op = operations[Math.floor(Math.random() * operations.length)];

  let question, answer;
  switch(op) {
    case "+": answer = a + b; break;
    case "-": answer = a - b; break;
    case "*": answer = a * b; break;
  }

  document.getElementById("mathQuestion").textContent = `What is ${a} ${op} ${b}?`;
  return answer;
}

let currentAnswer = generateMathQuestion();

document.getElementById("submitAnswer").addEventListener("click", () => {
  const userAns = parseInt(document.getElementById("mathAnswer").value);
  const feedback = document.getElementById("mathFeedback");

  if (userAns === currentAnswer) {
    feedback.textContent = "✅ Correct!";
    mathScore++;
    userCoins += 1; // reward 1 gold coin
    updateCoinsBar();
  } else {
    feedback.textContent = `❌ Wrong! The correct answer was ${currentAnswer}`;
  }

  document.getElementById("mathScore").textContent = mathScore;
  document.getElementById("mathAnswer").value = "";
  currentAnswer = generateMathQuestion();
});
let iqScore = 0;
let correctAnswer = 0;
// Generate question based on level
function generateIQQuestion() {
    const level = document.getElementById("levelSelect").value;
    let a, b, op, answer;
    switch(level) {
        case "1": // Level 1: Addition
            a = Math.floor(Math.random() * 10);
            b = Math.floor(Math.random() * 10);
            answer = a + b;
            op = "+";
            break;
        case "2": // Level 2: Subtraction
            a = Math.floor(Math.random() * 20
);
            b = Math.floor(Math.random() * 10);
            answer = a - b;
            op = "−";
            break;
        case "3": // Level 3: Multiplication
            a = Math.floor(Math.random() * 10);
            b = Math.floor(Math.random() * 10);
            answer = a * b;
            op = "×";
            break;
        case "4": // Level 4: Division
            b = Math.floor(Math.random() * 9) + 1;
            answer = Math.floor(Math.random() * 10);
            a = answer * b;
            op = "÷";
            break;
    }
    document.getElementById("mathQuestion").textContent = `What is ${a} ${op} ${b}?`;
    correctAnswer = answer;
}
// Submit answer
function submitIQAnswer() {
    const userInput = document.getElementById("mathAnswer").value;
    const feedback = document.getElementById("mathFeedback");
    if (userInput === "") {
        feedback.textContent = "❗ Please enter an answer";
        return;
    }
    if (parseInt(userInput) === correctAnswer) {
        feedback.textContent = "✅ Correct!";
        iqScore++;
        userCoins++; // GOLD COINS reward
        updateCoinsBar();
    } else {
        feedback.textContent = `❌ Wrong! Correct answer: ${correctAnswer}`;
    }
    document.getElementById("mathScore").textContent = iqScore;
    generateIQQuestion();
}
function openIQ() {
  document.getElementById("games").style.display = "none";
  document.getElementById("iqSection").style.display = "block";
}

function closeIQ() {
  document.getElementById("iqSection").style.display = "none";
  document.getElementById("games").style.display = "block";
}
// Initialize IQ question on load
document.addEventListener("DOMContentLoaded", () => {
    generateIQQuestion();
});