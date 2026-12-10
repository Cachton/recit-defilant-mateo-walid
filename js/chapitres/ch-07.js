// js/chapitres/ch-07.js
// Chapitre 7 : Un univers toujours plus grand, responsable : Walid

import { titreChapitre } from "../outils.js";

// Retourne le HTML du chapitre : le titre, la grille des consoles, puis le texte
export function createMedia(chapter) {
    // Une carte par console du JSON : image, nom et année de sortie
    const consoles = chapter.contenu.consoles.map((uneConsole) => `
        <div class="retro-console">
            <img src="./assets/images/walid/${uneConsole.file}" alt="${uneConsole.name}">
            <div class="retro-console-legende">${uneConsole.name} · ${uneConsole.year}</div>
        </div>
    `).join("");

    return `
        ${titreChapitre(chapter)}
        <div class="retro-stage">
            <div class="retro-consoles-grid">
                ${consoles}
            </div>
        </div>
        <div class="univers-texte-stage">
            <div class="univers-texte">
                <p>${chapter.texte.join(" ")}</p>
            </div>
        </div>
    `;
}

// Anime le chapitre : 2 zones épinglées (les consoles, puis le texte)
export function animate(section, chapter) {
    const consolesZone = section.querySelector(".retro-stage");
    const grille = section.querySelector(".retro-consoles-grid");
    const consoles = section.querySelectorAll(".retro-console");
    const texteZone = section.querySelector(".univers-texte-stage");
    const texte = section.querySelector(".univers-texte");

    // Mouvement réduit : rien n'est créé, tout reste à son état CSS (visible).
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ANIMATION 1 : les consoles arrivent de la gauche en tournant, dans l'ordre inverse
        const tl1 = gsap.timeline({
            scrollTrigger: {
                trigger: consolesZone,
                start: "top top",
                end: "+=3200",
                scrub: 1.15,
                pin: true
            }
        });

        const consolesInversees = [...consoles].reverse();

        // stagger : chaque console démarre 0,22 s après la précédente
        tl1.from(consolesInversees, { x: -2000, rotation: -220, opacity: 0, duration: 0.75, stagger: 0.22 });
        tl1.to(grille, { y: -24, duration: 0.5 }); // la grille remonte un peu

        // ANIMATION 2 : le texte arrive de la droite, puis reste affiché
        const tl2 = gsap.timeline({
            scrollTrigger: {
                trigger: texteZone,
                start: "top top",
                end: "+=1900",
                scrub: 1.1,
                pin: true
            }
        });

        tl2.from(texte, { opacity: 0, x: 140, duration: 0.8 });
        tl2.to({}, { duration: 4.4 }); // pause : le texte reste affiché
    });
}
