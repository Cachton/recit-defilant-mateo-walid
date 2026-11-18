// Chapitre 2 : À la recherche de nouvelles idées

gsap.registerPlugin(ScrollTrigger)

export function createMedia(chapter) {
    return `<div class="recherche-de-nouvelles-idees"></div>`;
}

export function animate(section, chapter) {
    // Animations du chapitre 2
    // section.querySelector(".recherche-de-nouvelles-idees")
    gsap.fromTo(".para02", {
        y: 0,
        opacity: 0,
    },
        {
            y: -100,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
                trigger: ".para02",
                markers: false,
            },
        }
    );
}