document.addEventListener("DOMContentLoaded", () => {
    const letters = document.querySelectorAll(".letter");
    const dropZones = document.querySelectorAll(".drop-zone");
    const message = document.getElementById("message");
    const correctSound = document.getElementById("correct-sound");
    const wrongSound = document.getElementById("wrong-sound");

    letters.forEach(letter => {
        letter.addEventListener("dragstart", dragStart);
        letter.addEventListener("click", playLetterSound);
    });

    dropZones.forEach(zone => {
        zone.addEventListener("dragover", allowDrop);
        zone.addEventListener("drop", drop);
    });

    function dragStart(event) {
        event.dataTransfer.setData("text", event.target.dataset.letter);
    }

    function allowDrop(event) {
        event.preventDefault();
    }

    function drop(event) {
        event.preventDefault();
        let draggedLetter = event.dataTransfer.getData("text");
        let targetLetter = event.target.closest(".drop-zone").dataset.letter;

        if (draggedLetter === targetLetter) {
            event.target.closest(".drop-zone").classList.add("correct");
            event.target.closest(".drop-zone").classList.remove("wrong");
            correctSound.play();
            message.innerText = "✅ Correct!";
        } else {
            event.target.closest(".drop-zone").classList.add("wrong");
            event.target.closest(".drop-zone").classList.remove("correct");
            wrongSound.play();
            message.innerText = "❌ Try again!";
        }
    }

    function playLetterSound(event) {
        let letter = event.target.dataset.letter;
        let speech = new SpeechSynthesisUtterance(letter);
        speech.lang = "en-US";
        speechSynthesis.speak(speech);
    }
});
