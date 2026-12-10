// js/chapitres/ch-06.js
// Chapitre 6 : Réinventer le jeu, responsable : Walid

import { titreChapitre, observerUneFois } from "../outils.js";

// Retourne le HTML du chapitre : le titre, les consoles et leur texte, puis la section Pokémon
export function createMedia(chapter) {
    const ds = chapter.contenu.images[0];
    const wii = chapter.contenu.images[1];

    return `
        ${titreChapitre(chapter)}
        <div class="reinventer-jeu">
            <img class="console ${ds.classe}" src="./${ds.src}" alt="${ds.alt}">
            <img class="console ${wii.classe}" src="./${wii.src}" alt="${wii.alt}">
            <div class="consoles-texte">
                <p>${chapter.texte[0]}</p>
            </div>
        </div>
        <div class="pokemon-stage">
            <h3>1996 · Pokémon et Nintendo</h3>
            <ul class="pokemon-grid" aria-live="polite">
                <li class="pokemon-loading">Chargement des Pokémon...</li>
            </ul>
            <p class="pokemon-lien-nintendo">${chapter.contenu.pokemonTexte}</p>
        </div>
    `;
}

// Charge 6 Pokémon depuis PokéAPI et affiche une carte pour chacun
async function chargerPokemons(grille) {
    try {
        // 1. La liste de 6 Pokémon (nom et adresse de leurs détails)
        const reponse = await fetch("https://pokeapi.co/api/v2/pokemon?limit=6");
        if (!reponse.ok) {
            throw new Error("PokéAPI introuvable (" + reponse.status + ")");
        }
        const liste = await reponse.json();

        // 2. Le détail de chaque Pokémon, puis sa carte
        let cartes = "";
        for (const pokemon of liste.results) {
            const reponseDetail = await fetch(pokemon.url);
            const detail = await reponseDetail.json();

            const image = detail.sprites.other["official-artwork"].front_default;
            const nom = detail.name.charAt(0).toUpperCase() + detail.name.slice(1);

            cartes += `
                <li class="pokemon-card">
                    <img src="${image}" alt="${nom}">
                    <span>${nom}</span>
                </li>
            `;
        }

        grille.innerHTML = cartes;
    } catch (error) {
        console.error(error);
        grille.innerHTML = `<li class="pokemon-error">Impossible de charger PokéAPI pour le moment.</li>`;
    }
}

// Anime le chapitre : 2 zones épinglées (les consoles, puis les Pokémon)
export function animate(section, chapter) {
    const consolesZone = section.querySelector(".reinventer-jeu");
    const ds = section.querySelector(".console-ds");
    const wii = section.querySelector(".console-wii");
    const texte = section.querySelector(".consoles-texte");

    const pokemonZone = section.querySelector(".pokemon-stage");
    const pokemonTitre = section.querySelector(".pokemon-stage h3");
    const pokemonGrille = section.querySelector(".pokemon-grid");
    const pokemonTexte = section.querySelector(".pokemon-lien-nintendo");

    // Les Pokémon se chargent quand la section approche de l'écran (une seule fois)
    observerUneFois(pokemonZone, () => chargerPokemons(pokemonGrille), "0px 0px 50% 0px");

    // Mouvement réduit : rien n'est créé, tout reste à son état CSS (visible).
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ANIMATION 1 : les consoles passent l'une après l'autre, puis le texte apparaît.
        // Le CSS centre déjà les éléments : GSAP ne déplace que sur l'axe x (en vw, donc responsive).
        const tl1 = gsap.timeline({
            scrollTrigger: {
                trigger: consolesZone,
                start: "top top",
                end: "+=3000",
                scrub: 1,
                pin: true,
                invalidateOnRefresh: true // recalcule les vw si l'écran change de taille
            }
        });

        // Une console arrive de la droite, fait une pause au centre, puis repart vers la gauche
        function passage(element) {
            tl1.from(element, { x: "110vw", duration: 1 });
            tl1.to({}, { duration: 1 });
            tl1.to(element, { x: "-110vw", duration: 1 });
        }

        passage(ds);
        passage(wii);

        tl1.from(texte, { opacity: 0, y: 30, duration: 1 });
        tl1.to({}, { duration: 1.5 }); // pause : le texte reste affiché

        // ANIMATION 2 : les Pokémon (SplitText sur le titre)
        const tl2 = gsap.timeline({
            scrollTrigger: {
                trigger: pokemonZone,
                start: "top top",
                end: "+=2200",
                scrub: 1.1,
                pin: true,
                invalidateOnRefresh: true
            }
        });

        // Le titre est découpé en lettres, qui apparaissent une après l'autre
        const titreLettres = SplitText.create(pokemonTitre, { type: "words, chars" });

        tl2.from(titreLettres.chars, { y: 40, opacity: 0, stagger: 0.04, duration: 0.5 });
        tl2.from(pokemonGrille, { opacity: 0, y: 45, duration: 1 }, "-=0.2");
        tl2.from(pokemonTexte, { opacity: 0, x: 120, duration: 0.9 }, "-=0.4");
        tl2.to({}, { duration: 1.5 }); // pause finale
    });
}
