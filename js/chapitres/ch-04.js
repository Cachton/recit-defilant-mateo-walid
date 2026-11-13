// Chapitre 4 : La naissance d'une icône

export function createMedia(chapter) {
    return `<div class="naissance-icone"></div>`;
}

export function animate(section, chapter) {
    // Animations du chapitre 4
    // section.querySelector(".naissance-icone")
    gsap.fromTo(".parach04", {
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
                trigger: ".parach04",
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
}