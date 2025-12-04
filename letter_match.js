const wordsList = [
    { letter: "A", word: "Apple" },
    { letter: "B", word: "Ball" },
    { letter: "C", word: "Cat" },
    { letter: "D", word: "Dog" },
    { letter: "E", word: "Elephant" }
];

let shuffledLetters, shuffledWords;
const lettersDiv = document.getElementById("letters");
const wordsDiv = document.getElementById("words");
const message = document.getElementById("message");

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function createGame() {
    lettersDiv.innerHTML = "";
    wordsDiv.innerHTML = "";
    message.innerText = "";

    shuffledLetters = shuffle([...wordsList]);
    shuffledWords = shuffle([...wordsList]);

    shuffledLetters.forEach(item => {
        const letterDiv = document.createElement("div");
        letterDiv.className = "letter";
        letterDiv.innerText = item.letter;
        letterDiv.draggable = true;
        letterDiv.addEventListener("dragstart", dragStart);
        lettersDiv.appendChild(letterDiv);
    });

    shuffledWords.forEach(item => {
        const wordDiv = document.createElement("div");
        wordDiv.className = "word-slot";
        wordDiv.dataset.letter = item.letter;
        wordDiv.innerText = item.word;
        wordDiv.addEventListener("dragover", dragOver);
        wordDiv.addEventListener("drop", drop);
        wordsDiv.appendChild(wordDiv);
    });
}

function dragStart(event) {
    event.dataTransfer.setData("text", event.target.innerText);
}

function dragOver(event) {
    event.preventDefault();
}

function drop(event) {
    event.preventDefault();
    let droppedLetter = event.dataTransfer.getData("text");

    if (event.target.dataset.letter === droppedLetter && event.target.innerText !== droppedLetter) {
        event.target.innerText = droppedLetter + " - " + event.target.innerText;
        event.target.classList.add("filled");
        checkWin();
    }
}

function checkWin() {
    const filledSlots = document.querySelectorAll(".word-slot.filled");
    if (filledSlots.length === wordsList.length) {
        message.innerText = "🎉 Well done!";
        message.style.color = "green";
        
    }
}

function resetGame() {
    createGame();
}

// Start the game
createGame();
