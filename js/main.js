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
}

init();
