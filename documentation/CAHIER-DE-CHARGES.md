
# Cahier de charges : Nintendo — Des cartes à jouer aux mondes virtuels

**Équipe** : [Prénom Nom], [Prénom Nom]  
**Thème** : Mini-documentaire historique et interactif sur l'entreprise de jeux-vidéos Nintendo.  
**Brainstorm FigJam** : [https://teams.microsoft.com/l/message/19:739db1a3-e292-4c35-b8ca-8660c244a2dc_a761fd56-8ad4-4d56-8850-eba42a241b3e@unq.gbl.spaces/1792530692851?context=%7B%22contextType%22%3A%22chat%22%7D]  

**Storyboard Figma** : [https://teams.microsoft.com/l/message/19:739db1a3-e292-4c35-b8ca-8660c244a2dc_a761fd56-8ad4-4d56-8850-eba42a241b3e@unq.gbl.spaces/1792531076450?context=%7B%22contextType%22%3A%22chat%22%7D]

## 1. Le concept

Ce récit défilant présente l'évolution de Nintendo, depuis sa création au Japon en 1889 jusqu'à ses consoles et univers vidéoludiques modernes. Le visiteur découvre les grandes étapes de son histoire, ses innovations et les personnages qui ont contribué à sa popularité. Le récit utilise des images, des animations, des sons et des transitions pour rendre l'histoire plus immersive. Il s'adresse principalement aux amateurs de jeux vidéo, aux passionnés de technologie et au grand public.

**En une phrase** : Découvrir comment Nintendo est passée d'une entreprise de cartes à jouer à une marque emblématique du jeu vidéo.

## 2. Le storyboard

Le récit commence en 1889 avec la fabrication de cartes à jouer japonaises, puis présente progressivement les premières expériences de Nintendo dans le domaine du divertissement électronique. Le point culminant se situe avec l'évolution des consoles et l'apparition d'univers emblématiques comme Mario et Zelda. Le récit se termine avec les consoles modernes et une réflexion sur la capacité de Nintendo à renouveler l'expérience du jeu vidéo.

**Lien Figma** : [https://teams.microsoft.com/l/message/19:739db1a3-e292-4c35-b8ca-8660c244a2dc_a761fd56-8ad4-4d56-8850-eba42a241b3e@unq.gbl.spaces/1792531076450?context=%7B%22contextType%22%3A%22chat%22%7D]

## 3. Les chapitres

| # | Titre | Ce que le chapitre raconte | Animation signature | Technique | Médias | Responsable |
|---|---|---|---|---|---|---|
| 1 | Aux origines de Nintendo | La création de l'entreprise en 1889 et la fabrication de cartes Hanafuda au Japon. | Des cartes apparaissent et se dispersent au défilement. | CSS au défilement | Photos de cartes, illustration du Japon, texture papier | [Walid] |
| 2 | À la recherche de nouvelles idées | L'entreprise diversifie ses activités avant de se lancer dans le divertissement électronique. | Une frise chronologique fait apparaître les dates importantes. | IntersectionObserver | Images d'archives, dates, illustrations | [Mateo] |
| 3 | L'arrivée dans le jeu vidéo | Les premières consoles et les jeux d'arcade, notamment Donkey Kong en 1981. | Une scène inspirée des jeux d'arcade se construit progressivement. | GSAP + ScrollTrigger | Images d'arcade, personnages, éléments pixelisés | [Walid] |
| 4 | La naissance d'une icône | La NES, Mario et l'importance des jeux Nintendo dans les années 1980. | Une composition pixelisée évolue vers une image complète. | CSS au défilement | NES, Mario, captures ou illustrations autorisées | [Mateo] |
| 5 | Jouer partout | Le Game Boy et l'évolution du jeu vidéo portable. | Une console portable reste épinglée pendant que le décor change. | GSAP + ScrollTrigger | Game Boy, Tetris, images de jeux portables | [Mateo] |
| 6 | Réinventer le jeu | Les innovations de la Wii et de la Nintendo DS et les nouvelles façons de jouer. | Les éléments d'une manette et d'un écran apparaissent successivement. | IntersectionObserver | Wii, DS, schémas des commandes | [Walid] |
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
| Média animable 2 : [cartes,console,mario,donkeykong] | [Walid] | image webp , arrière-plan |
| Composant Vue : [navigateur de chapitres ou barre de progression] | [Walid] | |
| *Fetch* externe et dataviz | [Mateo] [walid]| J'ai fetch une base de données de cartes pokemons et elles s'affichent au bas de ma page | Walid : J'ai fetch  base de données des images et des noms des pokémons
| Chargement des chapitres (JSON) | [Mateo] | |
| Structure commune (HTML, CSS de base, mise en page) | [Ensemble] | |



## 5. Le modèle de données


À déterminer:

```json
{
  "id": ,
  "titre": "",
  "texte": "...",
  "medias": [
    { "type": "image", "src": "assets/images/", "alt": "..." }
  ]
}
```



## 6. La dataviz

- **Chapitre** : 8
- **Genre de données souhaitées** : Ventes mondiales des consoles Nintendo, en unités, pour comparer quelques générations de consoles.
- **Ce qu'elles racontent dans le récit** : Le graphique permettra de comparer le succès commercial de différentes consoles et de montrer que l'évolution de Nintendo ne suit pas une progression identique à chaque génération.
- **Pistes d'API, si vous en avez trouvé** : À trouver encore.

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
| Cartes Hanafuda | 1 | Archives officielles ou banque d'images autorisée | WebP | [Walid] |
| Frise chronologique | 2 | Création graphique originale |  | [Mateo] |
| Console d'arcade Donkey Kong | 3 | Source officielle ou image autorisée ou création original | WebP | [Walid] |
| NES et Mario | 4 | Source officielle ou image autorisé ou création original | WebP | [Walid] |
| Game Boy | 5 | Source officielle ou image autorisée  ou création original | WebP | [Mateo] |
| Wii et Nintendo DS | 6 | Source officielle ou image autorisée ou création original | WebP | [Mateo] |
| Consoles et graphique de ventes | 7 | Nintendo Relations  à déterminer | [Mateo] |
| Frise récapitulative | 8 | à déterminer | | [Mateo] |

**Médias animables choisis :**
- [Mateo] : images 3D animées et spritsheet au défilement 
- [Walid] : animation d'images en webp  au défilment ,

## 8. Les choix technologiques

- **GSAP + ScrollTrigger** : Permet de synchroniser des animations avec le défilement, notamment pour les consoles épinglées et les transitions entre les époques.

- **Hébergement** : GitHub Pages sera utilisé pour publier le prototype et permettre à l'équipe ainsi qu'à l'enseignante de le consulter dans un navigateur.
- **Autres — À déterminer.
- **Autres — Chart.js** : À déterminer. 

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 novembre)

| Semaine | [Walid] | [Mateo] |
|---|---|---|
| 23 oct. au 27 oct. | Recherche historique, rédaction des premiers chapitres et sélection des médias. | Création du storyboard et choix visuels. |
| 28 oct. au 3 nov. | Intégration des chapitres dans une version très primitive. |
| 4 nov. 10 nov. |  travail du format responsive. |
| 11 nov. | Intégration d'une première version beta avec tous les éléments nécessaires fonctionnels pour le projet. |

## 10. Les risques et le plan B

[2 ou 3 risques, et ce que vous couperez ou simplifierez si le temps manque. À déterminer. »]

- Régler les problêmes de complexité liés aux animations. Si une animation utilise une technique trop complexe à faire fonctionner, on peut la remplacer par du css de base quitte à ce que ca fonctionne.
- Récupération des infos API pour le graph. Si les infos sont introuvables ou pas updatés, on peut trouver des infos non updatés eet préciser la date de ces infos.
