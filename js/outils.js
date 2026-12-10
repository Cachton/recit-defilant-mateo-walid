// Outils partagés par les chapitres

// Titre du chapitre, par exemple « 06 - Réinventer le jeu ».
// Chaque createMedia() le place au début de son HTML.
export function titreChapitre(chapter) {
    const numero = String(chapter.numero).padStart(2, "0");
    return `<h2>${numero} - ${chapter.titre}</h2>`;
}

// Lance une action une seule fois, quand l'élément approche de l'écran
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
