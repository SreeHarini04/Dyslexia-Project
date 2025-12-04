const wordList = [
    { word: "Magic", clue: "It's something a wizard uses! ✨" },
    { word: "Ocean", clue: "It's deep, blue, and full of fish! 🌊" },
    { word: "Puzzle", clue: "You solve it piece by piece! 🧩" },
    { word: "Rocket", clue: "It blasts off into space! 🚀" },
    { word: "Shadow", clue: "It follows you everywhere on a sunny day! ☀️" }
];

let currentIndex = 0;
let score = 0;

function loadQuestion() {
    const clueElement = document.getElementById("clue");
    clueElement.innerText = wordList[currentIndex].clue;
    document.getElementById("userInput").value = "";
    document.getElementById("feedback").innerText = "";
}

function checkWord() {
    const userGuess = document.getElementById("userInput").value.trim().toLowerCase();
    const correctWord = wordList[currentIndex].word.toLowerCase();

    if (userGuess === correctWord) {
        score++;
        document.getElementById("feedback").innerText = "✅ Correct! You're a great detective!";
    } else {
        document.getElementById("feedback").innerText = "❌ Try again, detective!";
        return;
    }

    document.getElementById("score").innerText = score;

    setTimeout(() => {
        if (currentIndex < wordList.length - 1) {
            currentIndex++;
            loadQuestion();
        } else {
            alert(`Game Over! Your Score: ${score}/${wordList.length}`);
            document.getElementById("restart").style.display = "block";
        }
    }, 1000);
}

function restartGame() {
    currentIndex = 0;
    score = 0;
    document.getElementById("score").innerText = score;
    document.getElementById("restart").style.display = "none";
    loadQuestion();
}

// Initialize game
window.onload = loadQuestion;
