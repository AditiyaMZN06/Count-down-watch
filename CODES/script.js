let countdownElement = document.getElementById('countdown');
let startButton = document.getElementById('startButton');
let resetButton = document.getElementById('resetButton');
let popupModal = document.getElementById('popupModal');
let closeModal = document.getElementById('closeModal');

let timeLeft = 60;
let timerInterval = null;

// Load alarm sound
let alarmSound = new Audio('alarm.mp3'); // Put alarm.mp3 in the same folder

function updateDisplay() {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;
  countdownElement.textContent =
    `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  if (timeLeft <= 10) {
    countdownElement.classList.add("last-seconds");
  } else {
    countdownElement.classList.remove("last-seconds");
  }
}

startButton.addEventListener('click', function () {
  if (timerInterval === null) {
    timerInterval = setInterval(function () {
      if (timeLeft > 0) {
        timeLeft--;
        updateDisplay();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;

        // Show modal and play sound
        popupModal.style.display = "flex";
        alarmSound.play();
      }
    }, 1000);
  }
});

resetButton.addEventListener('click', function () {
  clearInterval(timerInterval);
  timerInterval = null;
  timeLeft = 60;
  updateDisplay();
});

closeModal.addEventListener('click', function () {
  popupModal.style.display = "none";
  alarmSound.pause();
  alarmSound.currentTime = 0;
});

updateDisplay();
