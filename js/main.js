// js/main.js
// Un module par chapitre, dans l'ordre du récit

import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";
import * as ch07 from "./chapitres/ch-07.js";
import * as ch08 from "./chapitres/ch-08.js";

// GSAP, ScrollTrigger et SplitText sont chargés dans index.html
gsap.registerPlugin(ScrollTrigger, SplitText);

// Même ordre que data.json : chapterModules[0] = ch-01, [1] = ch-02, etc.
const chapterModules = [ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08];

// Construit le HTML d'un chapitre : tout (titre, texte, média) est généré par le createMedia du module du chapitre
function createChapter(chapter, chapterModule) {
  // Modèle HTML du chapitre, enveloppé dans .chapitre-inner (mis en forme par ch-01.css)
  return `
    <div class="chapitre-inner">
      ${chapterModule.createMedia(chapter)}
    </div>
  `;
}

function animateChapterTitles() {
  // GSAP vérifie la préférence de mouvement du navigateur.
  const mm = gsap.matchMedia();

  // L'animation ne se lance que si l'utilisateur n'a pas demandé moins de mouvement.
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // On garde les titres découpés et leur affichage d'origine pour les restaurer ensuite.
    const splitTitles = [];

    // Sélectionne le titre principal de chaque chapitre.
    document.querySelectorAll(".chapitre h2").forEach((title) => {
      const chapterId = title.closest(".chapitre").id;

      // Les chapitres 1 et 3 ont leur animation GSAP dans leur propre fichier.
      // Cette fonction ne découpe donc pas leurs titres.
      if (chapterId === "ch01" || chapterId === "ch03") {
        return;
      }

      // Certains titres sont en flex : block permet de garder les espaces entre les mots.
      const display = title.style.display;
      title.style.display = "block";

      // SplitText entoure les mots et les lettres pour pouvoir les animer séparément.
      const splitTitle = SplitText.create(title, { type: "words, chars" });

      
      splitTitles.push({ title, splitTitle, display });

      // "from" décrit l'état de départ : les lettres sont plus basses et transparentes.
      gsap.from(splitTitle.chars, {
        y: 40, 
        opacity: 0, 
        stagger: 0.06, // chaque lettre commence 0,06 seconde après la précédente
        duration: 0.6, // durée de l'animation de chaque lettre
        scrollTrigger: {
          trigger: title, // le titre contrôle le déclenchement
          start: "top bottom", // commence quand le haut du titre entre par le bas de l'écran
          end: "top 10%", // termine quand le titre approche du haut de l'écran
          scrub: 1.5 // lie la progression de l'animation au défilement
        }
      });
    });

    // Si la préférence de mouvement change, SplitText remet le titre comme avant.
    return () => splitTitles.forEach(({ title, splitTitle, display }) => {
      splitTitle.revert();
      title.style.display = display;
    });
  });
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
    // (chaque animate() gère lui-même le mouvement réduit avec gsap.matchMedia)
    chapterModules[index].animate(section, chapter);
  });

  // Anime les titres après que le HTML de tous les chapitres a été créé.
  animateChapterTitles();

  const carte01 = await loadTCG();
  renderTestCardImage(carte01);
  ScrollTrigger.refresh();
}
init();
