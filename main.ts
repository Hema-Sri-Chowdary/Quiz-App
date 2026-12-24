
import { questions, calculateResults } from "./quiz.js";

// Store the current question index
let currentIndex = 0;

// Store selected answers
const answers = new Map<number, number>();

// Get HTML elements
const progress = document.getElementById("progress")!;
const questionElement = document.getElementById("question")!;
const optionsElement = document.getElementById("options")!;
const message = document.getElementById("message")!;
const previousButton = document.getElementById("previous") as HTMLButtonElement;
const nextButton = document.getElementById("next") as HTMLButtonElement;
const submitButton = document.getElementById("submit")!;
const quizElement = document.getElementById("quiz")!;
const resultElement = document.getElementById("result")!;


// Display the current question
function displayQuestion(): void {

    const question = questions[currentIndex];

    progress.textContent =
        `Question ${currentIndex + 1} of ${questions.length}`;

    questionElement.textContent = question.text;

    optionsElement.innerHTML = "";

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent = option;

        // Preserve previously selected answer
        if (answers.get(question.id) === index) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        optionsElement.appendChild(button);
    });

    previousButton.disabled = currentIndex === 0;

    nextButton.disabled = currentIndex === questions.length - 1;

    message.textContent = "";
}


// Select an answer
function selectAnswer(index: number): void {

    const question = questions[currentIndex];

    answers.set(question.id, index);

    displayQuestion();
}


// Move to next question
function nextQuestion(): void {

    if (currentIndex < questions.length - 1) {
        currentIndex++;
        displayQuestion();
    }
}


// Move to previous question
function previousQuestion(): void {

    if (currentIndex > 0) {
        currentIndex--;
        displayQuestion();
    }
}


// Submit the quiz
function submitQuiz(): void {

    if (answers.size !== questions.length) {
        message.textContent = "Please answer all questions before submitting.";
        return;
    }

    const result = calculateResults(answers);

    quizElement.hidden = true;
    resultElement.hidden = false;

    resultElement.innerHTML = `
        <h2>Quiz Results</h2>
        <h3>Score: ${result.score} / ${questions.length}</h3>
        <p class="correct">Correct Answers: ${result.correctAnswers}</p>
        <p class="incorrect">Incorrect Answers: ${result.incorrectAnswers}</p>
        <h2>Answer Review</h2>
    `;

    // Display every question and its answers
    questions.forEach((question) => {

        const selected = answers.get(question.id)!;

        const isCorrect = selected === question.correctAnswer;

        const review = document.createElement("div");

        review.className = "review-item";

        review.innerHTML = `
            <h3>${question.id}. ${question.text}</h3>
            <p>Your answer: ${question.options[selected]}</p>
            <p>Correct answer: ${question.options[question.correctAnswer]}</p>
            <p class="${isCorrect ? "correct" : "incorrect"}">
                ${isCorrect ? "Correct" : "Incorrect"}
            </p>
        `;

        resultElement.appendChild(review);
    });

    // Restart button
    const restartButton = document.createElement("button");

    restartButton.textContent = "Restart Quiz";

    restartButton.addEventListener("click", restartQuiz);

    resultElement.appendChild(restartButton);
}


// Restart the quiz
function restartQuiz(): void {

    currentIndex = 0;

    answers.clear();

    quizElement.hidden = false;
    resultElement.hidden = true;

    displayQuestion();
}


// Button event listeners
nextButton.addEventListener("click", nextQuestion);

previousButton.addEventListener("click", previousQuestion);

submitButton.addEventListener("click", submitQuiz);


// Display the first question
displayQuestion();
