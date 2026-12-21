// 1. Daily Verse Generator (paraphrased original summaries / references)
const verses = [
  {
    text: "Trust God wholeheartedly and let Him guide your path rather than relying only on your own understanding.",
    ref: "Proverbs 3:5–6"
  },
  {
    text: "Be strong and courageous—God goes with you wherever you step.",
    ref: "Joshua 1:9"
  },
  {
    text: "Jesus gives peace that lasts beyond what the world can offer, so don't let fear take over.",
    ref: "John 14:27"
  },
  {
    text: "Start with joy and gratitude in prayer; God's peace will guard your heart and mind.",
    ref: "Philippians 4:6–7"
  },
  {
    text: "Even when we feel weak, Christ supplies the strength we need for each day.",
    ref: "Philippians 4:13"
  }
];

const verseText = document.getElementById("verse-text");
const verseRef = document.getElementById("verse-ref");
document.getElementById("new-verse-btn").addEventListener("click", () => {
  const random = verses[Math.floor(Math.random() * verses.length)];
  verseText.textContent = `"${random.text}"`;
  verseRef.textContent = `— ${random.ref}`;
});

// 2. Weekly Faith Habit Tracker (saved in localStorage)
const checkboxes = document.querySelectorAll('#habit-list input[type="checkbox"]');
const progressText = document.getElementById("habit-progress");

function updateHabits() {
  let done = 0;
  const saved = {};
  checkboxes.forEach((box) => {
    saved[box.dataset.habit] = box.checked;
    if (box.checked) done++;
  });
  localStorage.setItem("sjck_habits", JSON.stringify(saved));
  progressText.textContent = `${done} / ${checkboxes.length} completed`;
}

// Load saved progress
const savedHabits = JSON.parse(localStorage.getItem("sjck_habits") || "{}");
checkboxes.forEach((box) => {
  box.checked = Boolean(savedHabits[box.dataset.habit]);
  box.addEventListener("change", updateHabits);
});
updateHabits();

document.getElementById("reset-habits-btn").addEventListener("click", () => {
  checkboxes.forEach((box) => (box.checked = false));
  updateHabits();
});

// 3. Quick Bible Trivia
const quizData = [
  {
    question: "Which book of the Bible has the most chapters?",
    options: ["Genesis", "Psalms", "Isaiah", "Matthew"],
    answer: "Psalms"
  },
  {
    question: "Who was the first king of Israel?",
    options: ["David", "Solomon", "Saul", "Samuel"],
    answer: "Saul"
  },
  {
    question: "How many disciples did Jesus choose to walk closely with Him?",
    options: ["7", "10", "12", "15"],
    answer: "12"
  },
  {
    question: "Which Gospel shares the story of the Good Samaritan?",
    options: ["Matthew", "Mark", "Luke", "John"],
    answer: "Luke"
  }
];

let currentQuiz = 0;
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");

function loadQuiz() {
  const item = quizData[currentQuiz];
  quizQuestion.textContent = item.question;
  quizOptions.innerHTML = "";
  quizFeedback.textContent = "";

  item.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "quiz-opt-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      if (opt === item.answer) {
        quizFeedback.textContent = "Spot on! Keep growing in the Word.";
        quizFeedback.style.color = "#1f7a4c";
      } else {
        quizFeedback.textContent = `Not quite — the answer is ${item.answer}.`;
        quizFeedback.style.color = "#b33939";
      }
    });
    quizOptions.appendChild(btn);
  });
}

document.getElementById("next-quiz-btn").addEventListener("click", () => {
  currentQuiz = (currentQuiz + 1) % quizData.length;
  loadQuiz();
});

loadQuiz();

// 4. Prayer Form placeholder handler (remove this listener when connecting Flask)
document.getElementById("prayer-form").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("form-status").textContent =
    "Frontend preview: Ready to connect to your Flask /prayer route!";
  e.target.reset();
});
