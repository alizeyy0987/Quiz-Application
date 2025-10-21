
// --- Signup ---
function signupUser() {
  const email = document.getElementById("signupEmail").value;
  const name = document.getElementById("signupName").value;
  const pass = document.getElementById("signupPass").value;
  if (name && pass) {
    localStorage.setItem("quizUser", name);
    localStorage.setItem("quizPass", pass);
    alert("Signup Successful!");
    window.location.href = "login.html";
  } else {
    alert("Please fill all fields!");
  }
}

// --- Login ---
function loginUser() {
  const name = document.getElementById("loginName").value;
  const pass = document.getElementById("loginPass").value;
  if (name === localStorage.getItem("quizUser") && pass === localStorage.getItem("quizPass")) {
    window.location.href = "quiz.html";
  } else {
    alert("Invalid credentials!");
  }
}

// --- Quiz Logic ---
const questions = [
  { q: "HTML ka full form kya hai?", opt: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Markup Language", "None"], ans: 0 },
  { q: "CSS kis cheez ke liye use hota hai?", opt: ["Styling", "Database", "Structure", "Server"], ans: 0 },
  { q: "JavaScript kahan chalti hai?", opt: ["Browser", "Server", "OS", "Cloud"], ans: 0 },
  { q: "Which company developed JavaScript?", opt: ["Microsoft", "Netscape", "Sun", "Google"], ans: 1 },
  { q: "Which keyword declares a variable in JavaScript?", opt: ["var", "int", "letvar", "define"], ans: 0 },
  { q: "Which HTML tag links JavaScript file?", opt: ["js", "javascript", "script", "link"], ans: 2 },
  { q: "What is the value of π (pi) approximately ?", opt: ["2.12", "3.14", "3.41", "2.72"], ans: 1 },
  { q: "Simplify: 8 × (2 + 3)", opt: ["40", "16", "24", "20"], ans: 0 },
  { q: "If x = 5, find 2x + 3", opt: ["10", "13", "8", "15"], ans: 1 },
  { q: "What is 100 ÷ 4 ?", opt: ["20", "25", "30", "40"], ans: 1 },
  { q: "Which is the smallest prime number?", opt: ["0", "1", "2", "3"], ans: 2 },
  { q: "What is 7² ?", opt: ["14", "49", "21", "56"], ans: 1 },
  { q: "Find the value: 10 + (4 × 2)", opt: ["12", "14", "18", "20"], ans: 2 },
  { q: "Solve: 45 ÷ 9 + 2", opt: ["5", "6", "7", "8"], ans: 2 },
  { q: "What is the cube of 3 ?", opt: ["6", "9", "27", "18"], ans: 2 },
  { q: "Simplify: (6 + 4) × 2", opt: ["8", "10", "20", "24"], ans: 2 },
  { q: "What is 2⁵ ?", opt: ["10", "16", "32", "64"], ans: 2 },
  { q: "Solve: 9 × 9 − 9", opt: ["72", "80", "81", "72"], ans: 0 },
  { q: "What is 3/4 of 100 ?", opt: ["25", "50", "75", "100"], ans: 2 },
  { q: "Convert 0.5 into fraction.", opt: ["1/5", "1/2", "1/3", "2/5"], ans: 1 },
  { q: "The perimeter of a square of side 5 cm is:", opt: ["10 cm", "15 cm", "20 cm", "25 cm"], ans: 2 },
  { q: "Area of rectangle (l=8,b=5) ?", opt: ["13", "20", "30", "40"], ans: 2 },
  { q: "What is the average of 10, 20, 30 ?", opt: ["15", "20", "25", "30"], ans: 1 },
  { q: "Simplify: (10 − 4) × 3", opt: ["12", "16", "18", "24"], ans: 2 },
  { q: "Value of √81 ?", opt: ["7", "8", "9", "10"], ans: 2 },
  { q: "1 km = ? meters", opt: ["10", "100", "1000", "10000"], ans: 2 },
  { q: "What is 50% of 60 ?", opt: ["20", "25", "30", "35"], ans: 2 },
  { q: "Simplify: (9 + 3) ÷ 3", opt: ["3", "4", "5", "6"], ans: 1 },
  { q: "Convert 3/5 to percentage.", opt: ["40%", "50%", "60%", "80%"], ans: 2 },
  { q: "If a triangle has sides 3, 4, 5 — it is:", opt: ["Scalene", "Isosceles", "Equilateral", "Right-angled"], ans: 3 }
];

let current = 0, score = 0, timeLeft = 1800;
const questionText = document.getElementById("questionText");
const options = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultScreen = document.getElementById("resultScreen");

if (questionText) {
  document.getElementById("userName").textContent = localStorage.getItem("quizUser");
  loadQuestion();
  startTimer();
}

function loadQuestion() {
  const q = questions[current];
  questionText.textContent = `Q${current + 1}. ${q.q}`;
  options.innerHTML = "";
  q.opt.forEach((option, i) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(i);
    options.appendChild(btn);
  });
  nextBtn.style.display = "none";
}

