const timer = document.querySelector(".pomodoro__timer");
const optionButtons = document.querySelectorAll(".pomodoro__options button");
const start = document.querySelector(".pomodoro__start");
let currentIntervalId = null; // Store the ID for clearing the interval
let minutes = 25;
let seconds = 0;

function changeContent(e) {
  currentIntervalId ? clearInterval(currentIntervalId) : null;
  const newMin = parseInt(this.dataset.time);
  minutes = newMin;
  seconds = 0;
  updateDisplay(minutes, seconds);
}

function startTimer(startMin, startSec = 0) {
  minutes = startMin;
  seconds = startSec;
  if (currentIntervalId) {
    clearInterval(currentIntervalId);
  }
  currentIntervalId = setInterval(() => {
    if (minutes === 0 && seconds === 0) {
      clearInterval(currentIntervalId);
      currentIntervalId = null;
      return;
    }
    if (seconds === 0) {
      minutes--;
      seconds = 59;
    } else {
      seconds--;
    }
    updateDisplay(minutes, seconds);
    timer.animate([{ scale: 0 }, { scale: 1 }], {
      duration: 1000,
      fill: "forwards",
      pseudoElement: "::after",
    });
  }, 1000);
}
function updateDisplay(minutes = 0, seconds = 0) {
  const displayMin = String(minutes).padStart(2, "0");
  const displaySec = String(seconds).padStart(2, "0");

  timer.textContent = `${displayMin} : ${displaySec}`;
}
function countDown() {
  startTimer(minutes, seconds);
}
function pause(e) {
  if (currentIntervalId) {
    clearInterval(currentIntervalId);
  }
  const temp = e.target.textContent.split(":");
  const min = parseInt(temp[0]);
  const sec = parseInt(temp[1]);
  minutes = min;
  seconds = sec;
}
optionButtons.forEach((button) =>
  button.addEventListener("click", changeContent)
);
start.addEventListener("click", countDown);
timer.addEventListener("click", pause);
console.log({ out: "out", minutes, seconds });
