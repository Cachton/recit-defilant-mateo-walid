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

const chapterModules = [ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08];

function createChapter(chapter, chapterModule) {
  const number = String(chapter.numero).padStart(2, "0");

  // Skip automatic <p> tags when the chapter module renders its own custom layout
  const hasCustomLayout =
    Boolean(chapter.contenu?.titreClasse) ||
    Boolean(chapter.contenu?.blocs) ||
    Boolean(chapter.contenu?.wrapperClasse) ||
    Boolean(chapter.contenu?.slotId);

  const paragraphs = hasCustomLayout
    ? ""
    : (chapter.texte || []).map(texte => `<p>${texte}</p>`).join("");

  return `
    <div class="chapitre-inner">
      ${paragraphs}
      ${chapterModule.createMedia(chapter)}
    </div>
  `;
}

const TCG_URL = "https://api.tcgdex.net/v2/en/cards";

let chiffreAleatoire = (Math.random() * 100);
console.log(chiffreAleatoire);
let chiffreAleatoirepret = Math.round(chiffreAleatoire);
console.log(chiffreAleatoirepret);

//Mes fonctions en lien avec mon API ne voulaient pas fonctionner sur mon "ch-08.js" donc je les ai placés ici -Mateo
//Fonction qui fetch l'API au complet 
async function loadTCG() {
  const response = await fetch(TCG_URL);
  if (!response.ok) {
    throw new Error("TCG introuvable (" + response.status + ")");
  }
  const data = await response.json();
  const carte01 = data[chiffreAleatoirepret];
  console.log(data)
  return carte01;
}

//Intégration de la carte dans le chapitre 8
function renderTestCardImage(carte) {
  const ch08 = document.getElementById("ch08");
  if (!ch08) {
    console.warn("Section #ch08 introuvable");
    return;
  }

  const targetContainer =
    ch08.querySelector("#tcg-ch08") ||
    ch08.querySelector(".chapitre-inner") ||
    ch08;

  const imgUrl = `${carte.image}/high.webp`;

  const img = document.createElement("img");
  img.src = imgUrl;
  img.alt = carte.name || "Carte TCG";
  img.className = "tcg-card-ch08";
  img.style.maxWidth = "240px";
  img.style.height = "auto";
  img.style.display = "block";

  targetContainer.replaceChildren(img);
}

async function loadChapters() {
  const response = await fetch("./data/data.json");
  return await response.json();
}

async function init() {
  const chapters = await loadChapters();
  chapters.forEach((chapter, index) => {
    const section = document.getElementById(chapter.id);
    if (!section || section.innerHTML.trim() !== "") {
      return;
    }

    section.innerHTML = createChapter(chapter, chapterModules[index]);
  });

  chapters.forEach((chapter, index) => {
    const section = document.getElementById(chapter.id);
    chapterModules[index].animate(section, chapter);
  });

  const carte01 = await loadTCG();
  renderTestCardImage(carte01);
}

init();