function checkAnswer(selected) {
  const correct = questions[current].ans;
  if (selected === correct) score++;
  nextBtn.style.display = "block";
}

function nextQuestion() {
  current++;
  if (current < questions.length) loadQuestion();
  else showResult();
}

function startTimer() {
  const timer = document.getElementById("timer");
  const interval = setInterval(() => {
    const min = Math.floor(timeLeft / 60);
    const sec = timeLeft % 60;
    timer.textContent = `${min}:${sec < 10 ? "0" : ""}${sec}`;
    if (timeLeft <= 0) {
      clearInterval(interval);
      showResult();
    }
    timeLeft--;
  }, 1000);
}

function showResult() {
  document.querySelector(".quiz-container").classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const passMusic = document.getElementById("passMusic");
  const failMusic = document.getElementById("failMusic");

  if (score >= questions.length * 0.6) {
    resultScreen.innerHTML = `<h2>🎉 Congrats ${localStorage.getItem("quizUser")}!</h2>
      <p>You Passed with ${score}/${questions.length}</p>`;
    passMusic.play();
    launchCelebration();
  } else {
    resultScreen.innerHTML = `<h2 style>😢 Don't Worry ${localStorage.getItem("quizUser")}!</h2>
      <p>You scored ${score}/${questions.length}</p>`;
    failMusic.play();
    showSadOverlay();
  }
}

function launchCelebration() {
  const area = document.getElementById("celebration");
  for (let i = 0; i < 30; i++) {
    const b = document.createElement("div");
    b.classList.add("balloon");
    b.style.left = Math.random() * 100 + "%";
    b.style.background = `hsl(${Math.random() * 360},80%,60%)`;
    area.appendChild(b);
  }
  for (let i = 0; i < 40; i++) {
    const c = document.createElement("div");
    c.classList.add("confetti-piece");
    c.style.left = Math.random() * 100 + "%";
    c.style.background = `hsl(${Math.random() * 360},80%,60%)`;
    area.appendChild(c);
  }
  setTimeout(() => (area.innerHTML = ""), 7000);
}

function showSadOverlay() {
  const overlay = document.getElementById("sadOverlay");
  overlay.style.display = "flex";
  const lines = [
    "💪 Failure is not the end — it’s the start of learning!",
    "🌟 Every expert was once a beginner.",
    "🚀 Don’t quit — you’re closer than you think!"
  ];
  lines.forEach((text, i) => {
    const p = document.createElement("p");
    p.className = "motive";
    p.style.animationDelay = `${i * 1.5}s`;
    p.textContent = text;
    overlay.appendChild(p);
  });
  setTimeout(() => {
    overlay.innerHTML = "";
    overlay.style.display = "none";
  }, 9000);
}
