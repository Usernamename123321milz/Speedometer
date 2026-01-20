let currentSpeed = 0;
let sessionHigh = 0;
let allTimeHigh = localStorage.getItem("allTimeHigh") || 0;
let lastHighTime = Date.now();

const currentSpeedEl = document.getElementById("currentSpeed");
const sessionHighEl = document.getElementById("sessionHigh");
const allTimeHighEl = document.getElementById("allTimeHigh");

allTimeHighEl.textContent = Math.floor(allTimeHigh) + " MPH";

function speak(speed) {
  const msg = new SpeechSynthesisUtterance(
    `New high speed, ${Math.floor(speed)} miles per hour`
  );
  msg.rate = 0.9;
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
