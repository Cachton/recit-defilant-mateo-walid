
# Cahier de charges : Nintendo — Des cartes à jouer aux mondes virtuels

**Équipe** : [Walid Cheour], [Matéo Rodriguez Fontaine]  
**Thème** : Mini-documentaire historique et interactif sur l'entreprise de jeux-vidéos Nintendo.  
**Brainstorm FigJam** : [https://teams.microsoft.com/l/message/19:739db1a3-e292-4c35-b8ca-8660c244a2dc_a761fd56-8ad4-4d56-8850-eba42a241b3e@unq.gbl.spaces/1792530692851?context=%7B%22contextType%22%3A%22chat%22%7D]  

**Storyboard Figma** : [https://teams.microsoft.com/l/message/19:739db1a3-e292-4c35-b8ca-8660c244a2dc_a761fd56-8ad4-4d56-8850-eba42a241b3e@unq.gbl.spaces/1792531076450?context=%7B%22contextType%22%3A%22chat%22%7D]

## 1. Le concept

Ce récit défilant retrace l'histoire de Nintendo, de ses débuts avec les cartes Hanafuda en 1889 jusqu'à la Switch 2. En huit chapitres, il suit la diversification de l'entreprise, son entrée dans le jeu vidéo, l'évolution de ses consoles et la place de franchises comme Mario et Pokémon. Le visiteur découvre comment Nintendo a renouvelé les façons de jouer et élargi son public au fil du temps. Les illustrations, les animations au défilement, la navigation par chapitres et la barre de progression rendent ce parcours historique immersif. Le récit s'adresse aux amateurs de jeux vidéo et de technologie, ainsi qu'à toute personne curieuse de l'histoire de Nintendo.

**En une phrase** : De la carte Hanafuda à la Switch 2, l'histoire de Nintendo est celle d'une entreprise qui n'a cessé de réinventer le jeu.

**Notre angle** : Raconter l'évolution de Nintendo à travers les façons de jouer qu'elle invente et les objets qui les incarnent, plutôt que de dresser une simple liste de consoles.

**Notre identité visuelle** : Une palette dominée par le noir, le blanc et le rouge, avec des titres en Oxanium, des textes en Helvetica Neue et des images de cartes, de jouets et de consoles. Ces contrastes et cette typographie techno évoquent l'univers du jeu vidéo tout en gardant le récit lisible.

**Notre moment surprenant** : Au chapitre 6, après la présentation de la DS et de la Wii, une grille de six Pokémon chargés depuis PokéAPI apparaît. Elle relie l'histoire des consoles à une franchise majeure de Nintendo.

## 2. Le storyboard

Le récit s'ouvre en 1889 sur la fabrication des cartes Hanafuda, puis évoque la diversification de Nintendo dans les jouets avant son entrée dans le jeu vidéo, marquée par Donkey Kong. Il suit l'évolution des consoles, de la NES et de la Game Boy aux innovations de la Nintendo DS et de la Wii, tout en montrant la place de Pokémon dans l'univers Nintendo. Il se conclut sur les consoles jusqu'à la Switch 2 et sur l'héritage des franchises de Nintendo, illustré par les cartes Pokémon.

**Lien Figma** : [https://teams.microsoft.com/l/message/19:739db1a3-e292-4c35-b8ca-8660c244a2dc_a761fd56-8ad4-4d56-8850-eba42a241b3e@unq.gbl.spaces/1792531076450?context=%7B%22contextType%22%3A%22chat%22%7D]

## 3. Les chapitres

| # | Titre | Ce que le chapitre raconte | Animation signature | Technique | Médias | Responsable |
|---|---|---|---|---|---|---|
| 1 | Aux origines de Nintendo | La création de l'entreprise en 1889 et la fabrication de cartes Hanafuda au Japon. | Des cartes apparaissent et se dispersent au défilement. | CSS au défilement | Photos de cartes, illustration du Japon, texture papier | [Walid] |
| 2 | À la recherche de nouvelles idées | L'entreprise diversifie ses activités avant de se lancer dans le divertissement électronique. | Une frise chronologique fait apparaître les dates importantes. | IntersectionObserver | Images d'archives, dates, illustrations | [Mateo] |
| 3 | L'arrivée dans le jeu vidéo | Les premières consoles et les jeux d'arcade, notamment Donkey Kong en 1981. | Une scène inspirée des jeux d'arcade se construit progressivement. | GSAP + ScrollTrigger | Images d'arcade, personnages, éléments pixelisés | [Walid] |
| 4 | La naissance d'une icône | La NES, Mario et l'importance des jeux Nintendo dans les années 1980. | Une composition pixelisée évolue vers une image complète. | CSS au défilement | NES, Mario, captures ou illustrations autorisées | [Mateo] |
| 5 | Jouer partout | Le Game Boy et l'évolution du jeu vidéo portable. | Une console portable reste épinglée pendant que le décor change. | GSAP + ScrollTrigger | Game Boy, Tetris, images de jeux portables | [Mateo] |
| 6 | Réinventer le jeu | Les nouvelles façons de jouer avec l'écran tactile de la DS et la détection de mouvement de la Wii, ainsi que la place de Pokémon dans l'univers Nintendo. | La DS et la Wii traversent l'écran successivement, puis une grille de six Pokémon apparaît. | GSAP + ScrollTrigger, IntersectionObserver et CSS au défilement | Nintendo DS, Wii et noms et illustrations de Pokémon chargés depuis PokéAPI | [Walid] |
| 7 | Un univers toujours plus grand | L'évolution des franchises et des consoles, jusqu'à la Nintendo Switch et la Switch 2. | Des images de consoles s'enchaînent dans une composition animée. | GSAP + ScrollTrigger | Consoles, jeux, données de ventes | [Walid] |
| 8 | L'héritage de Nintendo | Un bilan de l'évolution de Nintendo et de son influence sur le divertissement interactif. | Les grandes étapes se rassemblent dans une frise finale. | CSS au défilement | Frise chronologique, chiffres, images représentatives | [Mateo] |

**Règles d'animation :**
- Une seule animation signature par chapitre.
- Deux sections épinglées au maximum : chapitres 5 et 7.
- CSS au défilement, GSAP + ScrollTrigger et IntersectionObserver sont utilisés au moins une fois chacun.


## 4. La matrice de responsabilités

À déterminer.

| Élément | Responsable | Ce que ça comprend |
|---|---|---|
| Chapitres [2 4 5 8] | [Mateo] | Contenu, intégration, animations |
| Chapitres [1 3 6 7] | [Walid] | Contenu, intégration, animations |
| Média animable 1 : [Console(s)] | [Mateo] | Conception 3D et animation par frames |
| Média animable 2 : [cartes,consoles,mario,donkeykong] | [Walid] | images webp  |
| Composant Vue : [navigateur de chapitres et barre de progression] | [Walid] | |
| *Fetch* externe et dataviz | [Mateo] [walid]| J'ai fetch une base de données de cartes pokemons et elles s'affichent au bas de ma page | Walid : J'ai fetch aussi une base de données sur les images et des noms aux pokémons.
| Chargement des chapitres (JSON) | [Mateo] | |
| Structure commune (HTML, CSS de base, mise en page) | [Ensemble] | |



## 5. Le modèle de données

```json
{
  "id": ,
  "titre": "",
  "numero": ,
  "responsable": "",
  "texte": "...",
  "contenu": [
   "contenu": {
            "background": "assets/images/....",
            "image": "assets/images/......"
        }
  ],
}
```



## 6. La dataviz

- **Chapitre** : 8
- **Genre de données souhaitées** : Ventes mondiales des consoles Nintendo, en unités, pour comparer quelques générations de consoles.
- **Ce qu'elles racontent dans le récit** : Le graphique permettra de comparer le succès commercial de différentes consoles et de montrer que l'évolution de Nintendo ne suit pas une progression identique à chaque génération.
- **Pistes d'API, si vous en avez trouvé** : Api sur les images, noms et cartes de Pokémons.


- **Chapitre** : 6
- **Genre de données souhaitées** : Noms et illustrations officielles des six premiers Pokémon retournés par PokéAPI, présentés sous forme de cartes.
- **Ce qu'elles racontent dans le récit** : La grille illustre le lien entre Nintendo et Pokémon, une franchise lancée en 1996 sur Game Boy, et accompagne le passage sur son importance dans l'histoire de Nintendo.
- **Pistes d'API, si vous en avez trouvé** : PokéAPI v2 — liste des Pokémon (`https://pokeapi.co/api/v2/pokemon?limit=6`), puis données détaillées et illustrations officielles fournies par les URL de chaque Pokémon.




## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
| Cartes Hanafuda (la même image de boîte est affichée trois fois) | 1 | Illustration de boîte créée par IA (source indiquée dans le README) | WebP | [Walid] |
| Frise chronologique | 2 | Création graphique originale |  | [Mateo] |
| Logo Donkey Kong, cadre d'arcade, décor de scène, Donkey Kong et Mario | 3 | Images de jeux et éléments graphiques (sources indiquées dans le README) | WebP | [Walid] |
| Photo d'un magasin de jeux vidéo et spritesheet animée de la NES | 4 | Photo et illustration de la NES (sources indiquées dans le README) | JPEG et WebP | [Mateo] |
| Game Boy | 5 | Source officielle ou image autorisée  ou création original | WebP | [Mateo] |
| Nintendo DS, Wii et grille de six Pokémon (noms et illustrations officielles) | 6 | Images des consoles (sources indiquées dans le README) et PokéAPI | WebP et PNG (PokéAPI) | [Walid] |
| Grille animée de 11 consoles Nintendo avec leurs années de sortie | 7 | Illustrations pixelisées (sources indiquées dans le README) | WebP | [Walid] |
| Frise récapitulative | 8 | à déterminer | | [Mateo] |

**Médias animables choisis :**
- [Mateo] : images 3D animées et spritsheet au défilement 
- [Walid] : animation d'images en webp  au défilment ,

## 8. Les choix technologiques

- **GSAP + ScrollTrigger** : Anime les chapitres au défilement, notamment les scènes épinglées et l'arrivée des consoles.
- **SplitText** : Découpe le titre Pokémon du chapitre 6 en caractères pour l'animer.
- **IntersectionObserver** : Met à jour le chapitre actif dans la navigation et déclenche le chargement des Pokémon à l'approche de leur section.
- **Vue** : Gère la navigation entre les chapitres et la barre de progression.
- **CSS** : Complète les animations au défilement, avec prise en compte de la préférence de réduction des mouvements.
- **Données locales** : Les contenus des chapitres sont chargés depuis `data/data.json`.
- **API externes** : PokéAPI fournit les six Pokémon affichés au chapitre 6; TCGdex fournit une carte Pokémon affichée au chapitre 8.
- **Hébergement prévu** : GitHub Pages pour publier le site statique.
- **Dataviz** : Chart.js n'est pas utilisé; les contenus sont présentés sous forme de cartes Pokémon et de grille de consoles.

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 novembre)

| Semaine | [Walid] | [Mateo] |
|---|---|---|
| 23 oct. au 27 oct. | Recherche historique, rédaction des premiers chapitres et sélection des médias. | Création du storyboard et choix visuels. |
| 28 oct. au 3 nov. | Intégration des chapitres dans une version très primitive. |
| 4 nov. 10 nov. |  travail du format responsive. |
| 11 nov. | Intégration d'une première version beta avec tous les éléments nécessaires fonctionnels pour le projet. |

## 10. Les risques et le plan B

[2 ou 3 risques, et ce que vous couperez ou simplifierez si le temps manque.]

- Résoudre les difficultés liées à la complexité des animations. Si une animation est trop complexe à mettre en œuvre, la remplacer par une animation CSS plus simple.
- Récupérer les données de l'API pour le graphique. Si elles sont introuvables ou ne sont pas à jour, utiliser des données plus anciennes en précisant leur date.
