const sentences = [
    "The sun is shining bright",
    "I love eating ice cream",
    "My cat sleeps all day",
    "Birds fly high in the sky",
    "Reading books is fun"
];

let currentSentenceIndex = 0;
let words = [];

const wordBank = document.getElementById("word-bank");
const dropArea = document.getElementById("drop-area");
const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");
const message = document.getElementById("message");

const correctSound = document.getElementById("correct-sound");
const wrongSound = document.getElementById("wrong-sound");

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function loadSentence() {
    wordBank.innerHTML = "";
    dropArea.innerHTML = "";
    message.innerText = "";
    checkBtn.disabled = true;
    nextBtn.style.display = "none";

    words = sentences[currentSentenceIndex].split(" ");
    let shuffledWords = shuffle([...words]);

    shuffledWords.forEach(word => {
        let wordElement = document.createElement("div");
        wordElement.classList.add("word");
        wordElement.innerText = word;
        wordElement.draggable = true;
        wordElement.addEventListener("dragstart", dragStart);
        wordBank.appendChild(wordElement);
    });
}

function dragStart(event) {
    event.dataTransfer.setData("text", event.target.innerText);
}

dropArea.addEventListener("dragover", event => {
    event.preventDefault();
});

dropArea.addEventListener("drop", event => {
    event.preventDefault();
    let draggedWord = event.dataTransfer.getData("text");
    
    let wordElement = document.createElement("div");
    wordElement.classList.add("word");
    wordElement.innerText = draggedWord;
    wordElement.draggable = true;
    wordElement.addEventListener("dragstart", dragStart);

    dropArea.appendChild(wordElement);

    let remainingWords = wordBank.querySelectorAll(".word");
    remainingWords.forEach(word => {
        if (word.innerText === draggedWord) {
            word.remove();
        }
    });

    checkBtn.disabled = dropArea.children.length !== words.length;
});

checkBtn.addEventListener("click", () => {
    let formedSentence = Array.from(dropArea.children).map(word => word.innerText).join(" ");

    if (formedSentence === sentences[currentSentenceIndex]) {
        message.innerText = "✅ Correct! Great job!";
        message.style.color = "green";
        dropArea.classList.add("correct");
        correctSound.play();
        nextBtn.style.display = "block";
    } else {
        message.innerText = "❌ Oops! Try again.";
        message.style.color = "red";
        dropArea.classList.add("incorrect");
        wrongSound.play();
        setTimeout(() => dropArea.classList.remove("incorrect"), 1000);
    }
});

nextBtn.addEventListener("click", () => {
    currentSentenceIndex = (currentSentenceIndex + 1) % sentences.length;
    loadSentence();
});

loadSentence();
