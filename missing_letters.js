const words = [
    { fullWord: "CAT", missing: "C _ T", correct: "A", options: ["A", "E", "O"] },
    { fullWord: "DOG", missing: "D _ G", correct: "O", options: ["I", "O", "U"] },
    { fullWord: "SUN", missing: "S _ N", correct: "U", options: ["A", "O", "U"] },
    { fullWord: "FISH", missing: "F _ SH", correct: "I", options: ["I", "E", "A"] },
    { fullWord: "BIRD", missing: "B _ RD", correct: "I", options: ["O", "I", "E"] }
];

let currentIndex = 0;
let score = 0;

function loadQuestion() {
    const wordDisplay = document.getElementById("word-display");
    const option1 = document.getElementById("option1");
    const option2 = document.getElementById("option2");
    const option3 = document.getElementById("option3");

    const currentWord = words[currentIndex];

    wordDisplay.innerHTML = currentWord.missing;

    // Assign options to buttons randomly
    const shuffledOptions = currentWord.options.sort(() => Math.random() - 0.5);
    option1.textContent = shuffledOptions[0];
    option2.textContent = shuffledOptions[1];
    option3.textContent = shuffledOptions[2];

    // Store correct answer
    option1.dataset.correct = shuffledOptions[0] === currentWord.correct ? "true" : "false";
    option2.dataset.correct = shuffledOptions[1] === currentWord.correct ? "true" : "false";
    option3.dataset.correct = shuffledOptions[2] === currentWord.correct ? "true" : "false";
}

function checkAnswer(optionNumber) {
    const selectedOption = document.getElementById(`option${optionNumber}`);

    if (selectedOption.dataset.correct === "true") {
        score++;
        document.getElementById("feedback").textContent = "✅ Correct!";
    } else {
        document.getElementById("feedback").textContent = "❌ Try Again!";
    }

    document.getElementById("score").textContent = score;

    setTimeout(() => {
        document.getElementById("feedback").textContent = "";

        if (currentIndex < words.length - 1) {
            currentIndex++;
            loadQuestion();
        } else {
            alert(`Game Over! Your Score: ${score}/${words.length}`);
            currentIndex = 0;
            score = 0;
            loadQuestion();
        }
    }, 1000);
}

// Initialize game on page load
window.onload = loadQuestion;
