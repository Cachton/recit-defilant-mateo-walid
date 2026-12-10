// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Walid


// Construit le HTML de la scène : logo, décor, bulles et personnages
export function createMedia(chapter) {
    // Image du logo Donkey Kong (plans[0] = le logo)
    const logo = chapter.contenu.plans[0].media;
    const { decor, personnages } = chapter.contenu;  // Décor et personnages : chemins d'images venant du JSON
    // Texte de la 1re bulle : le texte de plans[2] (l'affiche), sinon le 2e paragraphe
    const bulleTexte = chapter.contenu.plans[2]?.texte || chapter.texte[1] || "";
    // Texte de la 2e bulle : le 3e paragraphe
    const bulleTexte2 = chapter.texte[2] || "";

    // HTML final : d'abord le bloc du logo (plein écran), puis le bloc de la scène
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
    const sceneSection = section.querySelector(".arcade-section");

    // Sécurité : on arrête si un élément de base manque
    if (!logo || !titre || !logoZone) {
        return;
    }

    // Le titre est déplacé dans la scène pour apparaître par-dessus
    if (sceneSection && titre.parentElement !== sceneSection) {
        sceneSection.prepend(titre);
    }

    // Mouvement réduit : rien n'est créé, tout reste à son état CSS (visible).
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
    // ANIMATION 1 : le logo, zone épinglée pendant 1500 px de défilement
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: logoZone,
            start: "top top",
            end: "+=1500",
            scrub: 1.5, // L'animation suit le défilement, avec un léger retard (lissage)
            pin: logoZone,
            markers: false
        }
    });

    // Étape 1 : le logo part petit et transparent, puis grossit et devient visible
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

    // Pas de changement visuel : le logo reste affiché pendant ces 2 secondes
    tl.to(logo, {
        opacity: 1,
        duration: 2
    });

    // Repérage des éléments de la scène, pour les animer plus bas
    const scene = section.querySelector(".arcade-scene");
    const donkey = section.querySelector(".perso-donkey");
    const mario = section.querySelector(".perso-mario");
    const bulle = section.querySelector(".arcade-bulle");
    const bulle2 = section.querySelector(".arcade-bulle-2");

    // Sécurité : on arrête si un personnage ou une bulle manque
    if (!scene || !donkey || !mario || !bulle || !bulle2) {
        return;
    }

    // ANIMATION 2 : la scène d'arcade, zone épinglée pendant 1700 px de défilement
    const sceneTl = gsap.timeline({
        scrollTrigger: {
            trigger: sceneSection,
            start: "top top",
            end: "+=1700",
            scrub: 1.2,
            pin: sceneSection,
            anticipatePin: 1, // Bloque la scène un tout petit peu plus tôt pour éviter un saut à l'écran
            markers: false
        }
    });

    // Remet la scène dans son état normal avant de lancer les animations
    gsap.set(scene, { opacity: 1, y: 0 });

    // Étape 2a : le titre remonte en fondu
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

    // Étape 2b : Donkey Kong tombe depuis le haut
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

    // Étape 2c : Mario monte depuis le bas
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

    // Étape 2d : la 1re bulle glisse depuis la gauche
    // Le "-=0.8" veut dire : commencer 0,8 s avant la fin de l'étape précédente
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

    // Étape 2e : la 2e bulle arrive à son tour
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
    });
}
