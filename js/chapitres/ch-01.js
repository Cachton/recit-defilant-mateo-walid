// Chapitre 1 : Les origines de Nintendo

import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/index.js";
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/ScrollTrigger.js";
gsap.registerPlugin(ScrollTrigger);




export function createMedia(chapitre) {
  return `
    <img
      src="${chapitre.contenu.image}"
      class="cartes"
      alt="Boîte Hanafuda"
    >
  `;
}


export function animate(section, chapitre) {

  // Sélectionner la carte et les textes du chapitre 1
  const carte = section.querySelector(".cartes");


  if (section.querySelectorAll("p").length === 0) {
    chapitre.texte.forEach(texte => {
      const p = document.createElement("p");
      p.textContent = texte;
      section.appendChild(p);
    });
  }

  const textes = section.querySelectorAll("p");
  const titre = section.querySelector("h2");

  // Position initiale de la carte
  gsap.set(carte, {
    y: 500,
    x: 50,
    rotation: 5,
    opacity: 0
  });

  // Position initiale des textes
  gsap.set(textes, {
    x: -100,
    opacity: 0
  });

  gsap.set(titre, {
    y: -80,
    opacity: 0
  });

  // Timeline avec ScrollTrigger
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "+=1600",
      scrub: 1.5,
      pin: true,
      markers: false
    }
  });


  // Animation du titre
  tl.to(titre, {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "none"
  });


  // 1. La carte monte et apparaît
  tl.to(carte, {
    y: 0,
    x: 0,
    rotation: 0,
    opacity: 1,
    duration: 2,
    ease: "none"
  });

  // 2. Le premier texte apparaît
  tl.to(textes[0], {
    x: 0,
    opacity: 1,
    duration: 1,
    ease: "none"
  });

  // 3. Le deuxième texte apparaît
  tl.to(textes[1], {
    x: 0,
    opacity: 1,
    duration: 1,
    ease: "none"
  });



}






