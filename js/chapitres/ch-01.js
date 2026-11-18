// Chapitre 1 : Les origines de Nintendo

import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/index.js";
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/ScrollTrigger.js";
gsap.registerPlugin(ScrollTrigger);




export function createMedia(chapitre) {
  return `
    <div class="cartes-wrap">
      <img src="${chapitre.contenu.image}" class="cartes carte-1" alt="Carte Hanafuda 1">
      <img src="${chapitre.contenu.image}" class="cartes carte-2" alt="Carte Hanafuda 2">
      <img src="${chapitre.contenu.image}" class="cartes carte-3" alt="Carte Hanafuda 3">
    </div>
  `;
}


export function animate(section, chapitre) {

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

  // Timeline avec ScrollTrigger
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

  tl.to(titre, {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: "none"
  });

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

  textes.forEach(texte => {
    tl.to(texte, {
      x: 0,
      opacity: 1,
      duration: 0.9,
      ease: "none"
    });
  });

  tl.to({}, {
    duration: 1.6
  });
}






