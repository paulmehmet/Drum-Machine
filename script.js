const pads = document.querySelectorAll(".pad");
const volumeControl = document.getElementById("volume");
const recordBtn = document.getElementById("recordBtn");
const playBtn = document.getElementById("playBtn");
const clearBtn = document.getElementById("clearBtn");

let isRecording = false;
let startTime = 0;
let recordedBeats = [];
let playbackTimeouts = [];


window.addEventListener("keydown", (e) => {
  const pad = document.querySelector(`.pad[data-key="${e.keyCode}"]`);
  if (pad) playSound(pad);
});


pads.forEach(pad => {
  pad.addEventListener("click", () => playSound(pad));
});

function playSound(pad) {
  const soundFile = pad.getAttribute("data-sound");
  const audio = new Audio(`sounds/${soundFile}`);
  audio.volume = volumeControl.value;
  audio.currentTime = 0;
  audio.play();

  pad.classList.add("active");
  setTimeout(() => pad.classList.remove("active"), 150);

  if (isRecording) {
    recordedBeats.push({
      key: pad.getAttribute("data-key"),
      time: Date.now() - startTime
    });
  }
}


recordBtn.addEventListener("click", () => {
  if (!isRecording) {
    recordedBeats = [];
    startTime = Date.now();
    isRecording = true;
    recordBtn.textContent = "⏹ Stop";
    recordBtn.style.background = "red";
  } else {
    isRecording = false;
    recordBtn.textContent = "⏺ Record";
    recordBtn.style.background = "#222";
  }
});


playBtn.addEventListener("click", () => {
  if (recordedBeats.length === 0) return alert("No recording found!");
  stopPlayback();
  recordedBeats.forEach(note => {
    const pad = document.querySelector(`.pad[data-key="${note.key}"]`);
    const timeout = setTimeout(() => playSound(pad), note.time);
    playbackTimeouts.push(timeout);
  });
});


clearBtn.addEventListener("click", () => {
  recordedBeats = [];
  stopPlayback();
  alert("Recording cleared!");
});

function stopPlayback() {
  playbackTimeouts.forEach(timeout => clearTimeout(timeout));
  playbackTimeouts = [];
}
