// DOM Elements
const header = document.getElementById("header");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const questionTitle = document.getElementById("questionTitle");
const questionsList = document.getElementById("questionsList");
const currentQuestionSpan = document.getElementById("currentQuestion");
const totalQuestions = document.getElementById("totalQuestions");
const scoreSpan = document.getElementById("score");
const timeLeftEl = document.getElementById("timeLeft");

const resultFinal = document.getElementById("resultFinal");
const resultMax = document.getElementById("resultMax");
const resultMessage = document.getElementById("resultMessage");
const previousScoreEl = document.getElementById("previousScore");

const progressFill = document.getElementById("progressFill");
const progressPercent = document.getElementById("progressPercent");

const darkToggle = document.getElementById("darkModeToggle");

darkToggle.addEventListener("change", () =>
  document.body.classList.toggle("dark", darkToggle.checked)
);
const questionBank = {
  web: [
    {
      question: "HTML stands for?",
      options: [
        "Hypertext Markup Language",
        "Home Tool Markup",
        "Hightext Machine Language",
        "Hyperlink Markup Language",
      ],
      answer: 0,
    },
    {
      question: "CSS is used for?",
      options: ["Structure", "Styling", "Scripting", "Database"],
      answer: 1,
    },
    {
      question: "JavaScript is?",
      options: [
        "Server-side",
        "Client-side scripting",
        "Database",
        "Markup Language",
      ],
      answer: 1,
    },
    {
      question: "Tag for link?",
      options: ["<link>", "<a>", "<href>", "<css>"],
      answer: 1,
    },
    {
      question: "Web pages are displayed by?",
      options: ["Browser", "Server", "Editor", "Compiler"],
      answer: 0,
    },
  ],
  history: [
    {
      question: "Who discovered America?",
      options: ["Columbus", "Magellan", "Vespucci", "Cook"],
      answer: 0,
    },
    {
      question: "WW2 ended in?",
      options: ["1940", "1945", "1939", "1950"],
      answer: 1,
    },
    {
      question: "Ancient Egypt built?",
      options: ["Pyramids", "Colosseum", "Machu Picchu", "Stonehenge"],
      answer: 0,
    },
    {
      question: "First President of USA?",
      options: ["Washington", "Lincoln", "Jefferson", "Adams"],
      answer: 0,
    },
    {
      question: "Great Wall located?",
      options: ["China", "India", "Egypt", "Greece"],
      answer: 0,
    },
  ],
  geography: [
    {
      question: "Largest continent?",
      options: ["Africa", "Asia", "Europe", "Antarctica"],
      answer: 1,
    },
    {
      question: "Longest river?",
      options: ["Nile", "Amazon", "Yangtze", "Mississippi"],
      answer: 0,
    },
    {
      question: "Highest mountain?",
      options: ["K2", "Everest", "Kilimanjaro", "Elbrus"],
      answer: 1,
    },
    {
      question: "Capital of Japan?",
      options: ["Seoul", "Tokyo", "Beijing", "Bangkok"],
      answer: 1,
    },
    {
      question: "Ocean between Africa and Australia?",
      options: ["Atlantic", "Indian", "Pacific", "Arctic"],
      answer: 1,
    },
  ],
  math: [
    { question: "5 + 7 = ?", options: ["12", "10", "14", "13"], answer: 0 },
    {
      question: "Square root of 64?",
      options: ["6", "8", "16", "32"],
      answer: 1,
    },
    { question: "10 ÷ 2 = ?", options: ["2", "5", "4", "6"], answer: 1 },
    { question: "7 × 6 = ?", options: ["42", "36", "48", "56"], answer: 0 },
    { question: "15 - 9 = ?", options: ["5", "6", "7", "8"], answer: 1 },
  ],
};

let currentSubject = "";
let questions = [];
let currentQuestion = 0,
  score = 0,
  timer;

previousScoreEl.textContent = localStorage.getItem("lastScore") || 0;

document.querySelectorAll(".header__subject-btn").forEach((btn) => {
  btn.addEventListener("click", () => startQuiz(btn.dataset.subject));
});

function startQuiz(subject) {
  currentSubject = subject;
  questions = questionBank[currentSubject];
  header.style.display = "none";
  result.classList.remove("active");
  quiz.classList.add("active");
  currentQuestion = 0;
  score = 0;
  scoreSpan.textContent = score;
  progressFill.style.width = "0%";
  progressPercent.textContent = "0%";
  totalQuestions.textContent = questions.length;
  resultMax.textContent = questions.length;
  loadQuestion();
}

function loadQuestion() {
  clearInterval(timer);
  const question = questions[currentQuestion];
  questionTitle.textContent = question.question;
  currentQuestionSpan.textContent = currentQuestion + 1;

  questionsList.innerHTML = "";
  question.options.forEach((opt, i) => {
    const li = document.createElement("li");
    li.className = "quiz__item questions__item";
    li.textContent = opt;
    li.addEventListener("click", () => handleAnswer(i, li));
    questionsList.appendChild(li);
  });

  updateProgress();
  startTimer();
}

function handleAnswer(selected) {
  clearInterval(timer);
  const correctIndex = questions[currentQuestion].answer;
  document.querySelectorAll(".quiz__item").forEach((li, i) => {
    li.style.pointerEvents = "none";
    if (i === correctIndex) li.style.backgroundColor = "#4CAF50";
    else if (i === selected) li.style.backgroundColor = "#f44336";
  });
  if (selected === correctIndex) score++;
  scoreSpan.textContent = score;
  setTimeout(() => nextQuestion(), 1500);
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) loadQuestion();
  else finishQuiz();
}

function updateProgress() {
  const percent = Math.round((currentQuestion / questions.length) * 100);
  progressFill.style.width = percent + "%";
  progressPercent.textContent = percent + "%";
}

function startTimer() {
  let timeLeft = 7;
  timeLeftEl.textContent = timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    timeLeftEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      document.querySelectorAll(".quiz__item").forEach((li, i) => {
        if (i === questions[currentQuestion].answer)
          li.style.backgroundColor = "#4CAF50";
        li.style.pointerEvents = "none";
      });
      setTimeout(() => nextQuestion(), 1500);
    }
  }, 1000);
}

function finishQuiz() {
  quiz.classList.remove("active");
  result.classList.add("active");
  resultFinal.textContent = score;
  localStorage.setItem("lastScore", score);
  previousScoreEl.textContent = localStorage.getItem("lastScore");
  if (score === questions.length) resultMessage.textContent = "Perfect! 🎉";
  else if (score >= questions.length / 2)
    resultMessage.textContent = "Good job! Keep improving! 😊";
  else resultMessage.textContent = "Keep studying! 💪";
}

document
  .getElementById("restartSameBtn")
  .addEventListener("click", () => startQuiz(currentSubject));

document.getElementById("backToSubjectsBtn").addEventListener("click", () => {
  result.classList.remove("active");
  header.style.display = "block";
  quiz.classList.remove("active");
  currentQuestion = 0;
  score = 0;
  scoreSpan.textContent = score;
  progressFill.style.width = "0%";
  progressPercent.textContent = "0%";
});
