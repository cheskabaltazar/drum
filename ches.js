'use strict';
const soundMap = {
  q: { id: "crash", file: "crash.mp3" },
  w: { id: "snare", file: "snare.mp3" },
  e: { id: "kick", file: "kick-bass.mp3" },
  a: { id: "tom1", file: "tom-1.mp3" },
  s: { id: "tom2", file: "tom-2.mp3" },
  d: { id: "tom3", file: "tom-3.mp3" },
  f: { id: "tom4", file: "tom-4.mp3" }
};

function playSound(drumId, file) {
  const audio = new Audio(file);
  audio.currentTime = 0;
  audio.play();

  const drum = document.getElementById(drumId);
  drum.style.transform = "scale(0.9)";
  setTimeout(() => {
    drum.style.transform = "scale(1)";
  }, 100);
}

document.querySelectorAll(".drum").forEach(drum => {
  drum.addEventListener("click", () => {
    for (let key in soundMap) {
      if (soundMap[key].id === drum.id) {
        playSound(drum.id, soundMap[key].file);
      }
    }
  });
});

// Keyboard events
document.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  if (soundMap[key]) {
    playSound(soundMap[key].id, soundMap[key].file);
  }
});
