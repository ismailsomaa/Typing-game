const words = [
  "Hello",
  "Programming",
  "Code",
  "Javascript",
  "Town",
  "Country",
  "Testing",
  "Youtube",
  "Linkedin",
  "Twitter",
  "Github",
  "Leetcode",
  "Internet",
  "Python",
];
const levels = { Easy: 10, Normal: 5, Hard: 2 };

let levelName = "Normal";
let levelTime = levels[levelName];

const startBtn = document.querySelector(".start");
const lvlSpan = document.querySelector(".lvl");
const secSpan = document.querySelector(".seconds");
const wordDiv = document.querySelector(".the-word");
const upcoming = document.querySelector(".upcoming-words");
const input = document.querySelector(".input");
const timeLeft = document.querySelector(".time-left");
const scoreSpan = document.querySelector(".score");
const totalSpan = document.querySelector(".total");
const finishDiv = document.querySelector(".finish");

lvlSpan.textContent = levelName;
secSpan.textContent = levelTime;
timeLeft.textContent = levelTime;
totalSpan.textContent = words.length;

input.onpaste = () => false;

startBtn.onclick = () => {
  startBtn.remove();
  input.focus();
  nextWord();
};

function nextWord() {
  if (words.length === 0) {
    finishDiv.innerHTML = '<span class="good">Congrats!</span>';
    upcoming.innerHTML = "";
    return;
  }
  const random = words[Math.floor(Math.random() * words.length)];
  words.splice(words.indexOf(random), 1);
  wordDiv.textContent = random;
  upcoming.innerHTML = "";
  words.forEach((w) => {
    const div = document.createElement("div");
    div.textContent = w;
    upcoming.appendChild(div);
  });
  playTimer();
}

function playTimer() {
  timeLeft.textContent = levelTime;
  const timer = setInterval(() => {
    timeLeft.textContent--;
    if (timeLeft.textContent === "0") {
      clearInterval(timer);
      if (input.value.toLowerCase() === wordDiv.textContent.toLowerCase()) {
        scoreSpan.textContent++;
        input.value = "";
        nextWord();
      } else finishDiv.innerHTML = '<span class="bad">Game Over</span>';
    }
  }, 1000);
}
