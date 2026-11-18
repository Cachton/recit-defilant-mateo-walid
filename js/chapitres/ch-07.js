export function createMedia(chapter) {
    const consoles = chapter.contenu?.consoles || [];

    const consolesMarkup = consoles.map((consoleItem, index) => `
        <div class="retro-console" data-console-index="${index}">
            <img src="./assets/images/walid/${consoleItem.file}" alt="${consoleItem.name}">
            <div class="retro-console-legende">${consoleItem.name} · ${consoleItem.year}</div>
        </div>
    `).join("");

    const descriptionText = chapter.texte.join(" ");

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

export function animate(section, chapter) {
    const retroStage = section.querySelector(".retro-stage");
    const texteStage = section.querySelector(".univers-texte-stage");
    const grid = section.querySelector(".retro-consoles-grid");
    const consoles = section.querySelectorAll(".retro-console");
    const texte = section.querySelector(".univers-texte");

    if (!retroStage || !texteStage || !grid || consoles.length === 0 || !texte) {
        return;
    }

    const orderedForIntro = [...consoles].reverse();

    const consolesTl = gsap.timeline({
        scrollTrigger: {
            trigger: retroStage,
            start: "top top",
            end: "+=3200",
            scrub: 1.15,
            pin: retroStage,
            invalidateOnRefresh: true,
            markers: false
        }
    });

    consolesTl.fromTo(orderedForIntro,
        {
            x: () => -window.innerWidth * 1.2,
            rotation: -220,
            opacity: 0
        },
        {
            x: 0,
            rotation: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.22
        }
    );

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
            pin: texteStage,
            invalidateOnRefresh: true,
            markers: false
        }
    });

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

    texteTl.to(texte, {
        opacity: 1,
        x: 0,
        duration: 2.2
    });

    texteTl.to({}, {
        duration: 2.2
    });
}