// js/main.js
// Un module par chapitre, dans l'ordre du récit

gsap.registerPlugin(ScrollTrigger);

import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";
import * as ch07 from "./chapitres/ch-07.js";
import * as ch08 from "./chapitres/ch-08.js";

// Même ordre que data.json : chapterModules[0] = ch-01, [1] = ch-02, etc.
const chapterModules = [ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08];

// Construit le HTML d'un chapitre : titre, paragraphes, puis le média du module
function createChapter(chapter, chapterModule) {
  const paragraphs = chapter.texte.map(texte => `<p>${texte}</p>`).join("");
  const number = String(chapter.numero).padStart(2, "0");

  // Modèle HTML du chapitre : titre, paragraphes et média, enveloppés dans .chapitre-inner (mis en forme par ch-01.css)
  return `
    <div class="chapitre-inner">
      <h2>${number} - ${chapter.titre}</h2>
      ${paragraphs}
      ${chapterModule.createMedia(chapter)}
    </div>
  `;
}

const TCG_URL = "https://api.tcgdex.net/v2/en/cards";

let chiffreAleatoire = (Math.random() * 100);
let chiffreAleatoirepret = Math.round(chiffreAleatoire);

//Mes fonctions en lien avec mon API ne voulaient pas fonctionner sur mon "ch-08.js" donc je les ai placés ici -Mateo
//Fonction qui fetch l'API au complet 
async function loadTCG() {
  const response = await fetch(TCG_URL);
  if (!response.ok) {
    throw new Error("TCG introuvable (" + response.status + ")");
  }

  const data = await response.json();
  const cardsWithImage = data.filter((card) => Boolean(card && card.image));

  const randomIndex = Math.floor(Math.random() * cardsWithImage.length);
  return cardsWithImage[randomIndex];
}
//Intégration de la carte dans le chapitre 8
function renderTestCardImage(carte) {
  const ch08 = document.getElementById("ch08");
  if (!ch08) {
    console.warn("Section #ch08 introuvable");
    return;
  }

  if (!carte || !carte.image) {
    console.warn("Carte TCG sans image :", carte);

    return;
  }

  const targetContainer =
    ch08.querySelector(".cards_ch08") ||
    ch08.querySelector(".chapitre-inner") ||
    ch08;

  const img = document.createElement("img");
  img.src = `${carte.image}/high.webp`;
  img.alt = carte.name || "Carte TCG";
  img.className = "tcg-card-ch08";
  img.style.maxWidth = "240px";
  img.style.height = "auto";
  img.style.display = "block";

  targetContainer.append(img);
}

async function loadChapters() {
  const response = await fetch("./data/data.json");
  return await response.json();
}

async function init() {
  const chapters = await loadChapters();
  chapters.forEach(chapter => {
    // console.log(chapter.numero, chapter.titre);
  });

  chapters.forEach((chapter, index) => {
    const section = document.getElementById(chapter.id);
    // Sections déjà remplies dans index.html (ex. ch-02) : on ne les touche pas
    if (!section || section.innerHTML.trim() !== "") {
      return;
    }

    section.innerHTML = createChapter(chapter, chapterModules[index]);
  });

  chapters.forEach((chapter, index) => {
    const section = document.getElementById(chapter.id);
    // Lance l'animation GSAP propre à chaque chapitre
    chapterModules[index].animate(section, chapter);
  });

  const carte01 = await loadTCG();
  renderTestCardImage(carte01);
  ScrollTrigger.refresh();
}
init();
