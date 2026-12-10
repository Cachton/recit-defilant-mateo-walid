// Chapitre 8 : L'héritage de Nintendo

gsap.registerPlugin(ScrollTrigger);

export function createMedia(chapter) {
    const bloc = chapter.contenu.blocs[0];

    return `
        <h2 class="${chapter.contenu.titreClasse}">${chapter.titre}</h2>

        <div class="para" id="para08_01">
            <p class="${chapter.contenu.paragrapheClasse}">${chapter.texte[0]}</p>
            <div class="cards_ch08">
                <img id="${bloc.id}" class="${bloc.class}" src="${bloc.src}" alt="${bloc.alt}">
            </div>
        </div>

        <div id="tcg-ch08"></div>
    `;
}

export function animate(section, chapter) {
    // Animations du chapitre 8
}