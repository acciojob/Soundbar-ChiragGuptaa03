//your JS code here. If required.

const sounds = ["sound1", "sound2", "sound3"];

let currentAudio = null;

const section = document.createElement("section");
section.id = "buttons";
document.body.appendChild(section);


function stopSound() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
}


sounds.forEach(sound => {
  const btn = document.createElement("button");
  btn.className = "btn";
  btn.innerText = sound;

  btn.addEventListener("click", () => {
    stopSound();
    currentAudio = new Audio(`sounds/${sound}.mp3`);
    currentAudio.play();
  });

  section.appendChild(btn);
});

const stopBtn = document.createElement("button");
stopBtn.className = "stop";
stopBtn.innerText = "Stop";

stopBtn.addEventListener("click", stopSound);
section.appendChild(stopBtn);
