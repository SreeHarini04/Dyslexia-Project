const storyElement = document.getElementById("story");
const choicesContainer = document.getElementById("choices");
const restartButton = document.getElementById("restart");

// Define the story structure
const story = {
    start: {
        text: "You find a mysterious book in your room. What do you do?",
        choices: [
            { text: "Open it", next: "open_book" },
            { text: "Ignore it", next: "ignore_book" }
        ]
    },
    open_book: {
        text: "The book glows and pulls you into a magical world! You see a castle and a forest.",
        choices: [
            { text: "Go to the castle", next: "castle" },
            { text: "Enter the forest", next: "forest" }
        ]
    },
    ignore_book: {
        text: "You ignore the book, but it starts shaking! Do you run away or touch it?",
        choices: [
            { text: "Run away", next: "run_away" },
            { text: "Touch it", next: "touch_book" }
        ]
    },
    castle: {
        text: "You arrive at a grand castle. The gates are locked. Do you knock or look for another way in?",
        choices: [
            { text: "Knock on the gate", next: "knock" },
            { text: "Climb the wall", next: "climb" }
        ]
    },
    forest: {
        text: "The forest is full of glowing trees. Suddenly, a talking fox appears. Do you follow it?",
        choices: [
            { text: "Follow the fox", next: "follow_fox" },
            { text: "Ignore the fox", next: "ignore_fox" }
        ]
    },
    run_away: {
        text: "You run away, but the book flies after you! It opens by itself, and you disappear...",
        choices: []
    },
    touch_book: {
        text: "The book transports you to a new world! A friendly wizard greets you.",
        choices: []
    },
    knock: {
        text: "A guard opens the door and invites you in. You are now in the royal court!",
        choices: []
    },
    climb: {
        text: "You climb over the wall and fall into a royal garden. A princess sees you!",
        choices: []
    },
    follow_fox: {
        text: "The fox leads you to a hidden treasure! You are now rich!",
        choices: []
    },
    ignore_fox: {
        text: "You ignore the fox and get lost. A kind fairy helps you find your way home.",
        choices: []
    }
};

// Function to update the story
function updateStory(storyPart) {
    storyElement.innerText = story[storyPart].text;
    choicesContainer.innerHTML = "";

    if (story[storyPart].choices.length === 0) {
        restartButton.style.display = "block";
        return;
    }

    restartButton.style.display = "none";

    story[storyPart].choices.forEach(choice => {
        const button = document.createElement("button");
        button.innerText = choice.text;
        button.onclick = () => updateStory(choice.next);
        choicesContainer.appendChild(button);
    });
}

// Restart the game
function restartGame() {
    updateStory("start");
}

// Initialize the game
updateStory("start");
