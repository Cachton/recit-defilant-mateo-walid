// js/chapitres/ch-06.js
// Chapitre 6 : Réinventer le jeu — Walid

import { observerUneFois } from "../outils.js";

export function createMedia(chapter) {
    const texteConsoles = chapter.texte?.[0] || "";
    const pokemonTexte = chapter.contenu?.pokemonTexte || "";
    const images = chapter.contenu?.images || [];
    const imagesMarkup = images.map((image) => `
                <img
                    class="console ${image.classe}"
                    src="./${image.src}"
                    alt="${image.alt}"
                >
    `).join("");

    return `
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

export function animate(section, chapter) {
    const scene = section.querySelector(".reinventer-jeu");
    const pokemonStage = section.querySelector(".pokemon-stage");
    const pokemonGrid = section.querySelector(".pokemon-grid");
    const [ds, wii] = section.querySelectorAll(".reinventer-jeu > .console");
    const texte = section.querySelector(".consoles-texte");
    const pokemonTitle = section.querySelector(".pokemon-stage h3");
    const pokemonLinkText = section.querySelector(".pokemon-lien-nintendo");

    if (!scene || !pokemonStage || !pokemonGrid || !ds || !wii || !texte || !pokemonTitle || !pokemonLinkText) {
        return;
    }

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: scene,
            start: "top top",
            end: "+=3000",
            scrub: 1.2,
            pin: scene,
            invalidateOnRefresh: true,
            markers: false
        }
    });

    tl.fromTo(ds,
        { xPercent: 140, opacity: 1, scale: 0.9 },
        { xPercent: 0, opacity: 1, scale: 1, duration: 1.2 }
    );

    tl.to(ds,
        {
            x: () => -window.innerWidth * 1.35,
            opacity: 0.9,
            duration: 1.1
        }
    );

    tl.fromTo(wii,
        { xPercent: 150, opacity: 1, scale: 0.88 },
        { xPercent: 0, opacity: 1, scale: 1, duration: 1.2 }
    );

    tl.to(wii,
        {
            x: () => -window.innerWidth * 1.35,
            opacity: 0.9,
            duration: 1.1
        }
    );

    tl.fromTo(texte,
        { x: 520, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2 }
    );

    tl.to(texte, {
        opacity: 1,
        duration: 0.8
    });

    tl.to({}, {
        duration: 1.8
    });

    let pokemonLoaded = false;
    const loadPokemons = () => {
        if (pokemonLoaded) {
            return;
        }
        pokemonLoaded = true;

        fetch("https://pokeapi.co/api/v2/pokemon?limit=6")
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Erreur PokéAPI: ${response.status}`);
                }
                return response.json();
            })
            .then((data) => Promise.all(data.results.map((pokemon) => fetch(pokemon.url).then((response) => {
                if (!response.ok) {
                    throw new Error(`Erreur PokéAPI détail: ${response.status}`);
                }
                return response.json();
            }))))
            .then((pokemons) => {
                const cards = pokemons.map((pokemon) => {
                    const sprite = pokemon.sprites?.other?.["official-artwork"]?.front_default || pokemon.sprites?.front_default || "";
                    const name = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
                    return `
                        <li class="pokemon-card">
                            <img src="${sprite}" alt="${name}">
                            <span>${name}</span>
                        </li>
                    `;
                }).join("");

                pokemonGrid.innerHTML = cards;
            })
            .catch((error) => {
                console.error(error);
                pokemonGrid.innerHTML = `<li class="pokemon-error">Impossible de charger PokéAPI pour le moment.</li>`;
            });
    };

    observerUneFois(
        pokemonStage,
        () => loadPokemons(),
        "0px 0px 50% 0px",
        0
    );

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

    pokemonTl.fromTo(pokemonTitle,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7 }
    );

    pokemonTl.fromTo(pokemonGrid,
        { opacity: 0, y: 45 },
        { opacity: 1, y: 0, duration: 1 },
        "-=0.2"
    );

    pokemonTl.fromTo(pokemonLinkText,
        { opacity: 0, x: 120 },
        { opacity: 1, x: 0, duration: 0.9 },
        "-=0.4"
    );

    pokemonTl.to({}, {
        duration: 1.5
    });
}