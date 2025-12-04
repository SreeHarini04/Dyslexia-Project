const rhymingPairs = [
    { word: "Cat", rhyming: "Hat", nonRhyming: "Dog" },
    { word: "Sun", rhyming: "Run", nonRhyming: "Car" },
    { word: "Tree", rhyming: "Bee", nonRhyming: "Chair" },
    { word: "Fox", rhyming: "Box", nonRhyming: "Table" },
    { word: "Light", rhyming: "Might", nonRhyming: "Rock" }
];

let currentIndex = 0;
let score = 0;

function loadQuestion() {
    const questionElement = document.getElementById("question");
    const option1 = document.getElementById("option1");
    const option2 = document.getElementById("option2");
    const progressBar = document.getElementById("progress-bar");

    const currentPair = rhymingPairs[currentIndex];

    questionElement.innerHTML = `Which word rhymes with <strong>${currentPair.word}</strong>?`;

    // Shuffle options
    const options = [currentPair.rhyming, currentPair.nonRhyming];
    options.sort(() => Math.random() - 0.5);

    // Assign values to buttons
    option1.textContent = options[0];
    option2.textContent = options[1];

    // Set dataset attributes
    option1.dataset.correct = options[0] === currentPair.rhyming ? "true" : "false";
    option2.dataset.correct = options[1] === currentPair.rhyming ? "true" : "false";

    // Update progress bar
    const progress = ((currentIndex + 1) / rhymingPairs.length) * 100;
    progressBar.style.width = progress + "%";
}

function checkAnswer(optionNumber) {
    const selectedOption = document.getElementById(`option${optionNumber}`);
    const feedbackElement = document.getElementById("feedback");

    if (selectedOption.dataset.correct === "true") {
        score++;
        feedbackElement.textContent = "✅ Correct! This word rhymes.";
        feedbackElement.style.color = "green";
    } else {
        feedbackElement.textContent = "❌ Oops! This word doesn't rhyme.";
        feedbackElement.style.color = "red";
    }

    document.getElementById("score").textContent = score;

    setTimeout(() => {
        feedbackElement.textContent = "";

        if (currentIndex < rhymingPairs.length - 1) {
            currentIndex++;
            loadQuestion();
        } else {
            alert(`🎉 Game Over! Your Score: ${score}/${rhymingPairs.length}`);
            resetGame();
        }
    }, 1000);
}

function resetGame() {
    currentIndex = 0;
    score = 0;
    document.getElementById("score").textContent = score;
    loadQuestion();
}

// Initialize game on page load
window.onload = loadQuestion;
