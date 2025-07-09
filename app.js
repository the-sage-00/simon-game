// --- Simon Game Modernized ---
let gameSeq = [];
let userSeq = [];
let started = false;
let level = 0;
let score = 0;
let highScore = 0;
let discoMode = false;

const btns = ["red", "yellow", "green", "purple"];

const h2 = document.getElementById("game-status");
const scoreSpan = document.getElementById("score");
const highScoreSpan = document.getElementById("high-score");
const startBtn = document.getElementById("start-btn");
const discoBtn = document.getElementById("disco-btn");
const allBtns = document.querySelectorAll(".btn");

// --- Sound Effects ---
const sounds = {
    red: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound1.mp3"),
    yellow: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound2.mp3"),
    green: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound3.mp3"),
    purple: new Audio("https://s3.amazonaws.com/freecodecamp/simonSound4.mp3"),
    wrong: new Audio("https://cdn.pixabay.com/audio/2022/03/15/audio_115b9b7b3b.mp3"),
    disco: new Audio("https://cdn.pixabay.com/audio/2022/10/16/audio_12b6b7e7b2.mp3")
};

// --- Start/Restart Game ---
function startGame() {
    started = true;
    level = 0;
    score = 0;
    gameSeq = [];
    userSeq = [];
    updateScore();
    h2.innerText = "Game Started!";
    h2.style.color = "#333";
    setTimeout(nextStep, 800);
}

// Keyboard or button start
startBtn.addEventListener("click", startGame);
document.addEventListener("keypress", function (e) {
    if (!started && !e.repeat) {
        startGame();
    }
});

discoBtn.addEventListener("click", function () {
    discoMode = !discoMode;
    document.body.classList.toggle("disco", discoMode);
    allBtns.forEach(btn => btn.classList.toggle("disco", discoMode));
    if (discoMode) {
        h2.innerText = "🪩 Disco Mode!";
        sounds.disco.currentTime = 0;
        sounds.disco.play();
    } else {
        h2.innerText = started ? `Level ${level}` : "Disco Mode Off";
    }
});

// --- Game sequence step ---
function nextStep() {
    userSeq = [];
    level++;
    score = level - 1;
    updateScore();
    h2.innerText = `Level ${level}`;
    h2.style.color = "#333";

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    gameSeq.push(randColor);

    let btn = document.querySelector(`.${randColor}`);
    setTimeout(() => flashBtn(btn, randColor), 300);
}

// --- Flash animation and sound ---
function flashBtn(btn, color) {
    btn.classList.add("flash");
    if (color && sounds[color]) {
        sounds[color].currentTime = 0;
        sounds[color].play();
    }
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 200);
}

// --- User button click ---
function btnPress() {
    if (!started) return;
    let clickedColor = this.classList[1];
    userSeq.push(clickedColor);
    flashBtn(this, clickedColor);
    checkAnswer(userSeq.length - 1);
}

// --- Answer check ---
function checkAnswer(currentIndex) {
    if (userSeq[currentIndex] === gameSeq[currentIndex]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(nextStep, 800);
        }
    } else {
        gameOver();
    }
}

// --- Game Over ---
function gameOver() {
    document.body.classList.add("game-over");
    setTimeout(() => {
        document.body.classList.remove("game-over");
    }, 300);

    h2.style.color = "red";
    h2.innerHTML = `😞 Game Over! <br> Score: <strong>${score}</strong><br>`;

    if (score > highScore) {
        highScore = score;
        h2.innerHTML += `🎉 New High Score! <strong>${highScore}</strong>`;
    } else {
        h2.innerHTML += `High Score: ${highScore}`;
    }
    updateScore();
    started = false;
    gameSeq = [];
    userSeq = [];
    if (sounds.wrong) {
        sounds.wrong.currentTime = 0;
        sounds.wrong.play();
    }
}

// --- Update Scoreboard ---
function updateScore() {
    scoreSpan.textContent = `Score: ${score}`;
    highScoreSpan.textContent = `High Score: ${highScore}`;
}

// --- Event listeners for color buttons ---
allBtns.forEach(btn => btn.addEventListener("click", btnPress));

// --- Mobile: Prevent double tap zoom ---
document.addEventListener('touchstart', function(e) {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
}, { passive: false });
