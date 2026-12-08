const params = new URLSearchParams(window.location.search);
 let vibe = params.get("vibe");
let color =params.get("color");
const decor = params.get("decor");

const vibes = ["preppy", "minimalist", "vintage"];
const colors = ["neutral","pastel", "earthy", "bold"];
if (!vibes.includes(vibe)) {
  vibe = "minimalist";
}
if (!colors.includes(color)) {
  color = "neutral";
}

const styleLabel = document.getElementById("your-style");
if (params.get("vibe") && params.get("color") && decor) {
    styleLabel.innerHTML = '<a href="quiz-vibe.html">' + vibe + '</a> > <a href="quiz-color.html">' + color + '</a> > <a href="quiz-decor-atmostsphere.html">' + decor + '</a>';
} else {
  styleLabel.textContent = "Your Personalized Room";
    }

  const folder = "images/furniture/";

const furniture = {
  preppy_neutral_bed: { name: "KLEPPSTAD bed frame", caption: "A soft beige headboard on a clean white frame. $199.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/kleppstad-bed-frame-white-vissle-beige-00492682/" },
      preppy_neutral_desk: { name: "MICKE desk", caption: "A simple white desk with a drawer for school stuff. $109.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/micke-desk-white-80213074/" },
  preppy_neutral_chair: { name: "ROSENTORP chair", caption: "A classic white chair that looks neat at any desk. $75.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/rosentorp-chair-white-80569998/" },
preppy_neutral_lamp: { name: "ÅRSTID table lamp", caption: "Brass and a white shade, the classic preppy lamp. $39.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/arstid-table-lamp-brass-white-80321380/" },
    preppy_pastel_bed: { name: "Euroco velvet platform bed", caption: "A tall pink velvet headboard that feels a little fancy. $263.99.", store: "Shop at Walmart", link: "https://www.walmart.com/ip/20789910849" },
  preppy_pastel_desk: { name: "Linon Peggy writing desk", caption: "A raspberry pink desk with two drawers. $194.58.", store: "Shop at Walmart", link: "https://www.walmart.com/ip/56160313" },
  preppy_pastel_chair: { name: "Velvet swivel desk chair", caption: "Pink tufted velvet on gold legs. $99.99.", store: "Shop at Walmart", link: "https://www.walmart.com/ip/294067584" },
preppy_pastel_lamp: { name: "FADO table lamp", caption: "A pink glass globe with a soft, rosy glow. $29.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/fado-table-lamp-pink-glass-00592634/" },
    preppy_earthy_bed: { name: "SONGESAND bed frame", caption: "A warm brown frame with a classic paneled look. $269.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/songesand-bed-frame-brown-luroey-s19241066/" },
preppy_earthy_desk: { name: "BETESHÄST desk", caption: "Light bamboo that keeps the room warm and natural. $249.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/beteshaest-desk-light-bamboo-80619804/" },
  preppy_earthy_chair: { name: "VOXLÖV chair", caption: "A light bamboo chair that matches the desk. $130.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/voxloev-chair-light-bamboo-50450236/" },
    preppy_earthy_lamp: { name: "VATERBOM table lamp", caption: "A bamboo and rattan shade with warm light. $49.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/vaterbom-table-lamp-bamboo-rattan-30618388/" },
  preppy_bold_bed: { name: "Castle Place wingback bed", caption: "Navy velvet with button tufting, very polished. $131.50.", store: "Shop at Walmart", link: "https://www.walmart.com/ip/3709674683" },
  preppy_bold_desk: { name: "BRYTNING desk", caption: "A deep green desk that stands out. $79.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/brytning-desk-green-70609749/" },
  preppy_bold_chair: { name: "TEODORES chair", caption: "A bright blue chair that is light and easy to move. $55.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/teodores-chair-blue-50530629/" },
      preppy_bold_lamp: { name: "IKEA PS 2026 portable lamp", caption: "Blue and yellow, and you can carry it anywhere. $49.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/ikea-ps-2026-led-portable-lamp-battery-operated-dimmable-blue-light-yellow-50613573/" },
  minimalist_neutral_bed: { name: "VIHALS bed frame", caption: "A plain white frame with nothing extra. $129.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/vihals-bed-frame-white-20602458/" },
  minimalist_neutral_desk: { name: "LINNMON / ADILS table", caption: "A white tabletop on four legs. That's it. $49.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/linnmon-adils-table-white-s29932181/" },
  minimalist_neutral_chair: { name: "SANDSBERG chair", caption: "A slim white chair with clean lines. $15.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/sandsberg-chair-white-10605424/" },
  minimalist_neutral_lamp: { name: "SOLSKUR LED table lamp", caption: "A small white and brass lamp for a calm desk. $39.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/solskur-led-table-lamp-white-brass-color-50440841/" },
  minimalist_pastel_bed: { name: "Castle Place corduroy bed", caption: "Light blue pleated velvet, simple and soft. $239.", store: "Shop at Walmart", link: "https://www.walmart.com/ip/8217507525" },
minimalist_pastel_desk: { name: "NiamVelo computer desk", caption: "A small pink desk on thin metal legs. $24.99.", store: "Shop at Walmart", link: "https://www.walmart.com/ip/19607355218" },
      minimalist_pastel_chair: { name: "GRÖNSTA chair", caption: "A gray-turquoise chair with an easy shape. $80.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/groensta-chair-indoor-outdoor-gray-turquoise-70554577/" },
  minimalist_pastel_lamp: { name: "NÖDMAST portable lamp", caption: "Light pink and gray-green, no cord needed. $24.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/noedmast-led-portable-lamp-battery-operated-light-pink-dark-gray-green-40578457/" },
  minimalist_earthy_bed: { name: "RÅDMANSÖ bed frame", caption: "Low walnut-look wood with clean edges. $249.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/radmansoe-bed-frame-brown-walnut-effect-40599172/" },
  minimalist_earthy_desk: { name: "KALLAX desk", caption: "Oak-look wood with open storage built in. $79.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/kallax-desk-white-stained-oak-effect-90585101/" },
  minimalist_earthy_chair: { name: "LISABO chair", caption: "Light ash wood with a simple curved back. $80.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/lisabo-chair-ash-00457235/" },
      minimalist_earthy_lamp: { name: "MISTERHULT table lamp", caption: "A handmade bamboo lamp with a soft glow. $39.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/misterhult-table-lamp-bamboo-handmade-90437634/" },
minimalist_bold_bed: { name: "STJÄRNÖ bed frame", caption: "A dark anthracite frame that looks sharp. $229.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/stjaernoe-bed-frame-anthracite-40570183/" },
  minimalist_bold_desk: { name: "LINNMON / ADILS desk", caption: "A black-brown desk with a strong, simple look. $49.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/linnmon-adils-desk-black-brown-s09416368/" },
  minimalist_bold_chair: { name: "SANDSBERG chair", caption: "The slim chair in black. $15.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/sandsberg-chair-black-30605423/" },
      minimalist_bold_lamp: { name: "BARLAST table lamp", caption: "Black and white, nothing extra. $5.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/barlast-table-lamp-black-white-90504567/" },
    vintage_neutral_bed: { name: "VEVELSTAD bed frame", caption: "A white frame with an old-school headboard. $129.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/vevelstad-bed-frame-white-00506434/" },
      vintage_neutral_desk: { name: "HEMNES desk", caption: "Two drawers and a classic wood top. $279.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/hemnes-desk-with-2-drawers-white-stain-light-brown-30534954" },
  vintage_neutral_chair: { name: "NORDVIKEN chair", caption: "A white spindle-back chair, like a farmhouse kitchen. $65.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/nordviken-chair-white-00369111/" },
vintage_neutral_lamp: { name: "STOCKHOLM 2025 table lamp", caption: "A tall lamp with a fabric shade and brass base. $109.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/stockholm-2025-table-lamp-white-textile-brass-plated-80585936/" },
   vintage_pastel_bed: { name: "MINNEN bed frame", caption: "A light pink metal frame with a retro feel. $119.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/minnen-extendable-bed-frame-light-pink-60503395/" },
vintage_pastel_desk: { name: "TMS Vera mid-century desk", caption: "Mint green with two drawers, very retro. $149.99.", store: "Shop at Walmart", link: "https://www.walmart.com/ip/693138215" },vintage_pastel_chair: { name: "PINNTORP chair", caption: "A blue-stained wood chair with a classic shape. $40.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/pinntorp-chair-blue-stained-pine-30635175/" },
  vintage_pastel_lamp: { name: "IKEA PS 2026 portable lamp", caption: "Green and light pink, a cute bedside light. $49.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/ikea-ps-2026-led-portable-lamp-battery-operated-dimmable-green-light-pink-70608561/" },
vintage_earthy_bed: { name: "TARVA bed frame", caption: "Solid pine that gets warmer with age. $199.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/tarva-bed-frame-pine-luroey-s29007794/" },
  vintage_earthy_desk: { name: "TONSTAD desk", caption: "Brown oak veneer with a timeless look. $299.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/tonstad-desk-brown-stained-oak-veneer-20538207/" },
  vintage_earthy_chair: { name: "HÄGERNÄS chair", caption: "Antique-stain pine, like a find from a flea market. $45.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/haegernaes-chair-antique-stain-pine-50606624/" },
  vintage_earthy_lamp: { name: "BÖJA table lamp", caption: "A handmade bamboo lamp with warm light. $69.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/boeja-table-lamp-bamboo-handmade-90155040/" },
      vintage_bold_bed: { name: "Amolife Victorian metal bed", caption: "A black metal frame with curly old-fashioned details. $86.87.", store: "Shop at Walmart", link: "https://www.walmart.com/ip/1494013306" },
    vintage_bold_desk: { name: "HEMNES desk", caption: "Black-brown wood with two drawers. $279.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/hemnes-desk-with-2-drawers-black-brown-light-brown-50534953" },
vintage_bold_chair: { name: "HÄGERNÄS chair", caption: "The same classic chair in black. $45.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/haegernaes-chair-black-stained-pine-00606626/" },
      vintage_bold_lamp: { name: "TVÄRHAND table lamp", caption: "Black and bamboo, with a little drama. $24.99.", store: "Shop at IKEA", link: "https://www.ikea.com/us/en/p/tvaerhand-table-lamp-black-bamboo-60518410/" }
};

