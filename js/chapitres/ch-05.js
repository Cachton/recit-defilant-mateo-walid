// Chapitre 5 : Jouer partout

export function createMedia(chapter) {
    const c = chapter.contenu;

    return `
        <h2 class="${c.titreClasse}">${chapter.titre}</h2>

        <div class="${c.wrapperClasse}">
            <div class="${c.imageWrapperClasse}">
                <img class="${c.image.classe}" src="${c.image.src}" alt="${c.image.alt}">
            </div>

            <div class="${c.textWrapperClasse}">
                <p class="${c.paragrapheClasse}" id="${c.paragrapheIds[0]}">${chapter.texte[0]}</p>
                <p class="${c.paragrapheClasse}" id="${c.paragrapheIds[1]}">${chapter.texte[1]}</p>
                <p class="${c.paragrapheClasse}" id="${c.paragrapheIds[2]}">${chapter.texte[2]}</p>
            </div>
        </div>
    `;
}

export function animate(section, chapter) {
    gsap.fromTo("#p_ch05_1",
        { x: 100, opacity: 0, filter: "blur(10px)" },
        {
            x: 0,
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: "#p_ch05_1",
                start: "top 70%",
                end: "bottom 30%",
                toggleActions: "play reverse play reverse",
            },
        }
    );

    gsap.fromTo("#p_ch05_2",
        { x: 100, opacity: 0, filter: "blur(10px)" },
        {
            x: 0,
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: "#p_ch05_2",
                start: "top 70%",
                end: "bottom 30%",
                toggleActions: "play reverse play reverse",
            },
        }
    );

    gsap.fromTo("#p_ch05_3",
        { x: 100, opacity: 0, filter: "blur(10px)" },
        {
            x: 0,
            opacity: 1,
            duration: 1,
            filter: "blur(0px)",
            scrollTrigger: {
                trigger: "#p_ch05_3",
                start: "top 70%",
                end: "bottom 30%",
                toggleActions: "play reverse play reverse",
            },
        }
    );

    gsap.fromTo(".image_ch05",
        { opacity: 0, x: -100 },
        {
            x: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
                trigger: ".image_ch05",
                pin: true,
                start: "top 10%",
                end: "bottom 90%",
                toggleActions: "play reverse play reverse",
            },
        }
    );

    gsap.fromTo("#ch05",
        { opacity: 0 },
        {
            opacity: 1,
            duration: 1,
            scrollTrigger: {
                trigger: "#ch05",
                markers: true,
                toggleActions: "play reverse play reverse",
            },
        }
    );
}