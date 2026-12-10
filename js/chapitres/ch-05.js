// Chapitre 5 : Jouer partout

export function createMedia(chapter) {
    return `
        <h2 class="${chapter.contenu.titreClasse}">${chapter.titre}</h2>

        <div class="contenu_ch05">

            <div class="image_ch05">
                <img class="${chapter.contenu.blocs[0].class}" src="${chapter.contenu.blocs[0].src}" alt="${chapter.contenu.blocs[0].alt}">
            </div>

            <div class="text_ch05">
                <p class="${chapter.contenu.paragrapheClasse}" id="p_ch05_1">${chapter.texte[0]}</p>
                <p class="${chapter.contenu.paragrapheClasse}" id="p_ch05_2">${chapter.texte[1]}</p>
                <p class="${chapter.contenu.paragrapheClasse}" id="p_ch05_3">${chapter.texte[2]}</p>
            </div>

        </div>`;
}

export function animate(section, chapter) {
    // Mouvement réduit : rien n'est créé, le contenu reste à son état CSS (visible).
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Animations du chapitre 5
    // section.querySelector(".jouer-partout")
    gsap.fromTo("#p_ch05_1", {
        x: 100,
        opacity: 0,
        filter: "blur(10px)",
    },
        {
            x: 0,
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: "#p_ch05_1",
                start: "top 70%",
                end: "bottom 30%",
                toggleActions:
                    "play reverse play reverse",
            },
        }
    );

    gsap.fromTo("#p_ch05_2", {
        x: 100,
        opacity: 0,
        filter: "blur(10px)",
    },
        {
            x: 0,
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: "#p_ch05_2",
                start: "top 70%",
                end: "bottom 30%",
                toggleActions:
                    "play reverse play reverse",
            },
        }
    );

    gsap.fromTo("#p_ch05_3", {
        x: 100,
        opacity: 0,
        filter: "blur(10px)",
    },
        {
            x: 0,
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: "#p_ch05_3",
                start: "top 70%",
                end: "bottom 30%",
                toggleActions:
                    "play reverse play reverse",
            },
        }
    );

    gsap.fromTo(".image_ch05", {
        opacity: 0,
        x: -100,
    },
        {
            x: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
                trigger: ".image_ch05",
                pin: true,
                start: "top 10%",
                end: "bottom 90%",
                toggleActions:
                    "play reverse play reverse",
            },
        }
    );

    gsap.fromTo("#ch05", {
        opacity: 0,
    },
        {
            opacity: 1,
            duration: 1,
            scrollTrigger: {
                trigger: "#ch05",
                markers: true,
                toggleActions:
                    "play reverse play reverse",
            },
        }
    );
    });
}
