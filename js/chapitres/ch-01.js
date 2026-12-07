// Chapitre 1 : Les origines de Nintendo

// Imports GSAP et ScrollTrigger (animations au scroll)
import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/index.js";
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/ScrollTrigger.js";
gsap.registerPlugin(ScrollTrigger);




// Crée les 3 cartes Hanafuda affichées à droite du texte
export function createMedia(chapitre) {
  return `
    <div class="cartes-wrap">
      <img src="${chapitre.contenu.image}" class="cartes carte-1" alt="Carte Hanafuda 1">
      <img src="${chapitre.contenu.image}" class="cartes carte-2" alt="Carte Hanafuda 2">
      <img src="${chapitre.contenu.image}" class="cartes carte-3" alt="Carte Hanafuda 3">
    </div>
  `;
}


// Anime le chapitre au scroll
export function animate(section, chapitre) {

  // Filet de sécurité : crée les paragraphes si main.js ne l'a pas fait
  if (section.querySelectorAll("p").length === 0) {
    chapitre.texte.forEach(texte => {
      const p = document.createElement("p");
      p.textContent = texte;
      section.appendChild(p);
    });
  }

  const textes = section.querySelectorAll("p");
  const titre = section.querySelector("h2");
  const cartes = section.querySelectorAll(".cartes");

  //Vérifie la préférence de mouvement réduit de l'utilisateur et applique les animations en conséquence.
  const mm = gsap.matchMedia();

  // Mouvement réduit : place les cartes en éventail immédiatement, sans animation.
  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.set(cartes[0], { x: -95, rotation: -12 });
    gsap.set(cartes[1], { y: -8, rotation: 2 });
    gsap.set(cartes[2], { x: 95, y: 6, rotation: 12 });
  });

  // Sans préférence de mouvement réduit : lance les animations normales au défilement.
  mm.add("(prefers-reduced-motion: no-preference)", () => {
  // États de départ : cartes cachées en bas, textes décalés et invisibles
  gsap.set(cartes, {
    y: 190,
    scale: 0.88,
    opacity: 0
  });

  gsap.set(textes, {
    x: -55,
    opacity: 0
  });

  gsap.set(titre, {
    y: -40,
    opacity: 0
  });

  // Timeline liée au scroll : la section reste épinglée pendant 2200 px de défilement
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "+=2200",
      scrub: 1.5,
      pin: true,
      markers: false
    }
  });

  // 1. Le titre apparaît
  tl.to(titre, {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: "none"
  });

  // 2. Les cartes s'éventaillent (gauche, centre, droite ; "<" = en même temps)
  tl.to(cartes[0], {
    y: 0,
    x: -95,
    rotation: -12,
    scale: 1,
    opacity: 1,
    duration: 1,
    ease: "none"
  });

  tl.to(cartes[1], {
    y: -8,
    x: 0,
    rotation: 2,
    scale: 1,
    opacity: 1,
    duration: 1,
    ease: "none"
  }, "<");

  tl.to(cartes[2], {
    y: 6,
    x: 95,
    rotation: 12,
    scale: 1,
    opacity: 1,
    duration: 1,
    ease: "none"
  }, "<");

  // 3. Les paragraphes arrivent un par un
  textes.forEach(texte => {
    tl.to(texte, {
      x: 0,
      opacity: 1,
      duration: 0.9,
      ease: "none"
    });
  });

  // 4. Pause finale avant de quitter le chapitre
  tl.to({}, {
    duration: 1.6
  });
  });
}






