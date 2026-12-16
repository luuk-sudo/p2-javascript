const answers = [
    { text: "Ja, absoluut.", tone: "positive" },
    { text: "Zeer waarschijnlijk.", tone: "positive" },
    { text: "Er staan goede kansen.", tone: "positive" },
    { text: "Misschien.", tone: "neutral" },
    { text: "Het antwoord ligt in jezelf.", tone: "neutral" },
    { text: "Nog niet te zeggen.", tone: "neutral" },
    { text: "Vraag later nog eens.", tone: "neutral" },
    { text: "Focus op de volgende stap.", tone: "neutral" },
    { text: "Waarschijnlijk niet.", tone: "negative" },
    { text: "Nee, voorlopig niet.", tone: "negative" },
    { text: "De kansen zijn klein.", tone: "negative" },
    { text: "Dat hangt van jou af.", tone: "neutral" }
];

const questionForm = document.getElementById("question-form");
const questionInput = document.getElementById("question-input");
const errorMessage = document.getElementById("error-message");
const questionScreen = document.getElementById("question-screen");
const answerScreen = document.getElementById("answer-screen");
const questionOutput = document.getElementById("question-output");
const answerOutput = document.getElementById("answer-output");
const againButton = document.getElementById("again-button");
let previousAnswerIndex = null;

function getRandomAnswerIndex() {
    let answerIndex;

    do {
        answerIndex = Math.floor(Math.random() * answers.length);
    } while (answerIndex === previousAnswerIndex);

    previousAnswerIndex = answerIndex;
    return answerIndex;
}

questionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const question = questionInput.value.trim();

    if (question === "") {
        errorMessage.textContent = "Vul eerst een geldige vraag in.";
        questionInput.focus();
        return;
    }

    const answerIndex = getRandomAnswerIndex();
    const randomAnswer = answers[answerIndex];
    questionOutput.textContent = '"' + question + '"';
    answerOutput.textContent = randomAnswer.text;
    answerOutput.className = "answer-output " + randomAnswer.tone;
    errorMessage.textContent = "";
    questionScreen.classList.add("hidden");
    answerScreen.classList.remove("hidden");
});

againButton.addEventListener("click", function () {
    questionInput.value = "";
    errorMessage.textContent = "";
    answerScreen.classList.add("hidden");
    questionScreen.classList.remove("hidden");
    questionInput.focus();
});