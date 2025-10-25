const setBtn = document.getElementById("setBtn");
const timersList = document.getElementById("timersList");
const noTimersMsg = document.getElementById("noTimersMsg");

setBtn.addEventListener("click", () => {
  const hours = parseInt(document.getElementById("hours").value) || 0;
  const minutes = parseInt(document.getElementById("minutes").value) || 0;
  const seconds = parseInt(document.getElementById("seconds").value) || 0;

  const totalSeconds = hours * 3600 + minutes * 60 + seconds;

  if (totalSeconds <= 0) {
    alert("Please enter a valid time!");
    return;
  }

  addTimer(totalSeconds);
});

function addTimer(timeInSeconds) {
  noTimersMsg.style.display = "none";

  const timerDiv = document.createElement("div");
  timerDiv.classList.add("timer", "running");

  const labelSpan = document.createElement("span");
  labelSpan.textContent = "Time Left: ";
  labelSpan.classList.add("timer-label");

  const timeDisplay = document.createElement("span");
  timeDisplay.textContent = formatTime(timeInSeconds);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  timerDiv.appendChild(labelSpan);
  timerDiv.appendChild(timeDisplay);
  timerDiv.appendChild(deleteBtn);
  timersList.appendChild(timerDiv);

  const interval = setInterval(() => {
    timeInSeconds--;
    if (timeInSeconds <= 0) {
      clearInterval(interval);
      timerDiv.classList.remove("running");
      timerDiv.classList.add("timer-ended");
      labelSpan.textContent = "";
      timeDisplay.textContent = "Timer Is Up !";
      deleteBtn.textContent = "Stop";
      deleteBtn.classList.remove("delete-btn");
      deleteBtn.classList.add("stop-btn");
      playSound();
    } else {
      timeDisplay.textContent = formatTime(timeInSeconds);
    }
  }, 1000);

  deleteBtn.addEventListener("click", () => {
    clearInterval(interval);
    timerDiv.remove();
    if (timersList.children.length === 1) {
      noTimersMsg.style.display = "block";
    }
  });
}

function formatTime(seconds) {
  const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${hrs} : ${mins} : ${secs}`;
}

