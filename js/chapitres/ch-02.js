// Chapitre 2 : À la recherche de nouvelles idées

gsap.registerPlugin(ScrollTrigger)

export function createMedia(chapter) {
    return `<div class="recherche-de-nouvelles-idees"></div>`;
}

export function animate(section, chapter) {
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
}