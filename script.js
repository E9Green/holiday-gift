const lines = [
    "Dec/29/25. Hey, happy late Merry Christmas! I made this as a little gift.",
    "I'm really glad we started talking again. Just being able to text with you and see how you're doing is awesome.",
    "I know today wasn’t the easiest, but you're doing an amazing job.",
    "Learning everything new that you've been up to has been a blast—the good and the bad.",
    "I’m really proud of you, and I hope you feel a bit better with everything on your plate.",
    "You’re doing such a great job. New Year's is coming up too, and I'm glad I get to go into the new year with you.",
    "Can't wait to see what 2026 has in store for us. I hope the best for you! I'm glad you're in my life and that I can be in yours.",
    "Hope you like the gift. From David :p Don't forget to drink water! :)"
  ];
  

const messageEl = document.getElementById("message");
const cat = document.getElementById("cat");
const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const mainContent = document.getElementById("mainContent");
const rainSound = document.getElementById("rainSound");

const typeSound = new Audio('type.mp3');

let lineIndex = 0;

function startRain() {
  rainSound.volume = 0;
  rainSound.play().catch(() => {});

  let volume = 0;
  const targetVolume = 0.25; 

  const fadeIn = setInterval(() => {
    volume += 0.01;
    rainSound.volume = Math.min(volume, targetVolume);

    if (volume >= targetVolume) {
      clearInterval(fadeIn);
    }
  }, 150);
}

function showLine() {
  if (lineIndex < lines.length) {
    messageEl.innerHTML += lines[lineIndex] + "<br>";

    if (lines[lineIndex].trim() !== "") {
      cat.classList.add("talking");
      typeSound.currentTime = 0;
      typeSound.play().catch(() => {}); 

      setTimeout(() => {
        cat.classList.remove("talking");
      }, 600);
    }

    lineIndex++;
    setTimeout(showLine, 1100); 
  }
}

startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  mainContent.classList.remove("hidden");

  startRain(); 
  showLine();
});

  