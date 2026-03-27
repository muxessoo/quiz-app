// my quiz questions
var questions = [
    {
        question: "What is my name?",
        options: [
            "Advik",
            "Mukesh",
            "Roniee",
            "muxessoo"
        ],
        answer: "Mukesh"
    },
    {
        question: "What I love playing?",
        options: [
            "BGMI",
            "Chess",
            "JavaScript",
            "All of the above"
        ],
        answer: "All of the above"
    },
    {
        question: "Where did I learn JavaSript?",
        options: [
            "College",
            "Youtube",
            "Friends",
            "Youtube and Friends"
        ],
        answer: "Youtube and Friends"
    },
    {
        question: "Who is my favourite ipl team",
        options: [
            "CSK",
            "MI",
            "RR",
            "DC"
        ],
        answer: "CSK"
    }
];

// variables to track quiz
var currentQuestion = 0;
var score = 0;
var answered = false;

// get elements from html
var startScreen = document.getElementById("start-screen");
var quizScreen = document.getElementById("quiz-screen");
var resultScreen = document.getElementById("result-screen");
var questionText = document.getElementById("question-text");
var optionButtons = document.getElementsByClassName("option-btn");
var nextBtn = document.getElementById("next-btn");
var scoreText = document.getElementById("score-text");


// start quiz function
function startQuiz() {
    startScreen.style.display = "none";
    quizScreen.style.display = "block";
    showQuestion();
}


// show question on screen
function showQuestion() {
    answered = false;
    nextBtn.style.display = "none";

    // set question text
    questionText.textContent = (currentQuestion + 1) + ". " + questions[currentQuestion].question;

    // set options text
    for (var i = 0; i < optionButtons.length; i++) {
        optionButtons[i].textContent = questions[currentQuestion].options[i];
        optionButtons[i].className = "option-btn";  // reset color
        optionButtons[i].disabled = false;           // enable buttons
    }
}


// check if answer is correct
function checkAnswer(clickedButton) {
    if (answered) {
        return;  // dont allow clicking again
    }
    answered = true;

    var selectedAnswer = clickedButton.textContent;
    var correctAnswer = questions[currentQuestion].answer;

    if (selectedAnswer === correctAnswer) {
        clickedButton.classList.add("correct");
        score++;
    } else {
        clickedButton.classList.add("wrong");

        // highlight the correct answer in green
        for (var i = 0; i < optionButtons.length; i++) {
            if (optionButtons[i].textContent === correctAnswer) {
                optionButtons[i].classList.add("correct");
            }
        }
    }

    // disable all buttons after answering
    for (var i = 0; i < optionButtons.length; i++) {
        optionButtons[i].disabled = true;
    }

    // show next button
    nextBtn.style.display = "inline-block";
}


// go to next question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}


// show final result
function showResult() {
    quizScreen.style.display = "none";
    resultScreen.style.display = "block";
    scoreText.textContent = "You scored " + score + " out of " + questions.length;
}


// restart quiz
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    resultScreen.style.display = "none";
    startScreen.style.display = "block";
}