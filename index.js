const mainMenu = document.querySelector(".main-menu");
const header = document.querySelector(".header");
const click = document.querySelector(".click");
const mes = document.querySelector(".mes");
const reactionTimetext = document.querySelector(".header .text2");
const playAgainButton = document.querySelector(".header .button2");

let timer;
let greenDisplay;
let timeNow;
let waitingForStart;
let waitingForGreen;
let scores;

const init = () => {
  greenDisplay = false;
  waitingForStart = false;
  waitingForGreen = false;
  scores = [];
};

init();

const setGreenColor = () => {
  click.style.backgroundColor = "#32cd32";
  mes.innerHTML = "Click!";
  greenDisplay = true;
  timeNow = Date.now();
};

const startGame = () => {
  click.style.backgroundColor = "#c1121f";
  mes.innerHTML = "wait fot the green color!!!";
  mes.style.color = "#fff";

  let randomNumber = Math.floor(Math.random() * 4000 + 3000);

  timer = setTimeout(setGreenColor, randomNumber);

  waitingForStart = false;
  waitingForGreen = true;

  console.log("Random Number", randomNumber);
};

mainMenu.addEventListener("click", () => {
  mainMenu.classList.remove("active");
  startGame();
});

const endGame = () => {
  header.classList.add("active");
  clearTimeout(timer);

  let total = 0;

  scores.forEach((s) => {
    total += s;
  });

  let averageScore = Math.round(total / scores.length);

  console.log("total:", total);
  console.log("averagescore:", averageScore);

  reactionTimetext.innerHTML = `${averageScore}ms`;
};

const displayReactionTime = (rt) => {
  click.style.backgroundColor = "#1f2487ff";
  mes.innerHTML = `<div class= text2>${rt}ms</div>Click to continue.`;
  greenDisplay = false;
  waitingForStart = true;
  scores.push(rt);
  console.log("scores;", scores);
  if (scores.length >= 3) {
    endGame();
  }
};

const displayToSoon = () => {
  click.style.backgroundColor = "#1f2487ff";
  mes.innerHTML = "Too soon. Click to continue";
  waitingForStart = true;
  clearTimeout(timer);
};

click.addEventListener("click", () => {
  if (greenDisplay) {
    let clickTime = Date.now();
    let reactionTime = clickTime - timeNow;
    console.log("Reaction time:", reactionTime);
    displayReactionTime(reactionTime);
    return;
  }

  if (waitingForStart) {
    startGame();
    return;
  }

  if (waitingForGreen) {
    displayToSoon();
    return;
  }
});

playAgainButton.addEventListener("click", () => {
  header.classList.remove("active");
  init();
  startGame();
});
