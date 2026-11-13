// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Walid

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.


export function createMedia(chapter) {
    return `
        <div class="donkey-kong">
            <img
                class="logo-donkey"
                src="assets/images/walid/donkeykong_logo.webp"
                alt="Logo Donkey Kong"
            >
        </div>
    `;
}



export function animate(section, chapter) {

    // Sélectionner le logo et le titre
    const logo = section.querySelector(".logo-donkey");
    const titre = section.querySelector("h2");

    // Créer l'animation avec ScrollTrigger
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "center center",
            end: "+=2000",
            scrub: 1.5,
            pin: true,
            markers: true
        }
    });

    // Animation du logo Donkey Kong
    tl.fromTo(logo,
        {
            opacity: 0,
            scale: 0.5
        },
        {
            opacity: 1,
            scale: 1,
            duration: 2
        }
    );

    // Garder le logo visible plus longtemps
    tl.to(logo, {
        opacity: 1,
        duration: 2
    });

    // Animation du titre en même temps que le logo
    tl.fromTo(titre,
        {
            opacity: 0,
            y: 30
        },
        {
            opacity: 1,
            y: 0,
            duration: 2
        },
        0
    );

}
