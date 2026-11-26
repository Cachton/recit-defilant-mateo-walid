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
  const paragraphs = chapter.texte.map(texte => `<p>${texte}</p>`).join("");
  const number = String(chapter.numero).padStart(2, "0");

  return `
    <div class="chapitre-inner">
      <h2>${number} - ${chapter.titre}</h2>
      ${paragraphs}
      ${chapterModule.createMedia(chapter)}
    </div>
  `;
}

const TCG_URL = "https://api.tcgdex.net/v2/en/cards";

async function loadTCG() {
  const response = await fetch(TCG_URL);
  if (!response.ok) {
    throw new Error("TCG introuvable (" + response.status + ")");
  }
  const data = await response.json();
  const carte01 = data[3];
  console.log("carte01:", carte01);
  return carte01;
}

function renderTestCardImage(carte) {
  const ch08 = document.getElementById("ch08");
  if (!ch08) {
    console.warn("Section #ch08 introuvable");
    return;
  }

  if (!carte || !carte.image) {
    console.warn("Pas de propriété `image` sur cette carte :", carte);
    return;
  }

  const targetContainer =
    ch08.querySelector("#tcg-ch08") ||
    ch08.querySelector(".chapitre-inner") ||
    ch08;

  const imgUrl = `${carte.image}/high.webp`;
  console.log("Test URL image:", imgUrl);

  const img = document.createElement("img");
  img.src = imgUrl;
  img.alt = carte.name || "Carte TCG";
  img.className = "tcg-card-ch08";
  img.style.maxWidth = "240px";
  img.style.height = "auto";
  img.style.display = "block";

  img.onload = () => console.log("Image chargée avec succès :", imgUrl);
  img.onerror = () => console.error("Échec du chargement de l'image :", imgUrl);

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