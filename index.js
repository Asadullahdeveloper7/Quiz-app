const quiz = [
  {
    question: "What is your name ?",
    options: ["Asad", "Kashif", "Usama", "Yasir"],
    correctAnswer: "Asad",
  },
  {
    question: "What is your age ?",
    options: [24, 22, 21, 20],
    correctAnswer: 20,
  },
  {
    question: "What is your nationality ?",
    options: ["Pakistani", "Afghani", "Indian", "Bangladeshi"],
    correctAnswer: "Pakistani",
  },
  {
    question: "Capital of Pakistan?",
    options: ["Karachi", "Islamabad", "Lahore", "Quetta"],
    correctAnswer: "Islamabad",
  },
  {
    question: "2 + 2 = ?",
    options: [2, 3, 4, 5],
    correctAnswer: 4,
  },
  {
    question: "Which is the largest planet?",
    options: ["Earth", "Jupiter", "Mars", "Venus"],
    correctAnswer: "Jupiter",
  },
  {
    question: "HTML stands for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "High Text Making Language",
      "None",
    ],
    correctAnswer: "Hyper Text Markup Language",
  },
  {
    question: "Which is a programming language?",
    options: ["HTML", "CSS", "JavaScript", "HTTP"],
    correctAnswer: "JavaScript",
  },
  {
    question: "Fastest animal?",
    options: ["Cheetah", "Lion", "Horse", "Tiger"],
    correctAnswer: "Cheetah",
  },
  {
    question: "Which gas do humans need to survive?",
    options: ["Oxygen", "Nitrogen", "Carbon", "Helium"],
    correctAnswer: "Oxygen",
  },
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

function renderQuestions() {
  if (currentQuestion < quiz.length) {
    document.getElementById("question").innerHTML = quiz[currentQuestion].question;

    let quizOptions = document.getElementById("quizOption");
    quizOptions.innerHTML = "";

    quiz[currentQuestion].options.forEach((option) => {
      quizOptions.innerHTML += `<li onclick="selectAnswer('${option}', this)">${option}</li>`;
    });

    selectedAnswer = null;
    document.querySelector(".btn").disabled = true;
    updateProgress();
  } else {
    document.getElementById("question").innerHTML = "Quiz Completed!";
    document.getElementById("quizOption").innerHTML = "";
    document.getElementById("result").innerHTML = "Your Score: " + score + " / " + quiz.length;
    document.querySelector(".btn").style.display = "none"; // Hide Next button

    let remarks = document.getElementById("remarks");
    if (score === quiz.length) {
      remarks.innerHTML = "Excellent! Perfect score!";
    } else if (score >= 7) {
      remarks.innerHTML = "Great job! You did really well.";
    } else if (score >= 4) {
      remarks.innerHTML = "Good effort! Keep practicing.";
    } else {
      remarks.innerHTML = "Needs improvement. Try again!";
    }

    // Show the restart button after quiz completion
    document.getElementById("restartBtn").style.display = "inline-block";
  }
}

function selectAnswer(answer, element) {
  selectedAnswer = answer;
  let options = document.querySelectorAll("#quizOption li");
  options.forEach((li) => (li.style.background = ""));
  element.style.background = "rgba(0, 242, 254, 0.6)";
  document.querySelector(".btn").disabled = false;
}

function goToNext() {
  if (selectedAnswer) {
    if (selectedAnswer == quiz[currentQuestion].correctAnswer) {
      score++;
    }
    currentQuestion++;
    renderQuestions();
  }
}

function updateProgress() {
  let progress = ((currentQuestion + 1) / quiz.length) * 100;
  document.getElementById("progressBar").style.width = progress + "%";
}

function restartQuiz() {
  
  window.location.reload();
}


renderQuestions();
