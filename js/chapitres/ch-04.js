// Chapitre 4 : La naissance d'une icône

export function createMedia(chapter) {
    return `
        <h2 class="${chapter.contenu.titreClasse}">${chapter.titre}</h2>

        <div class="para" id="para05">
            <img class="${chapter.contenu.blocs[0].class}" src="${chapter.contenu.blocs[0].src}" alt="${chapter.contenu.blocs[0].alt}">
            <p class="${chapter.contenu.paragrapheClasse}">${chapter.texte[0]}</p>
        </div>

        <div class="para06">
            <p class="${chapter.contenu.paragrapheClasse}">${chapter.texte[1]}</p></p>
        </div>`;
}

export function animate(section, chapter) {
    // Animations du chapitre 4
    // section.querySelector(".naissance-icone")
    gsap.fromTo(".parach04p1", {
        y: -100,
        opacity: 0,
        filter: "blur(10px)",
    },
        {
            y: 0,
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: ".parach04p1",
                start: "top 55%",
            },
        }
    );

    gsap.fromTo(".image_video_game_store", {
        y: 100,
        opacity: 0,
        filter: "blur(10px)",
    },
        {
            y: 0,
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: ".image_video_game_store",
                start: "top 55%",
            },
        }
    );

    gsap.fromTo(".parach04p2", {
        x: -100,
        opacity: 0,
        filter: "blur(10px)",
    },
        {
            x: 0,
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: ".parach04p2",
                start: "top 70%",

            },
        }
    );
}