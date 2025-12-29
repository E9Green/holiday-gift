const messageText = 
`I'm really glad we started talking again. It's awesome being able to text you and see how you're doing.
I know today wasn't the easiest, but you're doing amazing. Learning everything new that you've been up to has been a blast.
I'm really proud of you and I hope you feel a bit better with everything on your plate. You're doing such a great job, 
New year's is coming up too, and I'm glad I get to go into the new year with you.
Can't wait to see what 2026 has in store for us. 
I hope the best for you! I'm glad you're in my life and that I can be in yours. Hope you like the gift. From David :p Don't forget to drink water! :)`;

const messageEl = document.getElementById("message");
const cat = document.getElementById("cat");
const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const mainContent = document.getElementById("mainContent");
const rainSound = document.getElementById("rainSound");
const typeSound = new Audio('type.mp3');

let charIndex = 0;
let lineStart = true; // Track start of a new line

function startRain() {
  rainSound.volume = 0.25; // set soft volume
  rainSound.play().catch(() => console.log("Rain sound blocked, tap to start"));
}

function typeMessage() {
  if (charIndex < messageText.length) {
    const char = messageText[charIndex];
    messageEl.innerHTML += char;
    charIndex++;

    cat.classList.add("talking");

    // Play typing sound once at the start of a line (skip line breaks)
    if (lineStart && char !== "\n") {
      typeSound.currentTime = 0;
      typeSound.play().catch(() => console.log("Typing sound blocked"));
      lineStart = false;
    }

    // Check for line breaks to reset lineStart for next line
    if (char === "\n") {
      lineStart = true;
    }

    setTimeout(() => {
      cat.classList.remove("talking");
      typeMessage();
    }, 60); // slow typing speed
  } else {
    // Done typing
    typeSound.pause();
  }
}

startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  mainContent.classList.remove("hidden");

  startRain();
  typeMessage();
});
