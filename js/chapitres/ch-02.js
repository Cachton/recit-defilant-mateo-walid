// Chapitre 2 : À la recherche de nouvelles idées

gsap.registerPlugin(ScrollTrigger)

export function createMedia(chapter) {
    return `
        <h2 class="${chapter.contenu.titreClasse}">${chapter.titre}</h2>

        <div class="para" id="para01">
            <p class="${chapter.contenu.paragrapheClasse}">${chapter.texte[0]}</p>
        </div>

        <div class="para" id="para02">
            <p class="${chapter.contenu.paragrapheClasse}">${chapter.texte[1]}</p>
            <img class="${chapter.contenu.blocs[0].class}" src="${chapter.contenu.blocs[0].src}" alt="${chapter.contenu.blocs[0].alt}">
        </div>

        <div class="para" id="para03">
            <p class="${chapter.contenu.paragrapheClasse}">${chapter.texte[2]}</p>
            <img class="img_ultrahand" src="${chapter.contenu.blocs[1].src}" alt="${chapter.contenu.blocs[1].alt}">
        </div>

        <div class="para" id="para04">
            <p class="${chapter.contenu.paragrapheClasse}">${chapter.texte[3]}</p>
            <img id="image_home_bowling" src="${chapter.contenu.blocs[2].src}" alt="${chapter.contenu.blocs[2].alt}">
        </div>
    `;
}

export function animate(section, chapter) {
    // Mouvement réduit : rien n'est créé, le contenu reste à son état CSS (visible).
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Animations du chapitre 2
    // section.querySelector(".recherche-de-nouvelles-idees")
    gsap.fromTo("#para01", {
        y: 0,
        opacity: 0,
        filter: "blur(10px)",
    },
        {
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: "#para01",
                start: "top 65%",
                toggleActions:
                    "play reverse play reverse",
            },
        }
    );

    gsap.fromTo("#para02", {
        y: 0,
        opacity: 0,
        filter: "blur(10px)",
    },
        {
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: "#para02",
                start: "top 55%",
                toggleActions:
                    "play reverse play reverse",
            },
        }
    );

    gsap.fromTo("#para03", {
        y: 0,
        opacity: 0,
        filter: "blur(10px)",
    },
        {
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: "#para03",
                start: "top 10%",
                toggleActions:
                    "play reverse play reverse",
            },
        }
    );

    gsap.fromTo("#para04", {
        y: 0,
        opacity: 0,
        filter: "blur(10px)",
    },
        {
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: "#para04",
                start: "top 70%",
                toggleActions:
                    "play reverse play reverse",
            },
        }
    );
    });
}