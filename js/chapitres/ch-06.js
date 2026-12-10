// js/chapitres/ch-06.js
// Chapitre 6 : Réinventer le jeu — Walid

import { observerUneFois, titreChapitre } from "../outils.js";

// 1. createMedia : fabrique le HTML du chapitre 6 (ce qu'on voit)
export function createMedia(chapter) {
    // Données lues dans data.json (ch06)
    const texteConsoles = chapter.texte?.[0] || ""; //récupère le texte des consoles (DS, Wii)
    const pokemonTexte = chapter.contenu?.pokemonTexte || "";
    const images = chapter.contenu?.images || []; //récupère les images des consoles (DS, Wii)

    const ds = images[0];
    const wii = images[1];


    //permet de créer le HTML des images des consoles (DS et Wii)
    const imagesMarkup = `
    <img class="console ${ds.classe}" src="./${ds.src}" alt="${ds.alt}">

    <img class="console ${wii.classe}" src="./${wii.src}" alt="${wii.alt}">
`;

    //permet de créer le HTML final du chapitre 6 avec les consoles et la section Pokémon
    //on met les informations des texte et des images dans des balises html.
    return `
        ${titreChapitre(chapter)}
        <div class="ch06-stages">
            <div class="reinventer-jeu">
                ${imagesMarkup}
                <div class="consoles-texte">
                    <p>${texteConsoles}</p>
                </div>
            </div>


            <div class="pokemon-stage">
                <h3>1996 · Pokémon et Nintendo</h3>
                <ul class="pokemon-grid" aria-live="polite">
                    <li class="pokemon-loading">Chargement des Pokémon...</li>
                </ul>
                <p class="pokemon-lien-nintendo">${pokemonTexte}</p>
            </div>
        </div>
    `;
}

