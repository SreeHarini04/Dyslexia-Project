const words = ["APPLE", "BALL", "DOG", "FISH", "TREE"];
const gridSize = 8;
let grid = [];
let selectedCells = [];
let foundWords = new Set();
let selecting = false;

// 🎵 Play Sound When Word is Found
function playSound(word) {
    let speech = new SpeechSynthesisUtterance(word);
    speech.lang = "en-US";
    speechSynthesis.speak(speech);
}

// 🏗️ Create Grid UI
function createGrid() {
    grid = Array.from({ length: gridSize }, () => Array(gridSize).fill(""));
    document.getElementById("grid").innerHTML = "";
    document.getElementById("word-list").innerText = "Words to find: " + words.join(", ");
    foundWords.clear();

    const gridDiv = document.getElementById("grid");
    gridDiv.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;

    for (let r = 0; r < gridSize; r++) {
        for (let c = 0; c < gridSize; c++) {
            let cell = document.createElement("div");
            cell.classList.add("cell");
            cell.dataset.row = r;
            cell.dataset.col = c;
            cell.addEventListener("mousedown", startSelection);
            cell.addEventListener("mouseover", selectCell);
            cell.addEventListener("mouseup", checkWord);
            gridDiv.appendChild(cell);
        }
    }
}

// 📌 Place Words Randomly
function placeWords() {
    words.forEach(word => {
        let placed = false;
        let attempts = 0;

        while (!placed && attempts < 100) {
            let row = Math.floor(Math.random() * gridSize);
            let col = Math.floor(Math.random() * gridSize);
            let direction = Math.floor(Math.random() * 2); // 0 = horizontal, 1 = vertical

            if (direction === 0 && col + word.length <= gridSize) {
                if (grid[row].slice(col, col + word.length).every(cell => cell === "")) {
                    word.split("").forEach((letter, index) => (grid[row][col + index] = letter));
                    placed = true;
                }
            } else if (direction === 1 && row + word.length <= gridSize) {
                if (grid.slice(row, row + word.length).every(rowArr => rowArr[col] === "")) {
                    word.split("").forEach((letter, index) => (grid[row + index][col] = letter));
                    placed = true;
                }
            }

            attempts++;
        }
    });

    // Fill empty spaces with random letters
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    grid.forEach(row => row.forEach((_, i) => (row[i] = row[i] || letters[Math.floor(Math.random() * letters.length)])));

    updateGridDisplay();
}

// 🎨 Update Grid Display
function updateGridDisplay() {
    const cells = document.querySelectorAll(".cell");
    let index = 0;
    grid.forEach(row => row.forEach(letter => (cells[index++].innerText = letter)));
}

// 🖱️ Handle Cell Selection
function startSelection(event) {
    selecting = true;
    selectedCells = [event.target];
    event.target.classList.add("selected");
}

// 📌 Handle Dragging Selection
function selectCell(event) {
    if (!selecting) return;

    let lastCell = selectedCells[selectedCells.length - 1];
    let row = parseInt(event.target.dataset.row);
    let col = parseInt(event.target.dataset.col);
    let lastRow = parseInt(lastCell.dataset.row);
    let lastCol = parseInt(lastCell.dataset.col);

    if (Math.abs(row - lastRow) <= 1 && Math.abs(col - lastCol) <= 1) {
        if (!selectedCells.includes(event.target)) {
            selectedCells.push(event.target);
            event.target.classList.add("selected");
        }
    }
}

// ✅ Check if Word is Found
function checkWord() {
    selecting = false;
    let word = selectedCells.map(cell => cell.innerText).join("");

    if (words.includes(word)) {
        selectedCells.forEach(cell => cell.classList.replace("selected", "found"));
        foundWords.add(word);
        playSound(word);
        document.getElementById("message").innerText = `🎉 Found: ${word}`;
    } else {
        selectedCells.forEach(cell => cell.classList.remove("selected"));
    }

    selectedCells = [];

    if (foundWords.size === words.length) {
        document.getElementById("message").innerText = "🏆 Congratulations! You found all words!";
    }
}

// 🔄 Restart Game
document.getElementById("restart-btn").addEventListener("click", () => {
    document.getElementById("message").innerText = "";
    createGrid();
    placeWords();
});

// 🎮 Start Game
createGrid();
placeWords();
