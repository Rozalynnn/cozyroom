const menuButton = document.getElementById("menu-button");
const siteNav = document.getElementById("site-nav");
let menuIsOpen = false;

menuButton.addEventListener("click", toggleMenu);

function toggleMenu() {
  if (menuIsOpen === false) {
    siteNav.style.display = "block";
    menuButton.textContent = "✕";
    menuIsOpen = true;
  } else {
    siteNav.style.display = "none";
    menuButton.textContent = "☰";
    menuIsOpen = false;
  }
}

const radios = document.querySelectorAll("input[type=radio]");
const cards = document.querySelectorAll(".option-card");
const nextButton = document.getElementById("next-button");

for (let i = 0; i < radios.length; i++) {
  radios[i].addEventListener("click", updateCards);
}

function updateCards() {
  for (let i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      cards[i].className = "option-card is-selected";
    } else {
      cards[i].className = "option-card";
    }
  }
}

if (nextButton) {
  nextButton.addEventListener("click", goToNextPage);
}

function goToNextPage() {
  let picked = "";
  for (let i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      picked = radios[i].value;
    }
  }

  if (picked === "") {
    alert("Please pick one option first.");
    return;
  }

  const questionName = radios[0].name;
  const nextPages = {
    vibe: "quiz-color.html",
    color: "quiz-decor-atmostsphere.html",
    decor: "room.html"
  };

  let answers = window.location.search;
  if (answers === "") {
    answers = "?" + questionName + "=" + picked;
  } else {
    answers = answers + "&" + questionName + "=" + picked;
  }

  window.location.href = nextPages[questionName] + answers;
}



const compareSlider = document.getElementById("compare-slider");
const compareTop = document.getElementById("compare-top");
const compareLine = document.getElementById("compare-line");

if (compareSlider) {
  compareSlider.addEventListener("input", moveCompare);
}

function moveCompare() {
  const value = compareSlider.value;
  compareTop.style.clipPath = "inset(0 " + (100 - value) + "% 0 0)";
  compareLine.style.left = value + "%";
}

const roomSlides = document.querySelectorAll(".room-slide");
const roomCaption = document.getElementById("room-caption");
const roomNames = ["Minimalist Light", "Natural Wood", "Vintage", "Dark and Bold", "Preppy Soft"];
let currentRoom = 0;

if (roomSlides.length > 0) {
  setInterval(showNextRoom, 3000);
}

function showNextRoom() {
  roomSlides[currentRoom].classList.remove("is-active");
  currentRoom = currentRoom + 1;
  if (currentRoom === roomSlides.length) {
    currentRoom = 0;
  }
  roomSlides[currentRoom].classList.add("is-active");
  roomCaption.textContent = roomNames[currentRoom];
}