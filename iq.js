// ================================
// IQ / MATH GAME (SIMPLE & STABLE)
// ================================

let iqScore = 0;
let correctAnswer = 0;

// Generate a math question based on level
function generateIQQuestion() {
  const level = document.getElementById("levelSelect").value;

  let a, b, question;

  if (level === "1") {
    a = Math.floor(Math.random() * 10);
    b = Math.floor(Math.random() * 10);
    correctAnswer = a + b;
    question = `What is ${a} + ${b}?`;
  }

  if (level === "2") {
    a = Math.floor(Math.random() * 20);
    b = Math.floor(Math.random() * 10);
    correctAnswer = a - b;
    question = `What is ${a} − ${b}?`;
  }

  if (level === "3") {
    a = Math.floor(Math.random() * 10);
    b = Math.floor(Math.random() * 10);
    correctAnswer = a * b;
    question = `What is ${a} × ${b}?`;
  }

  if (level === "4") {
    b = Math.floor(Math.random() * 9) + 1;
    correctAnswer = Math.floor(Math.random() * 10);
    a = correctAnswer * b;
    question = `What is ${a} ÷ ${b}?`;
  }

  document.getElementById("mathQuestion").textContent = question;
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
  document.getElementById("mathAnswer").value = "";

  generateIQQuestion();
}

// Load first question after page loads
document.addEventListener("DOMContentLoaded", () => {
  generateIQQuestion();

  document
    .getElementById("submitAnswer")
    .addEventListener("click", submitIQAnswer);

  document
    .getElementById("levelSelect")
    .addEventListener("change", generateIQQuestion);
});