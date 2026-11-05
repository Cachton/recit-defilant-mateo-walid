// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Walid

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
    // Vos données : chapter.contenu
    return `<div class="donkey-kong"></div>`;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
    // Vos animations ici : IntersectionObserver, GSAP...
    // Cherchez vos éléments DANS la section :
    // section.querySelector(".donkey-kong")
}