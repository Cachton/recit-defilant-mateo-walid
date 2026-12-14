// Chapitre 4 : La naissance d'une icône

gsap.registerPlugin(ScrollTrigger);

export function createMedia(chapter) {
    const bloc = chapter.contenu.blocs[0];
    const sprite = chapter.contenu.spritesheet;
    const frames = sprite.frames || 16;
    const fps = sprite.fps || 10;
    const duration = frames / fps;
    const sheetWidth = frames * 100;
    const ratio = sprite.ratio || "1 / 1";

    // Création des éléments + spritesheet settings
    return ` 
        <h2 class="${chapter.contenu.titreClasse}">${chapter.titre}</h2>

        <div class="para" id="para05">
            <img id="${bloc.id || "video_game_store01"}" class="${bloc.class}" src="${bloc.src}" alt="${bloc.alt}">
            <p class="${chapter.contenu.paragrapheClasse}">${chapter.texte[0]}</p>
        </div>
        
        <div class="para06">
            <p class="parach04p2">${chapter.texte[1]}</p>
            <div
                class="sprite ${sprite.class || "sprite_nes"}"
                style="
                    aspect-ratio: ${ratio};
                    --frames: ${frames};
                    --sheet-width: ${sheetWidth}%;
                    --duration: ${duration}s;
                "
            >
                <img src="${sprite.src}" alt="${sprite.alt || "Spritesheet NES"}">
            </div>
        </div>
    `;
}

export function animate(section, chapter) { // Animations du chapitre 4
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {

        gsap.fromTo(
            ".parach04p1",
            {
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
                    start: "top 55%"
                },
            }
        );

        gsap.fromTo(
            "#video_game_store01",
            {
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
                    start: "top 65%"
                },
            }
        );

        gsap.fromTo(
            ".parach04p2",
            {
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

        gsap.fromTo(
            ".sprite",
            {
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
                    trigger: ".sprite",
                    start: "top 70%",
                },
            }
        );
    });
}