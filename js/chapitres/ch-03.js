// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Walid


export function createMedia(chapter) {
    const logo = chapter.contenu.plans[0].media;
    const { decor, personnages } = chapter.contenu;
    const bulleTexte = chapter.contenu.plans[2]?.texte || chapter.texte[1] || "";
    const bulleTexte2 = chapter.texte[2] || "";

    return `
        <div class="donkey-kong">
            <img
                class="logo-donkey"
                src="${logo.src}"
                alt="${logo.alt}"
            >
        </div>
        <div class="arcade-section">
            <div class="arcade-scene" style="background-image: url('${decor}')">
                <div class="arcade-bulle">
                    <p>${bulleTexte}</p>
                </div>
                <div class="arcade-bulle arcade-bulle-2">
                    <p>${bulleTexte2}</p>
                </div>
                <img
                    class="perso-donkey"
                    src="${personnages.donkey.src}"
                    alt="${personnages.donkey.alt}"
                >
                <img
                    class="perso-mario"
                    src="${personnages.mario.src}"
                    alt="${personnages.mario.alt}"
                >
            </div>
        </div>
    `;
}



export function animate(section, chapter) {

    // Sélectionner le logo et le titre
    const logo = section.querySelector(".logo-donkey");
    const titre = section.querySelector("h2");
    const logoZone = section.querySelector(".donkey-kong");

    if (!logo || !titre || !logoZone) {
        return;
    }

    const sceneSection = section.querySelector(".arcade-section");
    if (sceneSection && titre.parentElement !== sceneSection) {
        sceneSection.prepend(titre);
    }

    // Créer l'animation avec ScrollTrigger
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: logoZone,
            start: "top top",
            end: "+=1500",
            scrub: 1.5,
            pin: logoZone,
            markers: false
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

    const scene = section.querySelector(".arcade-scene");
    const donkey = section.querySelector(".perso-donkey");
    const mario = section.querySelector(".perso-mario");
    const bulle = section.querySelector(".arcade-bulle");
    const bulle2 = section.querySelector(".arcade-bulle-2");

    if (!scene || !donkey || !mario || !bulle || !bulle2) {
        return;
    }

    const sceneTl = gsap.timeline({
        scrollTrigger: {
            trigger: sceneSection,
            start: "top top",
            end: "+=1700",
            scrub: 1.2,
            pin: sceneSection,
            anticipatePin: 1,
            markers: false
        }
    });

    gsap.set(scene, { opacity: 1, y: 0 });

    sceneTl.fromTo(titre,
        {
            opacity: 0,
            y: 22
        },
        {
            opacity: 1,
            y: 0,
            duration: 0.9
        },
        "-=0.7"
    );

    sceneTl.fromTo(donkey,
        {
            opacity: 0,
            y: -160,
            scale: 0.86
        },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.1
        },
        "-=0.4"
    );

    sceneTl.fromTo(mario,
        {
            opacity: 0,
            y: 170,
            scale: 0.88
        },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.1
        },
        "-=0.95"
    );

    sceneTl.fromTo(bulle,
        {
            opacity: 0,
            x: -120
        },
        {
            opacity: 1,
            x: 0,
            duration: 1
        },
        "-=0.8"
    );

    sceneTl.fromTo(bulle2,
        {
            opacity: 0,
            x: -90
        },
        {
            opacity: 1,
            x: 0,
            duration: 0.9
        },
        "-=0.6"
    );
}
