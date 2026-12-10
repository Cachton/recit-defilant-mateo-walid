// Outils partagés par les chapitres

// Titre du chapitre
export function titreChapitre(chapter) {
    const numero = String(chapter.numero).padStart(2, "0");
    return `<h2>${numero} - ${chapter.titre}</h2>`;
}

// Paragraphes du chapitre
export function paragraphesChapitre(chapter) {
    return chapter.texte.map(texte => `<p>${texte}</p>`).join("");
}

export function observerUneFois(element, action, marge = "0px", threshold = 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            action(entry.target);
            observer.unobserve(entry.target);
        });
    }, {
        rootMargin: marge,
        threshold
    });

    observer.observe(element);
}
