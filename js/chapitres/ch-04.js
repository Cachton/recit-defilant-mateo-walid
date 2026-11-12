// Chapitre 4 : La naissance d'une icône

export function createMedia(chapter) {
    return `<div class="naissance-icone"></div>`;
}

export function animate(section, chapter) {
    // Animations du chapitre 4
    // section.querySelector(".naissance-icone")
    gsap.to(section, {
        backgroundColor: "#2c2c2c",
        duration: 9
    });
}