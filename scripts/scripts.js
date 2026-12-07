
const radios = document.querySelectorAll("input[type=radio]");
const cards =document.querySelectorAll(".option-card");
   const nextButton = document.getElementById("next-button");

for (let i = 0; i<radios.length; i++) {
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
    answers = answers+"&"+questionName+"="+picked;
  }


    window.location.href = nextPages[questionName] + answers;
}

const compareSlider = document.getElementById("compare-slider");
const compareTop = document.getElementById("compare-top");
  const compareLine =document.getElementById("compare-line");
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
const roomNames = ["Minimalist Light", "Natural Wood","Vintage", "Dark and Bold", "Preppy Soft"];
  let myRoom = 0;

if (roomSlides.length > 0) {
  setInterval(showNextRoom, 3000);
  }
function showNextRoom() {
  roomSlides[myRoom].classList.remove("is-active");
  myRoom = myRoom + 1;
  if (myRoom >= roomSlides.length) {
    myRoom = 0;
  }
  roomSlides[myRoom].classList.add("is-active");
  if (roomCaption) {
    roomCaption.textContent = roomNames[myRoom];
  }
}


const hotspots = document.querySelectorAll(".hotspot");
const hotspotDots = document.querySelectorAll(".hotspot-dot");

for (let i = 0; i < hotspotDots.length; i++) {
  hotspotDots[i].addEventListener("click", function (event) {
    event.stopPropagation();
    const wasOpen = hotspots[i].classList.contains("is-open");
    closeAllCards();
    if (wasOpen === false) {
      hotspots[i].classList.add("is-open");
    }
  });
}

document.addEventListener("click", function (event) {
  if (event.target.closest(".hotspot-card") === null) {
    closeAllCards();
  }
});

function closeAllCards() {
  for (let i = 0; i < hotspots.length; i++) {
    hotspots[i].classList.remove("is-open");
  }
}
const spots = document.querySelectorAll(".spot");
spots.forEach(function (spot) {
    spot.querySelector(".spot-dot").addEventListener("click", function (event) {
  event.stopPropagation();
      const wasOpen =spot.classList.contains("is-open");
    spots.forEach(function (other) { other.classList.remove("is-open"); });
  if (!wasOpen) {
        spot.classList.add("is-open");
    }
    });
});


document.addEventListener("click", function() {
spots.forEach(function (spot) { spot.classList.remove("is-open"); });
  });

  const compareRooms = [
    { src: "images/furniture/minimalist_neutral_room.png", name: "Minimalist Neutral" },
  { src: "images/furniture/preppy_earthy_room.png", name: "Preppy Earthy" },
{ src: "images/furniture/vintage_earthy_room.png", name: "Vintage Earthy" },
      { src: "images/furniture/minimalist_bold_room.png", name: "Minimalist Bold" },
  { src: "images/furniture/preppy_pastel_room.png", name: "Preppy Pastel" }
  ];
const compareCaption = document.getElementById("compare-caption");
  let compareIndex = 0;
let roomWasShown =false;
if (compareSlider) {
    compareSlider.value = 0;
  moveCompare();
      showCompareCaption();
  compareSlider.addEventListener("input", checkNextRoom);
}


function checkNextRoom() {
const value = Number(compareSlider.value);
    if (value >= 95) {
  roomWasShown = true;
    }
  if (value <= 5 && roomWasShown === true) {
      compareIndex = compareIndex+1;
    if (compareIndex === compareRooms.length) {
    compareIndex = 0;
      }
  compareTop.src = compareRooms[compareIndex].src;
        roomWasShown = false;
    showCompareCaption();
  }
  }
function showCompareCaption() {
    compareCaption.textContent = "Room " + (compareIndex + 1) + " of " + compareRooms.length + ": " + compareRooms[compareIndex].name;
}


const menuButton = document.getElementById("menu-button");
const siteNav = document.getElementById("site-nav");
const menuBackdrop = document.getElementById("menu-backdrop");

function closeMenu() {
  siteNav.classList.remove("is-open");
  menuBackdrop.classList.remove("is-open");
  menuButton.textContent = "☰";
}

menuButton.addEventListener("click", function () {
  if (siteNav.classList.contains("is-open")) {
    closeMenu();
  } else {
    siteNav.classList.add("is-open");
    menuBackdrop.classList.add("is-open");
    menuButton.textContent = "✕";
  }
});

menuBackdrop.addEventListener("click", closeMenu);