const tictaktoe = document.querySelector(".parent");
const btns = document.querySelectorAll(".item");
const statusBtn = document.querySelector("#status");
const homePage = document.querySelector("#home");
const gameStatus = document.querySelector("#gameStatus");
const gameMode = document.querySelector("select");

let isYourTry = true;
let win = false;
let count = 0;
let mode = "manual";
let turn;

function checkGameStatus() {
  const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [6, 4, 2],
  ];

  return winningPatterns.some(([a, b, c]) => {
    const condition =
      btns[a].innerText !== "" &&
      btns[a].innerText === btns[b].innerText &&
      btns[a].innerText === btns[c].innerText;

    if (condition) {
      [a, b, c].forEach((index) => {
        btns[index].style.backgroundColor = "#16a34a";
        btns[index].style.color = "#ffffff";
      });
    }

    return condition;
  });
}

function reset() {
  btns.forEach((btn) => {
    btn.innerText = "";
    btn.style.pointerEvents = "auto";
    btn.style.backgroundColor = "";
    btn.style.color = "";
  });
}

btns.forEach((btn) =>
  btn.addEventListener("click", (e) => {
    if (e.target.innerText !== "") return;

    if (mode === "computer") {
      turn = e.target.innerText = "X";
      if (!checkGameStatus()) computerPlay();
    } else {
      turn = isYourTry ? "X" : "O";
      e.target.innerText = turn;
      e.target.style.pointerEvents = "none";
      isYourTry = !isYourTry;
    }

    count++;

    win = checkGameStatus();

    if (win) {
      statusBtn.innerText = "New Game";
      gameStatus.innerText = `${turn} Won The Match`;
      setTimeout(() => {
        homePage.scrollIntoView({ behavior: "smooth" });
        reset();
      }, 1500);
      count = 0;
      win = false;
    } else if (count === 9) {
      statusBtn.innerText = "New Game";
      gameStatus.innerText = `Match Draw`;
      setTimeout(() => {
        homePage.scrollIntoView({ behavior: "smooth" });
        reset();
      }, 1500);
      count = 0;
    }
  }),
);

gameMode.addEventListener("click", (e) => {
  mode = e.target.value;
});

function computerPlay() {
  const emptyBtns = [...btns].filter((btn) => btn.innerText === "");

  if (emptyBtns.length === 0) {
    return;
  }

  const index = Math.floor(Math.random() * emptyBtns.length);

  turn = emptyBtns[index].innerText = "O";

  count++;
}
