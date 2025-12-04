const wordsAndImages = [
    { word: "APPLE", img: "apple.jpeg" },
    { word: "BALL", img: "ball.jpeg" },
    { word: "CAT", img: "cat.jpeg" },
    { word: "DOG", img: "dog.jpeg" },
    { word: "FISH", img: "fish.jpeg" }
];

let flippedCards = [];
let matchedPairs = 0;

document.addEventListener("DOMContentLoaded", () => {
    createGame();
});

function createGame() {
    const gameBoard = document.getElementById("game-board");
    const message = document.getElementById("message");
    
    gameBoard.innerHTML = "";
    message.innerText = "";
    matchedPairs = 0;
    flippedCards = [];
    
    let cards = [];
    wordsAndImages.forEach(item => {
        cards.push({ type: "word", value: item.word, word: item.word });
        cards.push({ type: "image", value: item.img, word: item.word });
    });

    cards = shuffle(cards);

    cards.forEach(card => {
        let cardDiv = document.createElement("div");
        cardDiv.className = "card";
        cardDiv.dataset.type = card.type;
        cardDiv.dataset.word = card.word; // Use the word for matching

        let cardInner = document.createElement("div");
        cardInner.className = "card-inner";

        let front = document.createElement("div");
        front.className = "front";
        front.innerText = "?"; // Initially hidden

        let back = document.createElement("div");
        back.className = "back";
        
        if (card.type === "word") {
            back.innerText = card.value; // Show word
        } else {
            let img = document.createElement("img");
            img.src = `/static/images/${card.value}`;
            img.alt = card.word;
            img.style.width = "100px";
            img.style.height = "100px";
            back.appendChild(img); // Show image
        }

        cardInner.appendChild(front);
        cardInner.appendChild(back);
        cardDiv.appendChild(cardInner);
        cardDiv.addEventListener("click", () => flipCard(cardDiv));

        gameBoard.appendChild(cardDiv);
    });
}

function flipCard(card) {
    if (flippedCards.length === 2 || card.classList.contains("flipped") || card.classList.contains("matched")) return;

    card.classList.add("flipped");
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        setTimeout(checkMatch, 800);
    }
}

function checkMatch() {
    let [card1, card2] = flippedCards;

    if (card1.dataset.word === card2.dataset.word) { // Compare words, not filenames
        matchedPairs++;
        card1.classList.add("matched");
        card2.classList.add("matched");

        // Remove event listener so they stay flipped
        card1.removeEventListener("click", () => flipCard(card1));
        card2.removeEventListener("click", () => flipCard(card2));

        flippedCards = [];

        if (matchedPairs === wordsAndImages.length) {
            document.getElementById("message").innerText = "🎉 You won! All pairs matched!";
            confettiEffect();
        }
    } else {
        setTimeout(() => {
            card1.classList.remove("flipped");
            card2.classList.remove("flipped");
            flippedCards = [];
        }, 800);
    }
}

function restartGame() {
    createGame();
}

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function confettiEffect() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}
