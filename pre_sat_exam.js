// Questions database
const subjects = {
  Math: [
    { q: "2 + 3 = ?", options: ["4","5","6","7"], answer: "5" },
    { q: "Square root of 81?", options: ["9","8","7","6"], answer: "9" },
    { q: "5 × 6 = ?", options: ["25","30","35","40"], answer: "30" },
    { q: "12 ÷ 4 = ?", options: ["2","3","4","6"], answer: "3" },
    { q: "3² = ?", options: ["6","8","9","12"], answer: "9" },
  ],
  "General Knowledge": [
    { q: "Who is known as the father of the nation (India)?", options: ["Nehru","Gandhi","Bose","Ambedkar"], answer: "Gandhi" },
    { q: "National animal of India?", options: ["Lion","Tiger","Elephant","Peacock"], answer: "Tiger" },
    { q: "Capital of France?", options: ["Paris","Rome","Berlin","Madrid"], answer: "Paris" },
    { q: "Largest ocean?", options: ["Atlantic","Indian","Pacific","Arctic"], answer: "Pacific" },
    { q: "Who wrote 'Hamlet'?", options: ["Milton","Shakespeare","Wordsworth","Shelley"], answer: "Shakespeare" },
  ],
  Aptitude: [
    { q: "If 5 workers can do a job in 10 days, how many days for 10 workers?", options: ["5","10","15","20"], answer: "5" },
    { q: "Find the next number: 2,4,8,16,?", options: ["24","30","32","36"], answer: "32" },
    { q: "Simplify: (5+3)*2", options: ["14","15","16","12"], answer: "16" },
    { q: "What comes after 999?", options: ["1000","9999","1001","9000"], answer: "1000" },
    { q: "Which is smallest?", options: ["0.5","0.05","0.005","0.0005"], answer: "0.0005" },
  ]
};

const nameInput = document.getElementById("nameInput");
const startBtn = document.getElementById("startBtn");
const loginPanel = document.getElementById("loginPanel");
const dashboardPanel = document.getElementById("dashboardPanel");
const quizPanel = document.getElementById("quizPanel");
const resultPanel = document.getElementById("resultPanel");
const subjectsContainer = document.getElementById("subjectsContainer");
const quizForm = document.getElementById("quizForm");
const quizTitle = document.getElementById("quizTitle");
const timerDisplay = document.getElementById("timer");
const scoreDisplay = document.getElementById("scoreDisplay");
const chartCanvas = document.getElementById("chartCanvas");
let username = "";
let currentSubject = "";
let timer;
let timeLeft = 60;
let score = 0;
let chart;

// Login
startBtn.addEventListener("click", () => {
  username = nameInput.value.trim();
  if (!username) {
    alert("Please enter your name!");
    return;
  }
  document.getElementById("greetUser").innerText = `Welcome, ${username}`;
  loginPanel.classList.add("hidden");
  dashboardPanel.classList.remove("hidden");

  subjectsContainer.innerHTML = "";
  Object.keys(subjects).forEach(sub => {
    subjectsContainer.innerHTML += `
      <div>
        <button class="btn" onclick="startTest('${sub}')">${sub} Test</button>
      </div>`;
  });
});

// Start test
function startTest(sub) {
  currentSubject = sub;
  dashboardPanel.classList.add("hidden");
  quizPanel.classList.remove("hidden");
  quizTitle.innerText = `${sub} Test`;

  quizForm.innerHTML = "";
  subjects[sub].forEach((q, i) => {
    let html = `<p>${i + 1}. ${q.q}</p>`;
    q.options.forEach(opt => {
      html += `<label><input type="radio" name="q${i}" value="${opt}"> ${opt}</label><br>`;
    });
    quizForm.innerHTML += html + "<hr>";
  });

  startTimer();
}

function startTimer() {
  timeLeft = 60;
  timerDisplay.textContent = `Time Left: ${timeLeft}s`;
  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `Time Left: ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      submitTest();
    }
  }, 1000);
}

document.getElementById("submitBtn").addEventListener("click", submitTest);

function submitTest() {
  clearInterval(timer);
  const questions = subjects[currentSubject];
  let correct = 0;
  questions.forEach((q, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (selected && selected.value === q.answer) correct++;
  });
  score = correct;
  storeResult(username, currentSubject, score);
  showResults();
}

function storeResult(user, subject, score) {
  let results = JSON.parse(localStorage.getItem("results") || "{}");
  if (!results[user]) results[user] = {};
  results[user][subject] = score;
  localStorage.setItem("results", JSON.stringify(results));
}

function showResults() {
  quizPanel.classList.add("hidden");
  resultPanel.classList.remove("hidden");

  const results = JSON.parse(localStorage.getItem("results"))[username];
  let total = Object.keys(results).length;
  let totalScore = Object.values(results).reduce((a, b) => a + b, 0);
  scoreDisplay.textContent = `${username}, you scored ${totalScore} / ${total * 5}`;

  renderChart(results);
}

function renderChart(data) {
  if (chart) chart.destroy();
  chart = new Chart(chartCanvas, {
    type: "bar",
    data: {
      labels: Object.keys(data),
      datasets: [{
        label: "Scores",
        data: Object.values(data),
        backgroundColor: "#5563DE"
      }]
    },
    options: {
      scales: { y: { beginAtZero: true, max: 5 } },
      plugins: { legend: { display: false } }
    }
  });
}

document.getElementById("backBtn").addEventListener("click", () => {
  resultPanel.classList.add("hidden");
  dashboardPanel.classList.remove("hidden");
});
