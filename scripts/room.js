const params = new URLSearchParams(window.location.search);
const vibe = params.get("vibe");
const color = params.get("color");
const decor = params.get("decor");

const styleLabel = document.getElementById("your-style");
if (vibe && color && decor) {
  styleLabel.innerHTML = '<a href="quiz-vibe.html">' + vibe + '</a> › <a href="quiz-color.html">' + color + '</a> › <a href="quiz-decor-atmostsphere.html">' + decor + '</a>';} else {
  styleLabel.textContent = "Your Personalized Room";
}

const rooms = {

  "vintage-earthy-playful": {
    image: "images/vintage_earthy_playful.png",
    furniture:[
          {
        name: "Bed",
        caption: "Target rustic wood headboard twin platform bed — $126. Warm brown vintage wood with a curved silhouette.",
        store: "Shop at Target",
        link: "https://www.target.com/p/-/A-1005236338"
      },
      {
        name: "Desk",
        caption: "IKEA BOLLPOJKE desk in solid pine — $149.99. Blonde wood top, open shelf underneath, cross-rail legs.",
        store: "Shop at IKEA",
        link: "https://www.ikea.com/us/en/p/bollpojke-desk-pine-black-00604161/"
      },
      {
        name: "Chair",
        caption: "COZONY mid-century rattan accent chair — $129. Woven rattan back, linen cushion, solid wood legs.",
        store: "Shop at Target",
        link: "https://www.target.com/p/-/A-1007112295"
      },
      {
        name: "Beanbag",
        caption: "PORKISS corduroy beanbag in warm brown. Oversized and slouchy, great for a cozy corner.",
        store: "Shop at Walmart",
        link: "https://www.walmart.com/ip/14300019645"
      },
      {
        name: "Decor",
        caption: "Macrame plant hanger with trailing pothos, terracotta succulent pot, and woven seagrass basket.",
        store: "Shop on Amazon",
        link: "https://www.amazon.com/s?k=macrame+plant+hanger"
      }
    ]
  }

};

const key = vibe + "-" + color + "-" + decor;
let currentRoom = rooms[key];

if (!currentRoom) {
  currentRoom = rooms["vintage-earthy-playful"];
}

const roomImg = document.getElementById("room-image");
if (roomImg) {
  roomImg.src = currentRoom.image;
}

function openModal(index) {
  const item = currentRoom.furniture[index];
  document.getElementById("modal-title").textContent = item.name;
  document.getElementById("modal-caption").textContent = item.caption;
  document.getElementById("modal-link").href = item.link;
  document.getElementById("modal-link").textContent = item.store + " ↗";
    let pic = document.getElementById("modal-pic");
  if (!pic) {
    pic = document.createElement("img");
    pic.id = "modal-pic";
    pic.className = "modal-image";
    document.getElementById("modal-caption").before(pic);
  }
  pic.src = "images/vintage_earthy_playful_decor_" + (index + 1) + ".png";
  pic.alt = item.name;
  document.getElementById("modal-overlay").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal-overlay").style.display = "none";
}

document.getElementById("modal-overlay").addEventListener("click", function(e) {
  if (e.target === this) {
    closeModal();
  }
});


const furnitureButtons = document.querySelectorAll(".furniture-button");
for (let i = 0; i < furnitureButtons.length; i++) {
  furnitureButtons[i].addEventListener("click", function() {
    openModal(i);
  });
}

document.getElementById("modal-close").addEventListener("click", closeModal);