const bonusVibe = { preppy: "vintage", minimalist: "preppy", vintage: "minimalist" };

const items = ["bed", "desk", "chair", "lamp"];
const keys = [];
for (let i = 0; i<items.length; i++) {
  keys.push(vibe+"_"+color+"_"+items[i]);
}
const labels = ["Bed", "Desk", "Chair", "Lamp"];


const roomImg = document.getElementById("room-image");
if (roomImg) {
roomImg.src = folder + vibe + "_" + color + "_room.png";
  roomImg.alt = "A "+color+" "+vibe+" bedroom";
}

const furnitureButtons = document.querySelectorAll(".furniture-button");
for (let i = 0; i < furnitureButtons.length; i++) {
   const item = furniture[keys[i]];
  furnitureButtons[i].innerHTML = '<span class="furniture-thumb" style="background-image: url(\'images/furniture/' + keys[i] + '.png\')"></span><span class="furniture-text"><strong>' + labels[i] + '</strong><span>' + item.name + '</span></span>';  furnitureButtons[i].addEventListener("click", function() {
     openModal(i);
      });
 }
let total = 0;
for (let i = 0; i < keys.length; i++) {
  total += parseFloat(furniture[keys[i]].caption.match(/\$([0-9.]+)/)[1]);
}
const budgetEl = document.getElementById("room-budget");
if (budgetEl) {
  budgetEl.textContent = "Total: $" + total.toFixed(2);
}
function openModal(index) {
    const item =furniture[keys[index]];
      document.getElementById("modal-title").textContent = labels[index] + ": " + item.name;
    document.getElementById("modal-caption").textContent = item.caption;
  document.getElementById("modal-link").href = item.link;
  document.getElementById("modal-link").textContent = item.store + " ↗";
  let pic = document.getElementById("modal-pic");
      if (!pic) {
  pic = document.createElement("img");
  pic.id = "modal-pic";
        pic.className="modal-image";
    pic.style.display = "block";
      document.getElementById("modal-caption").before(pic);
  }
pic.src = folder + keys[index] + ".png";
      pic.alt = item.name;
  document.getElementById("modal-overlay").style.display = "flex";
}
function closeModal() {
document.getElementById("modal-overlay").style.display = "none";
}

document.getElementById("modal-overlay").addEventListener("click", function(e) {
  if (e.target===this) {
      closeModal();
  }
});

document.getElementById("modal-close").addEventListener("click", closeModal);