// 2. animate : animations au scroll (après que createMedia a créé le HTML)
export function animate(section, chapter) {
    // On récupère les éléments créés par createMedia pour les animer.()
    const scene = section.querySelector(".reinventer-jeu");
    const pokemonStage = section.querySelector(".pokemon-stage");
    //On sélectionne cette liste de Html et on la conserves dans une variable appelée PokemonGrid
    const pokemonGrid = section.querySelector(".pokemon-grid");
    // On récupère uniquement les deux images à l'intérieur de la scène.
    const [ds, wii] = section.querySelectorAll(".reinventer-jeu > .console");
    // On récupère uniquement le bloc contenant la description.
    const texte = section.querySelector(".consoles-texte");
    const pokemonTitle = section.querySelector(".pokemon-stage h3");
    const pokemonLinkText = section.querySelector(".pokemon-lien-nintendo");

    // Sécurité : si un élément manque, on ne fait rien
    if (!scene || !pokemonStage || !pokemonGrid || !ds || !wii || !texte || !pokemonTitle || !pokemonLinkText) {
        return;
    }

    // Mouvement réduit : rien n'est créé, tout reste à son état CSS (visible, voir ch-06.css).
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
    // ANIMATION 1 : scène épinglée. Le CSS centre déjà les consoles et le texte (grille),
    // donc GSAP n'a besoin d'animer que le déplacement horizontal (en vw = responsive).
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: scene,
            start: "top top",
            end: "+=3000",
            scrub: 1,
            pin: scene,
            invalidateOnRefresh: true
        }
    });

    // Une console : arrive de la droite, PAUSE au centre, repart vers la gauche
    const passage = (el) => {
        tl.fromTo(el, { x: "110vw" }, { x: 0, duration: 1 });
        tl.to({}, { duration: 1 }); // pause au milieu pour bien voir l'image
        tl.to(el, { x: "-110vw", duration: 1 });
    };

    passage(ds);
    passage(wii);

    // Le texte apparaît en fondu au centre puis reste affiché
    tl.fromTo(texte, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1 });
    tl.to({}, { duration: 1.5 });

    // ANIMATION 2 : section Pokémon (épinglée pendant 2200 px de scroll)
    const pokemonTl = gsap.timeline({
        scrollTrigger: {
            trigger: pokemonStage,
            start: "top top",
            end: "+=2200",
            scrub: 1.1,
            pin: pokemonStage,
            invalidateOnRefresh: true,
            markers: false
        }
    });

    // Étape 1 : effet SplitText, les lettres du titre apparaissent une après l'autre
    // (le titre est découpé en mots et en lettres ; GSAP le remet en un morceau tout seul avec matchMedia)
    const titreSplit = SplitText.create(pokemonTitle, { type: "words, chars" });
    pokemonTl.from(titreSplit.chars, {
        y: 40,
        opacity: 0,
        stagger: 0.04,
        duration: 0.5
    });

    // Étape 2 : la grille apparaît (démarre 0,2 s avant la fin du titre)
    pokemonTl.fromTo(pokemonGrid,
        { opacity: 0, y: 45 },
        { opacity: 1, y: 0, duration: 1 },
        "-=0.2"
    );

    // Étape 3 : le texte Nintendo arrive de la droite (démarre 0,4 s avant la fin)
    pokemonTl.fromTo(pokemonLinkText,
        { opacity: 0, x: 120 },
        { opacity: 1, x: 0, duration: 0.9 },
        "-=0.4"
    );

    // Étape 4 : pause finale (rien ne bouge)
    pokemonTl.to({}, {
        duration: 1.5
    });
    });

    // 3. Chargement des Pokémon depuis PokéAPI (une seule fois, même en mouvement réduit)
    let pokemonLoaded = false;
    const loadPokemons = () => {
        if (pokemonLoaded) {
            return;
        }
        pokemonLoaded = true;

        // Étape 1 : liste de 6 Pokémon (noms et liens) va chercher les informations de base depuis l'API PokéAPI et éxécute ce qui suit
        fetch("https://pokeapi.co/api/v2/pokemon?limit=6")
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Erreur PokéAPI: ${response.status}`);
                }
                return response.json();
            })

            // Étape 1 terminée : on a la liste de 6 Pokémon avec leurs liens

            // Étape 2 : récupérer les détails de chaque Pokémon
            .then((data) => {

                const pokemons = data.results;

                const demandes = pokemons.map((pokemon) => {

                    //permet d'afficher les images et de récupérer les détails des Pokémon.
                    return fetch(pokemon.url)
                        .then((response) => {

                            if (!response.ok) {
                                throw new Error(`Erreur PokéAPI détail: ${response.status}`);
                            }

                            return response.json();
                        });
                });

                return Promise.all(demandes);
            })




            // Étape 3 : créer les cartes des Pokémon
            .then((pokemons) => {

                const cards = pokemons.map((pokemon) => {

                    let sprite = pokemon.sprites?.other?.["official-artwork"]?.front_default;

                    // Si l'image officielle n'est pas disponible, on utilise l'image par défaut du Pokémon.
                    if (!sprite) {
                        sprite = pokemon.sprites?.front_default;
                    }

                    if (!sprite) {
                        sprite = "";
                    }
                    //permet de mettre en forme le nom du Pokémon avec une majuscule au début
                    const premiereLettre = pokemon.name.charAt(0).toUpperCase();
                    const resteDuNom = pokemon.name.slice(1);
                    const name = premiereLettre + resteDuNom;

                    return `
            <li class="pokemon-card">
                <img src="${sprite}" alt="${name}">
                <span>${name}</span>
            </li>
        `;
                });

                //permet d'afficher les cartes dans la grille HTML
                pokemonGrid.innerHTML = cards.join("");
            })

            // En cas d'erreur
            .catch((error) => {
                console.error(error);
                pokemonGrid.innerHTML = `<li class="pokemon-error">Impossible de charger PokéAPI pour le moment.</li>`;
            });
    };

    // Charger les Pokémon lorsque la section approche de l'écran
    observerUneFois(
        pokemonStage,
        () => loadPokemons(),
        "0px 0px 50% 0px",
        0
    );
}