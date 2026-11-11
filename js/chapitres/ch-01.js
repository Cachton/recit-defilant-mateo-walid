// Chapitre 1 : Les origines de Nintendo

import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/index.js";

// Créer le média du chapitre
export function createMedia(chapter) {
    return `
        <div class="origines-nintendo">
            <img
                class="image-hanafuda"
                src="${chapter.contenu.image}"
                alt="Boîte de cartes Hanafuda Nintendo"
            >
        </div>

          <div class="origines-nintendo">
            <img
                class="image-de-fond"
                src="${chapter.contenu.background}"
                alt="image de fond"
            >
        </div>
    `;
}

// Animer le média du chapitre
//ANMITATION WALID
export function animate(section, chapter) {
    const image = section.querySelector(".image-hanafuda");

    gsap.from(image, {
        opacity: 0,
        y: 50,
        duration: 2
    });
}