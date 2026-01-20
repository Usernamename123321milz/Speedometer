let currentSpeed = 0;
let sessionHigh = 0;
let allTimeHigh = localStorage.getItem("allTimeHigh") || 0;
let lastHighTime = Date.now();
let audioUnlocked = false;

const startButton = document.getElementById("startButton");
const startScreen = document.getElementById("startScreen");

function buildHUD() {
  document.body.innerHTML = `
    <div class="container">
      <div class="title">SPEED</div>

      <div id="currentSpeed" class="speed">0 MPH</div>

      <div class="panel cyan">
        <div class="label">RECENT HIGHEST SPEED</div>
        <div id="sessionHigh">0 MPH</div>
      </div>

      <div class="panel orange">
        <div class="label">BEST SPEED OF ALL TIME</div>
        <div id="allTimeHigh">${Math.floor(allTimeHigh)} MPH</div>
      </div>
    </div>
  `;
}

function unlockAudio() {
  const test = new SpeechSynthesisUtterance("Speedometer activated");
  speechSynthesis.speak(test);
  audioUnlocked = true;
}

function speak(speed) {
  if (!audioUnlocked) return;
  if (speed < 1) return;

  const msg = new SpeechSynthesisUtterance(
    `New high speed, ${Math.floor(speed)} miles per hour`
  );
  msg.rate = 0.9;
  speechSynthesis.cancel();
  speechSynthesis.speak(msg);
}

function updateSpeed(speedMPS) {
  const speedMPH = Math.max(speedMPS, 0) * 2.23694;
  document.getElementById("currentSpeed").textContent = Math.floor(speedMPH) + " MPH";

  const now = Date.now();

  if (speedMPH > sessionHigh && speedMPH >= 1) {
    sessionHigh = speedMPH;
    document.getElementById("sessionHigh").textContent = Math.floor(sessionHigh) + " MPH";
    lastHighTime = now;
    speak(speedMPH);
  }

  if (speedMPH > allTimeHigh) {
    allTimeHigh = speedMPH;
    localStorage.setItem("allTimeHigh", allTimeHigh);
    document.getElementById("allTimeHigh").textContent = Math.floor(allTimeHigh) + " MPH";
  }

  if (now - lastHighTime > 10000) {
    sessionHigh = speedMPH;
    document.getElementById("sessionHigh").textContent = Math.floor(sessionHigh) + " MPH";
    lastHighTime = now;
  }
}

function startGPS() {
  navigator.geolocation.watchPosition(
    pos => updateSpeed(pos.coords.speed || 0),
    err => alert("Enable GPS and allow location access."),
    { enableHighAccuracy: true }
  );
}

startButton.onclick = () => {
  // DELETE the start screen
  startScreen.remove();

  // BUILD the HUD from scratch
  buildHUD();

  // Unlock audio + GPS
  unlockAudio();
  startGPS();
};
