let score = 0;
let time = 5;
let gameRunning = false;

const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const clickBtn = document.getElementById("clickBtn");
const startBtn = document.getElementById("startBtn");

// กดปุ่ม
clickBtn.addEventListener("click", () => {
    if (gameRunning) {
        score++;
        scoreDisplay.textContent = score;
    }
});

// เริ่มเกม
startBtn.addEventListener("click", () => {
    score = 0;
    time = 5;
    gameRunning = true;

    scoreDisplay.textContent = score;
    timeDisplay.textContent = time;

    let timer = setInterval(() => {
        time--;
        timeDisplay.textContent = time;

        if (time <= 0) {
            clearInterval(timer);
            gameRunning = false;
            alert("หมดเวลา! คะแนนของคุณคือ: " + score);
        }
    }, 1000);
});