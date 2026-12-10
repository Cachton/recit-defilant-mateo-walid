// Chapitre 4 : La naissance d'une icône

export function createMedia(chapter) {
    return `<div class="naissance-icone"></div>`;
}

export function animate(section, chapter) {
    // Mouvement réduit : rien n'est créé, le contenu reste à son état CSS (visible).
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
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
                toggleActions:
                    "play reverse play reverse",
            },
        }
    );

    gsap.fromTo("#video_game_store01", {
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
                trigger: "#video_game_store01",
                start: "top 55%",
                toggleActions:
                    "play reverse play reverse",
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
                toggleActions:
                    "play reverse play reverse",
            },
        }
    );
    });
}