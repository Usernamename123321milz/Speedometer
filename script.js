let currentSpeed = 0;
let sessionHigh = 0;
let allTimeHigh = localStorage.getItem("allTimeHigh") || 0;
let lastHighTime = Date.now();
let audioUnlocked = false;

const currentSpeedEl = document.getElementById("currentSpeed");
const sessionHighEl = document.getElementById("sessionHigh");
const allTimeHighEl = document.getElementById("allTimeHigh");
const startButton = document.getElementById("startButton");
const startScreen = document.getElementById("startScreen");
const mainApp = document.getElementById("mainApp");

allTimeHighEl.textContent = Math.floor(allTimeHigh) + " MPH";

function unlockAudio() {
  const test = new SpeechSynthesisUtterance("Speedometer activated");
  speechSynthesis.speak(test);
  audioUnlocked = true;
}

function speak(speed) {
  if (!audioUnlocked) return;
  const msg = new SpeechSynthesisUtterance(
    `New high speed, ${Math.floor(speed)} miles per hour`
  );
  msg.rate = 0.9;
  speechSynthesis.cancel();
  speechSynthesis.speak(msg);
}

function updateSpeed(speedMPS) {
  const speedMPH = Math.max(speedMPS, 0) * 2.23694;
  currentSpeed = speedMPH;
  currentSpeedEl.textContent = Math.floor(speedMPH) + " MPH";

  const now = Date.now();

  if (speedMPH > sessionHigh) {
    sessionHigh = speedMPH;
    sessionHighEl.textContent = Math.floor(sessionHigh) + " MPH";
    lastHighTime = now;
    speak(speedMPH);
  }

  if (speedMPH > allTimeHigh) {
    allTimeHigh = speedMPH;
    localStorage.setItem("allTimeHigh", allTimeHigh);
    allTimeHighEl.textContent = Math.floor(allTimeHigh) + " MPH";
  }

  if (now - lastHighTime > 10000) {
    sessionHigh = speedMPH;
    sessionHighEl.textContent = Math.floor(sessionHigh) + " MPH";
    lastHighTime = now;
  }
}

function startGPS() {
  if ("geolocation" in navigator) {
    navigator.geolocation.watchPosition(
      pos => {
        updateSpeed(pos.coords.speed || 0);
      },
      err => {
        alert("Enable GPS and allow location access.");
      },
      {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 5000
      }
    );
  } else {
    alert("Geolocation not supported.");
  }
}

startButton.onclick = () => {
  unlockAudio();
  startGPS();
  startScreen.classList.add("hidden");
  mainApp.classList.remove("hidden");
};
