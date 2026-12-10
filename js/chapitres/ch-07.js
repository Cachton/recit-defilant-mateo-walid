export function createMedia(chapter) {
    // Parcourt les consoles du chapitre 7 du JSON et génère leur HTML
    // avec leur image, leur nom et leur année de sortie.
    const consoles = chapter.contenu?.consoles || [];
    const consolesMarkup = consoles.map((consoleItem, index) => `
        <div class="retro-console" data-console-index="${index}">
            <img src="./assets/images/walid/${consoleItem.file}" alt="${consoleItem.name}">
            <div class="retro-console-legende">${consoleItem.name} · ${consoleItem.year}</div>
        </div>
    `).join("");

    // récupère le texte descriptif du chapitre dans le Json et le joint en une seule texte.
    const descriptionText = chapter.texte.join(" ");

    // Construit le HTML du chapitre avec deux scènes :
    // une pour les consoles et une pour le texte descriptif.
    return `
        <div class="univers-nintendo"> 
            <div class="retro-stage">
                <div class="retro-consoles-grid">
                    ${consolesMarkup}
                </div>
            </div>
            <div class="univers-texte-stage">
                <div class="univers-texte">
                    <p>${descriptionText}</p>
                </div>
            </div>
        </div>
    `;
}

// Sélectionne les éléments HTML du chapitre pour les animations GSAP.
export function animate(section, chapter) {
    const retroStage = section.querySelector(".retro-stage");
    const texteStage = section.querySelector(".univers-texte-stage");
    const grid = section.querySelector(".retro-consoles-grid");
    const consoles = section.querySelectorAll(".retro-console");
    const texte = section.querySelector(".univers-texte");

    if (!retroStage || !texteStage || !grid || consoles.length === 0 || !texte) {
        return;
    }

    
    const mm = gsap.matchMedia();
    // Mouvement réduit : rend visibles les consoles et le texte cachés en CSS, sans animation.
    mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([...consoles, texte], { opacity: 1 });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Inverse l'ordre des consoles pour leur animation d'entrée.
    const orderedForIntro = [...consoles].reverse();

    const consolesTl = gsap.timeline({
        scrollTrigger: {
            trigger: retroStage,
            start: "top top",
            end: "+=3200",
            scrub: 1.15,
            pin: true,
            markers: false
        }
    });

    consolesTl.fromTo(orderedForIntro,
        {
            x: -2000,
            rotation: -220,
            opacity: 0
        },
        {
            x: 0,
            rotation: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.22 //décale l'animation des consoles les unes après les autres
        }
    );

    // Fait remonter légèrement la grille après l'arrivée des consoles.
    consolesTl.to(grid, {
        y: -24,
        duration: 0.5
    });

    const texteTl = gsap.timeline({
        scrollTrigger: {
            trigger: texteStage,
            start: "top top",
            end: "+=1900",
            scrub: 1.1,
            pin: true,
            markers: false
        }
    });

    // Fait apparaître progressivement le texte depuis la droite.
    texteTl.fromTo(texte,
        {
            opacity: 0,
            x: 140
        },
        {
            opacity: 1,
            x: 0,
            duration: 0.8
        }
    );
    // Maintient le texte visible pour laisser le temps de le lire.

    texteTl.to(texte, {
        opacity: 1,
        x: 0,
        duration: 2.2
    });

    texteTl.to({}, {
        duration: 2.2
    });
    });
}