const overlay = document.getElementById("gameOverlay");
const gameContent = document.getElementById("gameContent");

let gameTimer;
let memorySequence = [];
let memoryLevel = 1;
let numberAnswer = 0;

// Open a game

function startGame(game) {
    clearInterval(gameTimer);
    clearTimeout(gameTimer);

    overlay.classList.add("active");

    if (game === "memory") {
        showMemoryGame();
    } else if (game === "typing") {
        showTypingGame();
    } else if (game === "number") {
        showNumberGame();
    }
}

// Close game

function closeGame() {
    clearInterval(gameTimer);
    clearTimeout(gameTimer);
    overlay.classList.remove("active");
}

// MEMORY TEST

function showMemoryGame() {
    memoryLevel = 1;
    memorySequence = [];

    gameContent.innerHTML = `
        <h2>Memory Test</h2>
        <p>Remember the sequence and enter it correctly.</p>
        <div class="memory-display" id="memoryDisplay">Ready?</div>
        <div id="memoryInputArea"></div>
        <div class="game-message" id="gameMessage"></div>
        <button class="game-action" onclick="nextMemoryLevel()">
            Start Game
        </button>
    `;
}

function nextMemoryLevel() {
    memorySequence = [];

    for (let i = 0; i < memoryLevel + 2; i++) {
        memorySequence.push(Math.floor(Math.random() * 9) + 1);
    }

    const display = document.getElementById("memoryDisplay");
    const inputArea = document.getElementById("memoryInputArea");
    const message = document.getElementById("gameMessage");

    inputArea.innerHTML = "";
    message.textContent = "Watch carefully!";

    let index = 0;

    display.textContent = "Get ready!";

    clearInterval(gameTimer);

    gameTimer = setInterval(() => {
        if (index < memorySequence.length) {
            display.textContent = memorySequence[index];
            index++;
        } else {
            clearInterval(gameTimer);

            display.textContent = "Your turn!";

            inputArea.innerHTML = `
                <input
                    class="game-input"
                    id="memoryAnswer"
                    type="text"
                    inputmode="numeric"
                    placeholder="Enter the sequence"
                    autocomplete="off"
                >
                <button class="game-action" onclick="checkMemory()">
                    Submit
                </button>
            `;

            document.getElementById("memoryAnswer").focus();
        }
    }, 1000);
}

function checkMemory() {
    const answer = document.getElementById("memoryAnswer").value.trim();
    const correct = memorySequence.join("");
    const message = document.getElementById("gameMessage");

    if (answer === correct) {
        memoryLevel++;

        message.textContent = "Correct! Next level unlocked.";
        message.style.color = "#55d98b";

        document.getElementById("memoryInputArea").innerHTML = `
            <button class="game-action" onclick="nextMemoryLevel()">
                Next Level
            </button>
        `;
    } else {
        message.textContent = "Not quite! The correct answer was " + correct;
        message.style.color = "#ff7373";

        document.getElementById("memoryInputArea").innerHTML = `
            <button class="game-action" onclick="showMemoryGame()">
                Try Again
            </button>
        `;
    }
}

// TYPING CHALLENGE

const typingSentences = [
    "Practice makes progress every day.",
    "Great ideas begin with curiosity.",
    "Challenge yourself and learn something new.",
    "Keep thinking and never stop exploring.",
    "Technology makes the world more connected."
];

function showTypingGame() {
    let sentence = typingSentences[
        Math.floor(Math.random() * typingSentences.length)
    ];

    gameContent.innerHTML = `
        <h2>Typing Challenge</h2>
        <p>Type the sentence below as quickly as possible.</p>

        <div class="number-display" id="typingTimer">30</div>

        <p id="typingSentence" style="color:white;">
            ${sentence}
        </p>

        <input
            class="game-input"
            id="typingInput"
            type="text"
            placeholder="Start typing here..."
            autocomplete="off"
        >

        <div class="game-message" id="typingMessage">
            Time: 30 seconds
        </div>

        <button class="game-action" onclick="startTyping()">
            Start Typing
        </button>
    `;
}

function startTyping() {
    const input = document.getElementById("typingInput");
    const timer = document.getElementById("typingTimer");
    const message = document.getElementById("typingMessage");
    const sentence = document.getElementById("typingSentence").textContent.trim();

    input.disabled = false;
    input.value = "";
    input.focus();

    let timeLeft = 30;
    let started = true;

    clearInterval(gameTimer);

    timer.textContent = timeLeft;
    message.textContent = "Start typing!";

    input.oninput = function () {
        if (!started) return;

        if (input.value.trim() === sentence) {
            started = false;
            clearInterval(gameTimer);

            const words = sentence.split(/\s+/).length;
            const wpm = Math.round(words / ((30 - timeLeft) / 60 || 1));

            timer.textContent = "Done!";
            message.textContent = "Completed! Your typing speed: " + wpm + " WPM";
            input.disabled = true;
        }
    };

    gameTimer = setInterval(() => {
        timeLeft--;
        timer.textContent = timeLeft;

        if (timeLeft <= 0) {
            started = false;
            clearInterval(gameTimer);

            input.disabled = true;
            message.textContent = "Time's up! Try again.";
        }
    }, 1000);
}

// NUMBER CHALLENGE

function showNumberGame() {
    gameContent.innerHTML = `
        <h2>Number Challenge</h2>
        <p>Solve the question correctly!</p>

        <div class="number-display" id="numberQuestion">?</div>

        <input
            class="game-input"
            id="numberInput"
            type="number"
            placeholder="Enter your answer"
        >

        <div class="game-message" id="numberMessage"></div>

        <button class="game-action" onclick="checkNumber()">
            Submit Answer
        </button>

        <button class="game-action" onclick="showNumberGame()">
            New Question
        </button>
    `;

    generateNumberQuestion();
}

function generateNumberQuestion() {
    const a = Math.floor(Math.random() * 20) + 1;
    const b = Math.floor(Math.random() * 20) + 1;

    const operations = ["+", "-", "×"];
    const operation = operations[
        Math.floor(Math.random() * operations.length)
    ];

    if (operation === "+") {
        numberAnswer = a + b;
    } else if (operation === "-") {
        numberAnswer = a - b;
    } else {
        numberAnswer = a * b;
    }

    document.getElementById("numberQuestion").textContent =
        `${a} ${operation} ${b} = ?`;
}

function checkNumber() {
    const input = document.getElementById("numberInput");
    const message = document.getElementById("numberMessage");

    if (input.value.trim() === "") {
        message.textContent = "Enter an answer first!";
        message.style.color = "#ff7373";
        return;
    }

    const answer = Number(input.value);

    if (answer === numberAnswer) {
        message.textContent = "Correct! Excellent work.";
        message.style.color = "#55d98b";
    } else {
        message.textContent = "Incorrect. Try another question!";
        message.style.color = "#ff7373";
    }
}

// Close the game when clicking outside the game window

overlay.addEventListener("click", function (event) {
    if (event.target === overlay) {
        closeGame();
    }
});

// Close the game using Escape

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeGame();
    }
});
