//  let gameseq=[];
//  let userseq=[];

//  let started=false;
//  let level=0;

// document.addEventListener("keypress" ,function(){
//     if(started=false){
//         console.log("game is started");
//         started=true;
//     }
 
// })


// function btnpress(){
//     console.log("btn was pressed");
// }

// let allBtns=document.querySelectorAll(".btn");
// for(btn of allBtns){
//     btn.addEventListener("click",btnpress);
// }



let gameSeq = [];
let userSeq = [];
let started = false;
let level = 0;
let score = 0;
let highScore = 0;

const btns = ["red", "yellow", "green", "purple"];

const h2 = document.querySelector("h2");

// Start the game
document.addEventListener("keypress", function () {
    if (!started) {
        started = true;
        level = 0;
        score = 0;
        gameSeq = [];
        userSeq = [];
        h2.innerText = "Game Started!";
        setTimeout(nextStep, 800);
    }
});

// Game sequence step
function nextStep() {
    userSeq = [];
    level++;
    score = level - 1;
    h2.innerText = `Level ${level}`;
    h2.style.color = "#333";

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    gameSeq.push(randColor);

    let btn = document.querySelector(`.${randColor}`);
    flashBtn(btn);
}

// Flash animation
function flashBtn(btn) {
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 200);
}

// User button click
function btnPress() {
    if (!started) return;

    let clickedColor = this.classList[1];
    userSeq.push(clickedColor);
    flashBtn(this);

    checkAnswer(userSeq.length - 1);
}

// Answer check
function checkAnswer(currentIndex) {
    if (userSeq[currentIndex] === gameSeq[currentIndex]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(nextStep, 800);
        }
    } else {
        gameOver();
    }
}

// Game Over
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

    started = false;
    gameSeq = [];
    userSeq = [];
}

// Event listeners for color buttons
const allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}
