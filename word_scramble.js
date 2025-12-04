
        const words = [
            { word: "APPLE", hint: "A red or green fruit", image: "apple.jpeg" },
            { word: "HOUSE", hint: "A place where people live", image: "house.jpeg" },
            { word: "TRAIN", hint: "A vehicle that moves on tracks", image: "train.jpeg" },
            { word: "SCHOOL", hint: "A place where children learn", image: "school.jpeg" },
            { word: "PENCIL", hint: "Used for writing or drawing", image: "pencil.jpeg" },
            { word: "GIRAFFE", hint: "A tall animal with a long neck", image: "giraffe.jpeg" }
        ];

        let currentIndex = 0;
        let currentWord;
        let scrambled;
        const scrambledWordDiv = document.getElementById("scrambled-word");
        const dropArea = document.getElementById("drop-area");
        const message = document.getElementById("message");
        const wordImage = document.getElementById("word-image");
        const hintText = document.getElementById("hint");
        const nextButton = document.getElementById("next-btn");
        const correctSound = new Audio("/static/sounds/correct.mp3");
        const wrongSound = new Audio("/static/sounds/wrong.mp3");

        function shuffle(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
        }

        function loadGame(index) {
            scrambledWordDiv.innerHTML = "";
            dropArea.innerHTML = "";
            message.innerText = "";
            nextButton.disabled = true;

            currentWord = words[index];
            scrambled = shuffle(currentWord.word.split(""));

            wordImage.src = `/static/images/${currentWord.image}`;
            wordImage.alt = currentWord.word;
            hintText.innerText = currentWord.hint;

            scrambled.forEach(letter => {
                let letterDiv = document.createElement("div");
                letterDiv.className = "letter";
                letterDiv.innerText = letter;
                letterDiv.draggable = true;
                letterDiv.addEventListener("dragstart", dragStart);
                scrambledWordDiv.appendChild(letterDiv);
            });

            for (let i = 0; i < currentWord.word.length; i++) {
                let emptySlot = document.createElement("div");
                emptySlot.className = "drop-slot";
                emptySlot.dataset.index = i;
                emptySlot.addEventListener("dragover", dragOver);
                emptySlot.addEventListener("drop", drop);
                dropArea.appendChild(emptySlot);
            }

            updateProgress();
        }

        function dragStart(event) {
            event.dataTransfer.setData("text", event.target.innerText);
            event.target.classList.add("dragging");
        }

        function dragOver(event) {
            event.preventDefault();
            event.target.classList.add("highlight-drop");
        }

        function drop(event) {
            event.preventDefault();
            let letter = event.dataTransfer.getData("text");
            if (!event.target.innerText) {
                event.target.innerText = letter;
                document.querySelector(".dragging").remove();
                event.target.classList.remove("highlight-drop");
            }
            checkAnswer();
        }

        function checkAnswer() {
            let userAnswer = Array.from(dropArea.children)
                .map(div => div.innerText)
                .join("");

            if (userAnswer === currentWord.word) {
                message.innerText = "🎉 Correct! Well done!";
                message.style.color = "green";
                message.classList.add("correct-animation");
                correctSound.play();
                nextButton.disabled = false;
            } else {
                let filledSlots = Array.from(dropArea.children).filter(div => div.innerText).length;
                if (filledSlots === currentWord.word.length) {
                    message.innerText = "❌ Try again!";
                    message.style.color = "red";
                    message.classList.add("wrong-animation");
                    wrongSound.play();
                }
            }
        }

        function nextWord() {
            if (currentIndex < words.length - 1) {
                currentIndex++;
                loadGame(currentIndex);
            } else {
                message.innerText = "🎉 You've completed all words!";
                nextButton.disabled = true;
            }
        }

        function updateProgress() {
            let progress = ((currentIndex + 1) / words.length) * 100;
            document.getElementById("progress-bar").style.width = progress + "%";
        }

        loadGame(currentIndex);
    
