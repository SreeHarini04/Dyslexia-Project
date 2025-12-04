let score = 0;
let timeLeft = 30;
let timer;
let num1, num2, correctAnswer;

function generateQuestion() {
    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;
    correctAnswer = num1 + num2;
    document.getElementById("question").textContent = `${num1} + ${num2} = ?`;
    document.getElementById("answer").value = "";
}

function checkAnswer() {
    const userAnswer = parseInt(document.getElementById("answer").value);
    if (userAnswer === correctAnswer) {
        score++;
        document.getElementById("score").textContent = score;
    }
    generateQuestion();
}

function startGame() {
    score = 0;
    timeLeft = 30;
    document.getElementById("score").textContent = score;
    document.getElementById("time").textContent = timeLeft;
    document.getElementById("restart").style.display = "none";
    
    generateQuestion();

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("time").textContent = timeLeft;
        if (timeLeft === 0) {
            clearInterval(timer);
            alert(`Time's up! Your score: ${score}`);
            document.getElementById("restart").style.display = "block";
        }
    }, 1000);
}

// Initialize game
window.onload = startGame;
