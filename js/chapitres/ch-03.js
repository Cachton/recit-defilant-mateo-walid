// js/chapitres/ch-03.js
// Chapitre 3 : L'arrivée dans le jeu vidéo, responsable : Walid

import { titreChapitre } from "../outils.js";

// Retourne le HTML du chapitre : le logo plein écran, puis la scène d'arcade
// (titre, décor, 2 bulles de texte et 2 personnages)
export function createMedia(chapter) {
    const contenu = chapter.contenu;
    const logo = contenu.plans[0].media;
    const donkey = contenu.personnages.donkey;
    const mario = contenu.personnages.mario;
    const texteBulle1 = contenu.plans[2].texte;
    const texteBulle2 = chapter.texte[2];

    return `
        <div class="donkey-kong">
            <img class="logo-donkey" src="${logo.src}" alt="${logo.alt}">
        </div>
        <div class="arcade-section">
            ${titreChapitre(chapter)}
            <div class="arcade-scene" style="background-image: url('${contenu.decor}')">
                <div class="arcade-bulle">
                    <p>${texteBulle1}</p>
                </div>
                <div class="arcade-bulle arcade-bulle-2">
                    <p>${texteBulle2}</p>
                </div>
                <img class="perso-donkey" src="${donkey.src}" alt="${donkey.alt}">
                <img class="perso-mario" src="${mario.src}" alt="${mario.alt}">
            </div>
        </div>
    `;
}

// Anime le chapitre : 2 zones épinglées (le logo, puis la scène d'arcade)
export function animate(section, chapter) {
    const logoZone = section.querySelector(".donkey-kong");
    const logo = section.querySelector(".logo-donkey");
    const sceneZone = section.querySelector(".arcade-section");
    const titre = section.querySelector("h2");
    const bulle1 = section.querySelector(".arcade-bulle");
    const bulle2 = section.querySelector(".arcade-bulle-2");
    const donkey = section.querySelector(".perso-donkey");
    const mario = section.querySelector(".perso-mario");

    // Mouvement réduit : rien n'est créé, tout reste à son état CSS (visible).
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
        const titreLettres = SplitText.create(titre, { type: "words, chars" });

        // ANIMATION 1 : le logo grossit en fondu, puis reste affiché
        const tl1 = gsap.timeline({
            scrollTrigger: {
                trigger: logoZone,
                start: "top top",
                end: "+=1500",
                scrub: 1.5,
                pin: true
            }
        });

        tl1.from(logo, { opacity: 0, scale: 0.5, duration: 2 });
        tl1.to({}, { duration: 2 }); // pause : le logo reste affiché

        // ANIMATION 2 : la scène d'arcade, éléments l'un après l'autre
        const tl2 = gsap.timeline({
            scrollTrigger: {
                trigger: sceneZone,
                start: "top top",
                end: "+=1700",
                scrub: 1.2,
                pin: true,
                anticipatePin: 1 // évite un saut à l'écran quand la scène s'épingle
            }
        });

        // "-=0.4" : l'animation commence 0,4 s avant la fin de la précédente
        tl2.from(titreLettres.chars, { opacity: 0, y: 22, stagger: 0.06, duration: 0.9 }, "-=0.7");
        tl2.from(donkey, { opacity: 0, y: -160, scale: 0.86, duration: 1.1 }, "-=0.4");
        tl2.from(mario, { opacity: 0, y: 170, scale: 0.88, duration: 1.1 }, "-=0.95");
        tl2.from(bulle1, { opacity: 0, x: -120, duration: 1 }, "-=0.8");
        tl2.from(bulle2, { opacity: 0, x: -90, duration: 0.9 }, "-=0.6");

        return () => titreLettres.revert();
    });
}
