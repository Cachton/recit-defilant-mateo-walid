// Chapitre 4 : La naissance d'une icône

export function createMedia(chapter) {
    const bloc0 = chapter.contenu.blocs[0];
    const bloc1 = chapter.contenu.blocs[1];

    return `
        <h2 class="${chapter.contenu.titreClasse}">${chapter.titre}</h2>

        <div id="${bloc0.id}" class="${bloc0.classe}">
            <img id="${bloc0.image.id}" class="${bloc0.image.classe}" src="${bloc0.image.src}" alt="${bloc0.image.alt}">
            <p class="${bloc0.texteClasse}">${chapter.texte[0]}</p>
        </div>

        <div class="${bloc1.classe}">
            <p class="${bloc1.texteClasse}">${chapter.texte[1]}</p>
            <img class="${bloc1.image.classe}" src="${bloc1.image.src}" alt="${bloc1.image.alt}">
        </div>
    `;
}

export function animate(section, chapter) {
    gsap.fromTo(".parach04p1",
        { y: -100, opacity: 0, filter: "blur(10px)" },
        {
            y: 0,
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: ".parach04p1",
                start: "top 55%",
                toggleActions: "play reverse play reverse",
            },
        }
    );

    gsap.fromTo("#video_game_store01",
        { y: 100, opacity: 0, filter: "blur(10px)" },
        {
            y: 0,
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: "#video_game_store01",
                start: "top 55%",
                toggleActions: "play reverse play reverse",
            },
        }
    );

    gsap.fromTo(".parach04p2",
        { x: -100, opacity: 0, filter: "blur(10px)" },
        {
            x: 0,
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: ".parach04p2",
                start: "top 70%",
                toggleActions: "play reverse play reverse",
            },
        }
    );
}