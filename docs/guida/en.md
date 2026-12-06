# <img src="docs/icon-192.png" alt="" height="44"> Rosarium

[Latine](README.md) · [Italiano](README.it.md) · **English** · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Napulitano](README.nap.md)

[![Open the app](https://img.shields.io/badge/Open%20the%20app-Rosarium-ad1628)](https://dnafinder.github.io/rosarium/)

## 📖 Overview

Rosarium is an installable web app that guides the recitation of the Holy Rosary in Latin, with Italian, English, French, Spanish or German alongside. It is built on the booklet *Ad Jesum per Mariam* by Giuseppe Cardillo and follows the pre-conciliar tradition: texts and indulgences are reproduced as they appear in the booklet.

The interface is in Italian, English, French, Spanish or German. The app works in the browser, can be added to the phone's home screen and runs offline after the first visit.

## ✨ Features

- Screen-by-screen guide through the whole recitation, from the spiritual preparation to the closing prayers.
- On-screen rosary that lights up the bead of the current prayer. Larger beads are rosebuds; the five decades use the colours of Fulton Sheen's World Mission Rosary (1951): green, red, white, blue, yellow.
- Mysteries, closing antiphon and Marian additions chosen automatically from the date.
- Liturgical calendar from 2026 to 2060 (*Divino Afflatu*, 1954), with feast, rank, colour and commemorations. The top band of the app takes the colour of the day.
- Full booklet, browsable by chapter.
- Resume where you left off, or start again.
- Latin with Italian, English, French, Spanish or German alongside, Latin only or translation only; four text sizes; light and night themes.
- Optional parts of the recitation can be switched off.
- A page with the fifteen promises of the Rosary and those of Fatima, the First Saturdays and Pompeii, with sources.
- Indulgence counter, following the 1952 *Enchiridion Indulgentiarum* (see below).
- The screen stays on during the recitation, where the browser allows it.

## 🧭 Selection Logic

**Mysteries**

| Day | Mysteries |
| --- | --- |
| Monday, Thursday | Joyful |
| Tuesday, Friday | Sorrowful |
| Wednesday, Saturday | Glorious |
| Sunday, in Advent and from Christmas until Septuagesima | Joyful |
| Sunday, from Septuagesima until Easter | Sorrowful |
| Sunday, rest of the year | Glorious |
| Holy Thursday, Good Friday, Holy Saturday | Sorrowful |

**Final Marian antiphon**

| Period | Block |
| --- | --- |
| From the eve of the first Sunday of Advent to 24 December | Advent |
| From 25 December to 1 February | Christmas |
| From 2 February to Holy Wednesday | Purification |
| Sacred Triduum | None |
| From Easter Sunday for 55 days | Eastertide |
| Rest of the year | After Pentecost |

**Marian feasts.** The prayers for the feasts of the Blessed Virgin are added on the days marked as Marian in the calendar (the Saturday office of Our Lady excluded) and always on 8 May (Our Lady of Pompeii).

## 🎛️ Options and indulgences

**Options.** On the home screen tap *Opzioni*.

- Language next to Latin; Latin and translation, Latin only or translation only; four text sizes; theme (as the phone, light, night).
- Optional parts, to keep or to drop: spiritual preparation, introductory prayers, Litany of Loreto, Dominican litany, “O gloriosa Domina” with the nine Aves, concluding prayers, prayers for the souls in Purgatory, Anima Christi and the five Wounds, prayer for the Supreme Pontiff, Pange lingua and Divine Praises. The Rosary, the Magnificat, the antiphon of the day and the Sign of the Cross are always there.
- Bonuses for indulgences: in public, after Holy Communion, before the Blessed Sacrament. Tick them only if they apply to the recitation you are about to make; they clear themselves at the end.

**Indulgence counter.** It follows the 1952 *Enchiridion Indulgentiarum*, as the booklet does. It appears on the home screen after the first finished recitation; tapping it opens the page with the total and a button to reset it.

- It counts once each time you reach the end of the Rosary, from the beginning to the final Sign of the Cross. Optional parts are left out of the count; if you stop halfway, nothing is counted.
- For each prayer it takes the basic grant, plus the bonuses tied to the date (May, October, November, feast of the Guardian Angels) or to the ticks.
- Only one plenary indulgence a day is counted (canon 928 of the 1917 Code). The plenary granted to prayers “repeated every day for a whole month” (for the Rosary, no. 395) is awarded on the last day of the month, if the whole Rosary was prayed every day.
- The usual conditions (sacramental confession, Holy Communion, prayer for the intentions of the Supreme Pontiff) remain the faithful’s own: the counter trusts you. Data stay on the device.

## 📲 Installation

1. Open <https://dnafinder.github.io/rosarium/> on your phone.
2. In the browser menu choose *Add to Home screen* or *Install app*.

After an update, close and reopen the app. Twice, if the old version is still showing.

## ⚙️ Requirements

**To use the app:** a recent web browser. No account, no server-side code. Settings and the resume point are stored only on the device.

**To rebuild the data** (optional):

- Python 3 with `python-docx`, `lxml` and `Pillow`;
- the source DOCX of the booklet, which is not part of this repository.

## 🚀 Usage

On the home screen tap *Inizia il Rosario*, then *Avanti* to move on; during a decade each tap counts one *Ave*. *Calendario* opens any day between 2026 and 2060.

To try the app locally:

```bash
python3 -m http.server -d docs 8000
```

then open <http://localhost:8000/>.

To extract texts and images again from the DOCX:

```bash
python3 strumenti/estrai.py path/to/Ad_Jesum_per_Mariam.docx
```

To rebuild the calendar:

1. In GitHub, *Actions* → *Calendario liturgico* → *Run workflow*, choosing the years.
2. `python3 strumenti/converti.py`
3. Copy `calendario/*.json` into `docs/cal/`.

The app caches the years 2026–2060. A different range also requires changes to `docs/sw.js` and `docs/app.js`.

**Repository layout**

| Path | Content |
| --- | --- |
| `docs/` | The published app (GitHub Pages) |
| `calendario/` | Generated calendar, raw and JSON |
| `strumenti/` | Text extraction and calendar conversion |
| `.github/workflows/` | Calendar generation, run by hand |

## 📝 Notes

- The calendar is the universal one: it has no local or Dominican propers. It has been spot-checked, not collated line by line against a printed *Ordo*. Feast names are in Latin.
- It includes the Queenship of Mary, instituted in October 1954.
- Before each publication run `strumenti/guida.sh` (copies the READMEs into `docs/guida/`, where the app reads them for the *Read me* page) and `strumenti/stampa.sh` (raises the version in `docs/versione.js`), otherwise installed phones keep the cached files.
- The booklet's paper index is not shown in the app.

## 📚 Citation

Cardillo, G. (2026). *Rosarium: Ad Jesum per Mariam* [Web app]. GitHub. <https://github.com/dnafinder/rosarium>

## 👤 Author

**Giuseppe Cardillo**  
GitHub: [dnafinder](https://github.com/dnafinder)

## ⚖️ License

The app code and Giuseppe Cardillo's original material (arrangement and layout of the booklet, his translations of Ephesians and Psalm 90, his photographs) are released under [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International](https://creativecommons.org/licenses/by-nc-nd/4.0/) (CC BY-NC-ND 4.0). Anyone may use and share them, provided that they:

- credit **Giuseppe Cardillo**, with a link to this repository;
- do not use them for commercial purposes;
- do not distribute modified versions.

Not covered by this licence:

- **Calendar:** generated with [Divinum Officium](https://github.com/DivinumOfficium/divinum-officium), MIT License ([copy included](calendario/LICENSE-DivinumOfficium)).
- **English, French, Spanish and German texts:** taken from [Divinum Officium](https://github.com/DivinumOfficium/divinum-officium) (MIT) wherever available; the English also from *The Raccolta* (1910) and the Douay-Rheims version; the rest was translated by Claude (AI) and still needs review. The source of each text is recorded in the files of [strumenti/lingue](strumenti/lingue).
- **Third-party texts and images:** sources, authors and licences are listed in the booklet, chapters *Fonti* and *Crediti e licenze*. Public domain works remain in the public domain; images under Creative Commons licences (CC BY-SA 4.0, CC BY-SA 3.0 AT, CC BY 2.5) keep their own terms.

---

*Ad majorem Dei gloriam.*
