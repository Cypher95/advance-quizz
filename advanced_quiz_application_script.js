let currentQuestionIndex = 0;
let score = 0;
let selectedQuestions = [];
let timer;
let timeLeft = 15;
let username = "";
let timerInterval = null;


function startQuiz() {
  const nameInput = document.getElementById('username').value.trim();
  const category = document.getElementById('category').value;
  const level = document.getElementById('level').value;

  if (!nameInput || !category || !level) {
    alert('Please enter all fields');
    return;
  }

  username = nameInput;
  selectedQuestions = getRandomQuestions(category, level, 10);

  document.getElementById('start-screen').classList.add('hidden');
  document.getElementById('quiz-screen').classList.remove('hidden');

  currentQuestionIndex = 0;
  score = 0;
  timeLeft = 15;

  loadQuestion();
  startTimer();
}

function getRandomQuestions(category, level, count) {
  const pool = quizData[category][level];
  const shuffled = pool.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 15;
  startTimer();

  const q = selectedQuestions[currentQuestionIndex];
  document.getElementById('question').innerText = (currentQuestionIndex + 1) + '. ' + q.q;
  document.getElementById('progress-text').innerText = `Question ${currentQuestionIndex + 1} / 10`;
  document.getElementById('progress').style.width = ((currentQuestionIndex)/10*100) + '%';

  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = '';

  q.options.forEach((option, idx) => {
    const btn = document.createElement('div');
    btn.classList.add('option');
    btn.innerText = option;
    btn.onclick = () => selectAnswer(idx);
    optionsDiv.appendChild(btn);
  });
}

function selectAnswer(selectedIdx) {
  clearInterval(timer);
  const q = selectedQuestions[currentQuestionIndex];
  const optionsDiv = document.getElementById('options');

  [...optionsDiv.children].forEach((btn, idx) => {
    if(idx === q.answer) btn.classList.add('correct');
    if(idx === selectedIdx && idx !== q.answer) btn.classList.add('wrong');
  });

  if(selectedIdx === q.answer) score++;

  setTimeout(() => {
    currentQuestionIndex++;
    if(currentQuestionIndex < selectedQuestions.length) loadQuestion();
    else showResult();
  }, 1000);
}

function startTimer() {
  clearInterval(timer);        //  stop old timer
  timeLeft = 15;               //  reset time

  document.getElementById('timer').innerText = `Time: ${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;
    document.getElementById('timer').innerText = `Time: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();          //  move forward
    }
  }, 1000);
}


function showResult() {
  document.getElementById('quiz-screen').classList.add('hidden');
  document.getElementById('result-screen').classList.remove('hidden');

  const totalQuestions = selectedQuestions.length;

  document.getElementById('final-score').innerText =
    `${username}, your score is ${score} / ${totalQuestions}`;

  let grade = '';
  const percentage = (score / totalQuestions) * 100;

  if (percentage >= 80) grade = 'Grade: A';
  else if (percentage >= 60) grade = 'Grade: B';
  else if (percentage >= 40) grade = 'Grade: C';
  else grade = 'Grade: Fail';

  document.getElementById('grade').innerText = grade;
  document.getElementById('progress').style.width = '100%';

  // ✅ ADD RESULT CHART HERE
  showChart(score, totalQuestions);
}


function showChart(correct, total) {
  const wrong = total - correct;

  const ctx = document.getElementById("resultChart").getContext("2d");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Correct", "Wrong"],
      datasets: [{
        label: "Quiz Result",
        data: [correct, wrong],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}


function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < selectedQuestions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}


