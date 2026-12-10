//permet de générer le titre d'un chapitre avec son numéro et son titre.
export function titreChapitre(chapter) {
    const numero = String(chapter.numero).padStart(2, "0");
    return `<h2>${numero} - ${chapter.titre}</h2>`;
}

// permet de détecter un élément une seule fois quand l'élément approche de l'écran.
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


// il y a deux fonctions dans le fichier outil.js : titreChapitre et observerUneFois.

