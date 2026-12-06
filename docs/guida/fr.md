# <img src="docs/icon-192.png" alt="" height="44"> Rosarium

[Latine](README.md) · [Italiano](README.it.md) · [English](README.en.md) · **Français** · [Español](README.es.md) · [Deutsch](README.de.md) · [Napulitano](README.nap.md)

[![Ouvrir l’application](https://img.shields.io/badge/Ouvrir%20l%27application-Rosarium-ad1628)](https://dnafinder.github.io/rosarium/)

## 📖 Présentation

Rosarium est une application web installable qui guide la récitation du Saint Rosaire en latin, avec l’italien, l’anglais, le français, l’espagnol ou l’allemand en regard. Elle est tirée du livret *Ad Jesum per Mariam* de Giuseppe Cardillo et reste fidèle à la tradition préconciliaire : les textes et les indulgences sont reproduits tels qu’ils figurent dans le livret.

L’interface est en italien, anglais, français, espagnol ou allemand. L’application fonctionne dans le navigateur, peut être ajoutée à l’écran d’accueil du téléphone et fonctionne hors ligne après la première visite.

## ✨ Fonctions

- Guide écran par écran, de la préparation spirituelle aux prières finales.
- Chapelet à l’écran qui illumine le grain de la prière en cours. Les gros grains sont des boutons de rose ; les cinq dizaines portent les couleurs du chapelet missionnaire de Fulton Sheen (1951) : vert, rouge, blanc, bleu, jaune.
- Mystères, antienne finale et ajouts mariaux choisis selon la date.
- Calendrier liturgique de 2026 à 2060 (*Divino Afflatu*, 1954), avec fête, rang, couleur et commémoraisons. Le bandeau supérieur prend la couleur du jour.
- Livret complet, consultable par chapitres.
- Reprise là où l’on s’était arrêté, ou depuis le début.
- Latin avec italien, anglais, français, espagnol ou allemand en regard, latin seul ou traduction seule ; quatre tailles de texte ; thème clair et thème nuit.
- Les parties facultatives peuvent être exclues.
- Une page avec les quinze promesses du Rosaire et celles de Fatima, des premiers samedis et de Pompéi, avec les sources.
- Compteur des indulgences, selon l’*Enchiridion Indulgentiarum* de 1952 (voir ci-dessous).
- L’écran reste allumé pendant la récitation, si le navigateur le permet.

## 🧭 Règles de sélection

**Mystères**

| Jour | Mystères |
| --- | --- |
| Lundi, jeudi | Joyeux |
| Mardi, vendredi | Douloureux |
| Mercredi, samedi | Glorieux |
| Dimanche, pendant l’Avent et de Noël à la Septuagésime | Joyeux |
| Dimanche, de la Septuagésime à Pâques | Douloureux |
| Dimanche, le reste de l’année | Glorieux |
| Jeudi, Vendredi et Samedi saints | Douloureux |

**Antienne mariale finale**

| Période | Bloc |
| --- | --- |
| De la veille du Iᵉʳ dimanche de l’Avent au 24 décembre | Avent |
| Du 25 décembre au 1ᵉʳ février | Noël |
| Du 2 février au Mercredi saint | Purification |
| Triduum sacré | Aucune |
| À partir du dimanche de Pâques, pendant 55 jours | Temps pascal |
| Reste de l’année | Après la Pentecôte |

**Fêtes mariales.** Les prières des fêtes de la Sainte Vierge s’ajoutent les jours que le calendrier désigne comme mariaux (office de la Sainte Vierge le samedi excepté) et toujours le 8 mai (Notre-Dame de Pompéi).

## 🎛️ Options et indulgences

**Options.** Sur l’écran d’accueil, touchez *Opzioni*.

- Langue à côté du latin ; latin et traduction, latin seul ou traduction seule ; quatre tailles de texte ; thème (comme le téléphone, clair, nuit).
- Parties facultatives, à garder ou à retirer : préparation spirituelle, prières d’introduction, litanies de Lorette, litanie dominicaine, « O gloriosa Domina » avec les neuf Ave, prières de conclusion, prières pour les âmes du Purgatoire, Anima Christi et cinq Plaies, oraison pour le Souverain Pontife, Pange lingua et Louanges divines. Le Rosaire, le Magnificat, l’antienne du jour et le signe de croix restent toujours.
- Bonus pour les indulgences : en public, après la sainte Communion, devant le Saint-Sacrement. À cocher seulement s’ils valent pour la récitation que vous allez faire ; ils se décochent tout seuls à la fin.

**Compteur des indulgences.** Il suit l’*Enchiridion Indulgentiarum* de 1952, comme le livret. Il apparaît sur l’écran d’accueil après la première récitation terminée ; en le touchant, on ouvre la page avec le total et le bouton de remise à zéro.

- Il compte une fois chaque fois que vous arrivez au bout du Rosaire, du début jusqu’au signe de croix final. Les parties facultatives n’entrent pas dans le compte ; si vous vous arrêtez à mi-chemin, rien n’est compté.
- Pour chaque prière, il retient la concession de base, plus les bonus liés à la date (mai, octobre, novembre, fête des Saints Anges gardiens) ou aux cases cochées.
- On ne compte qu’une indulgence plénière par jour (can. 928 du Code de 1917). La plénière accordée aux prières « répétées chaque jour pendant un mois entier » (pour le Rosaire, le n° 395) est accordée le dernier jour du mois, si le Rosaire a été récité en entier chaque jour.
- Les conditions habituelles (confession sacramentelle, sainte Communion, prière aux intentions du Souverain Pontife) restent à la charge du fidèle : le compteur vous fait confiance. Les données restent sur l’appareil.

## 📲 Installation

1. Ouvrez <https://dnafinder.github.io/rosarium/> sur votre téléphone.
2. Dans le menu du navigateur, choisissez *Ajouter à l’écran d’accueil* ou *Installer l’application*.

Après une mise à jour, fermez et rouvrez l’application. Deux fois, si l’ancienne version s’affiche encore.

## ⚙️ Prérequis

**Pour utiliser l’application**, un navigateur récent suffit : aucun compte, aucun code côté serveur. Les réglages et le point de reprise restent sur l’appareil.

**Pour régénérer les données** (facultatif) :

- Python 3 avec `python-docx`, `lxml` et `Pillow` ;
- le fichier DOCX original du livret, absent de ce dépôt.

## 🚀 Utilisation

Sur l’écran d’accueil, touchez *Inizia il Rosario*, puis *Avanti* ; pendant la dizaine, chaque pression compte un *Ave*. *Calendario* ouvre n’importe quel jour entre 2026 et 2060.

Pour essayer l’application en local :

```bash
python3 -m http.server -d docs 8000
```

<http://localhost:8000/>

Pour extraire à nouveau textes et images du DOCX :

```bash
python3 strumenti/estrai.py path/to/Ad_Jesum_per_Mariam.docx
```

Pour régénérer le calendrier :

1. Dans GitHub, *Actions* → *Calendario liturgico* → *Run workflow*, en choisissant les années.
2. `python3 strumenti/converti.py`
3. Copiez `calendario/*.json` dans `docs/cal/`.

L’application met en cache les années 2026–2060. Un autre intervalle exige aussi de modifier `docs/sw.js` et `docs/app.js`.

**Organisation du dépôt**

| Chemin | Contenu |
| --- | --- |
| `docs/` | L’application publiée (GitHub Pages) |
| `calendario/` | Calendrier généré, brut et JSON |
| `strumenti/` | Extraction des textes et conversion du calendrier |
| `.github/workflows/` | Génération du calendrier, lancée à la main |

## 📝 Remarques

- Le calendrier est le calendrier universel, sans propres locaux ni dominicains. Il a été vérifié par sondage, non collationné ligne par ligne avec un *Ordo* imprimé. Les noms des fêtes sont en latin.
- Il comprend la fête de Marie Reine, instituée en octobre 1954.
- Avant chaque publication, lancer `strumenti/guida.sh` (copie les README dans `docs/guida/`, où l’app les lit pour la page *Lisez-moi*) et `strumenti/stampa.sh` (augmente la version dans `docs/versione.js`), sinon les téléphones conservent les anciens fichiers.
- La table du livret imprimé n’apparaît pas dans l’application.

## 📚 Citation

Cardillo, G. (2026). *Rosarium: Ad Jesum per Mariam* [Application web]. GitHub. <https://github.com/dnafinder/rosarium>

## 👤 Auteur

**Giuseppe Cardillo**  
GitHub: [dnafinder](https://github.com/dnafinder)

## ⚖️ Licence

Le code de l’application et le contenu original de Giuseppe Cardillo (composition et mise en page du livret, traductions de l’épître aux Éphésiens et du psaume 90, photographies) sont diffusés sous licence [Creative Commons Attribution - Pas d’Utilisation Commerciale - Pas de Modification 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/) (CC BY-NC-ND 4.0). Chacun peut les utiliser et les partager, à condition :

- de citer **Giuseppe Cardillo**, avec un lien vers ce dépôt ;
- de ne pas en faire un usage commercial ;
- de ne pas diffuser de versions modifiées.

Ne sont pas couverts par cette licence :

- **Calendrier :** généré avec [Divinum Officium](https://github.com/DivinumOfficium/divinum-officium), MIT ([copie jointe](calendario/LICENSE-DivinumOfficium)).
- **Textes anglais, français, espagnol et allemand :** repris de [Divinum Officium](https://github.com/DivinumOfficium/divinum-officium) (MIT) lorsqu’ils y figuraient ; l’anglais aussi de *The Raccolta* (1910) et de la version Douay-Rheims ; le reste est traduit par Claude (intelligence artificielle) et reste à relire. La provenance de chaque texte figure dans les fichiers de [strumenti/lingue](strumenti/lingue).
- **Textes et images de tiers :** sources, auteurs et licences figurent dans le livret, chapitres *Fonti* et *Crediti e licenze*. Les œuvres du domaine public le restent ; les images sous licence Creative Commons (CC BY-SA 4.0, CC BY-SA 3.0 AT, CC BY 2.5) conservent leurs propres conditions.

---

*Ad majorem Dei gloriam.*
