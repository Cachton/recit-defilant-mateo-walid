// Chapitre 8 : L'héritage de Nintendo

export function createMedia(chapter) {
    const c = chapter.contenu;

    return `
        <h2 class="${c.titreClasse}">${chapter.titre}</h2>
        <div id="${c.slotId}"></div>
        <p class="${c.paragrapheClasse}">${chapter.texte[0]}</p>
        <p>${chapter.texte[1]}</p>
    `;
}

export function animate(section, chapter) {
    // Animations du chapitre 8
}