let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;
let lapCount = 0;

const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const lapList = document.getElementById("lapList");

function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  display.textContent = `${h} : ${m} : ${s}`;
}

function startTimer() {
  if (timer) return;
  timer = setInterval(() => {
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }
    updateDisplay();
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  timer = null;
}

function resetTimer() {
  pauseTimer();
  seconds = minutes = hours = 0;
  lapCount = 0;
  lapList.innerHTML = "";
  updateDisplay();
}

function recordLap() {
  if (!timer) return;
  lapCount++;
  const li = document.createElement("li");
  li.textContent = `Lap ${lapCount}: ${display.textContent}`;
  lapList.appendChild(li);
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", recordLap);
