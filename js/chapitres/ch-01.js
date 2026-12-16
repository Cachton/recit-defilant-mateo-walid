// js/chapitres/ch-01.js
// Chapitre 1 : Les origines de Nintendo, responsable : Walid

import { titreChapitre } from "../outils.js";

// Retourne le HTML du chapitre : le titre, un <p> par paragraphe, puis les 3 cartes Hanafuda
export function createMedia(chapter) {
  const paragraphs = chapter.texte.map((p) => `<p>${p}</p>`).join("");
  const image = chapter.contenu.image;

  return `
    ${titreChapitre(chapter)}
    ${paragraphs}
    <div class="cartes-wrap">
      <img class="cartes carte-1" src="${image}" alt="Carte Hanafuda 1">
      <img class="cartes carte-2" src="${image}" alt="Carte Hanafuda 2">
      <img class="cartes carte-3" src="${image}" alt="Carte Hanafuda 3">
    </div>
  `;
}

// Anime le chapitre : la section est épinglée et l'animation suit le défilement
export function animate(section, chapter) {
  const titre = section.querySelector("h2");
  const textes = section.querySelectorAll("p");
  const cartes = section.querySelectorAll(".cartes");

 
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const titreLettres = SplitText.create(titre, { type: "words, chars" });
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=2200",
        scrub: 1.5,
        pin: true
      }
    });

    // 1. Le titre descend en fondu
    tl.from(titreLettres.chars, { y: -40, opacity: 0, stagger: 0.06, duration: 0.8 });

    // 2. Les 3 cartes montent du bas et s'ouvrent en éventail (leur position finale est dans le CSS)
    tl.from(cartes, { x: 0, y: 190, rotation: 0, scale: 0.88, opacity: 0, duration: 1 });

    // 3. Les paragraphes arrivent un par un
    textes.forEach((texte) => {
      tl.from(texte, { x: -55, opacity: 0, duration: 0.9 });
    });

    // 4. Pause finale avant de quitter le chapitre
    tl.to({}, { duration: 1.6 });

    return () => titreLettres.revert();
  });
}
