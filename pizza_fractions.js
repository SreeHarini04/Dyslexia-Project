const pizzas = [
    { img: "pizza_1-2.png", fraction: "1/2", options: ["1/2", "1/3", "1/4"] },
    { img: "pizza_1-3.png", fraction: "1/3", options: ["1/4", "1/2", "1/3"] },
    { img: "pizza_1-4.png", fraction: "1/4", options: ["1/3", "1/4", "1/2"] },
    { img: "pizza_3-4.png", fraction: "3/4", options: ["3/4", "2/3", "1/2"] }
];

let currentIndex = 0;
let score = 0;

function loadQuestion() {
    const pizzaImage = document.getElementById("pizza-image");
    const option1 = document.getElementById("option1");
    const option2 = document.getElementById("option2");
    const option3 = document.getElementById("option3");

    const currentPizza = pizzas[currentIndex];

    pizzaImage.src = `images/${currentPizza.img}`; // Ensure images are in an 'images' folder

    const shuffledOptions = [...currentPizza.options].sort(() => Math.random() - 0.5);

    option1.textContent = shuffledOptions[0];
    option2.textContent = shuffledOptions[1];
    option3.textContent = shuffledOptions[2];

    option1.dataset.correct = shuffledOptions[0] === currentPizza.fraction ? "true" : "false";
    option2.dataset.correct = shuffledOptions[1] === currentPizza.fraction ? "true" : "false";
    option3.dataset.correct = shuffledOptions[2] === currentPizza.fraction ? "true" : "false";
}

function checkAnswer(optionNumber) {
    const selectedOption = document.getElementById(`option${optionNumber}`);

    if (selectedOption.dataset.correct === "true") {
        score++;
        document.getElementById("feedback").textContent = "✅ Correct!";
    } else {
        document.getElementById("feedback").textContent = "❌ Oops! Try again.";
    }

    document.getElementById("score").textContent = score;

    setTimeout(() => {
        document.getElementById("feedback").textContent = "";

        if (currentIndex < pizzas.length - 1) {
            currentIndex++;
            loadQuestion();
        } else {
            alert(`Game Over! Your Score: ${score}/${pizzas.length}`);
            currentIndex = 0;
            score = 0;
            loadQuestion();
        }
    }, 1000);
}

function startGame() {
    score = 0;
    currentIndex = 0;
    document.getElementById("score").textContent = score;
    document.getElementById("restart").style.display = "none";
    
    loadQuestion();
}

// Initialize game on page load
window.onload = startGame;
