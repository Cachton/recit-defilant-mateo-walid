// Chapitre 2 : À la recherche de nouvelles idées

gsap.registerPlugin(ScrollTrigger)

export function createMedia(chapter) {
    return `<div class="recherche-de-nouvelles-idees"></div>`;
}

export function animate(section, chapter) {
    // Animations du chapitre 2
    // section.querySelector(".recherche-de-nouvelles-idees")
    gsap.to("#image_nes", {
        scrollTrigger: "#image_nes",
        x: -200,
        duration: 5
    });
}