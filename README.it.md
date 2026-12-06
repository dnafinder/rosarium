# <img src="docs/icon-192.png" alt="" height="44"> Rosarium

[Latine](README.md) · **Italiano** · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Napulitano](README.nap.md)

[![Apri l'app](https://img.shields.io/badge/Apri%20l%27app-Rosarium-ad1628)](https://dnafinder.github.io/rosarium/)

## 📖 Panoramica

Rosarium è una web app installabile che guida la recita del Santo Rosario in latino, con a fianco l’italiano, l’inglese, il francese, lo spagnolo o il tedesco. Nasce dal libretto *Ad Jesum per Mariam* di Giuseppe Cardillo ed è fedele alla tradizione preconciliare: testi e indulgenze sono riportati come nel libretto.

L'interfaccia è in italiano, inglese, francese, spagnolo o tedesco. L'app funziona nel browser, si può aggiungere alla schermata principale del telefono e, dopo la prima visita, va anche senza rete.

## ✨ Funzioni

- Guida schermata per schermata, dalla preparazione spirituale alle preghiere conclusive.
- Corona sullo schermo che accende il grano della preghiera in corso. I grani maggiori sono boccioli di rosa; le cinque decine hanno i colori del Rosario missionario di Fulton Sheen (1951): verde, rosso, bianco, blu, giallo.
- Misteri, antifona finale e aggiunte mariane scelti in base alla data.
- Calendario liturgico dal 2026 al 2060 (*Divino Afflatu*, 1954), con festa, grado, colore e commemorazioni. La fascia in cima all'app prende il colore del giorno.
- Libretto completo, sfogliabile per capitoli.
- Ripresa dal punto interrotto, oppure da capo.
- Latino con a fianco italiano, inglese, francese, spagnolo o tedesco, solo latino o solo la traduzione; quattro grandezze del testo; tema chiaro e notte.
- Le parti facoltative si possono escludere.
- Pagina con le quindici promesse del Rosario e con quelle di Fatima, dei primi sabati e di Pompei, con le fonti.
- Contatore delle indulgenze, secondo l’*Enchiridion Indulgentiarum* del 1952 (vedi sotto).
- Lo schermo resta acceso durante la recita, se il browser lo consente.

## 🧭 Regole di scelta

**Misteri**

| Giorno | Misteri |
| --- | --- |
| Lunedì, giovedì | Gaudiosi |
| Martedì, venerdì | Dolorosi |
| Mercoledì, sabato | Gloriosi |
| Domenica, in Avvento e da Natale a Settuagesima | Gaudiosi |
| Domenica, da Settuagesima a Pasqua | Dolorosi |
| Domenica, nel resto dell’anno | Gloriosi |
| Giovedì, Venerdì e Sabato Santo | Dolorosi |

**Antifona mariana finale**

| Periodo | Blocco |
| --- | --- |
| Dalla vigilia della I domenica d’Avvento al 24 dicembre | Avvento |
| Dal 25 dicembre al 1º febbraio | Natale |
| Dal 2 febbraio al Mercoledì Santo | Purificazione |
| Triduo Sacro | Nessuna |
| Dalla domenica di Pasqua, per 55 giorni | Tempo pasquale |
| Resto dell’anno | Dopo Pentecoste |

**Feste mariane.** Le preghiere per le feste della Beata Vergine si aggiungono nei giorni che il calendario segna come mariani (escluso l'ufficio di Santa Maria in sabato) e sempre l'8 maggio (Madonna di Pompei).

## 🎛️ Opzioni e indulgenze

**Opzioni.** Dalla schermata iniziale tocca *Opzioni*.

- Lingua accanto al latino; latino e traduzione, solo latino o solo traduzione; quattro grandezze del testo; tema (come il telefono, chiaro, notte).
- Parti facoltative, da togliere o lasciare: preparazione spirituale, preghiere introduttive, Litanie Lauretane, litania domenicana, «O gloriosa Domina» con le nove Ave, preci conclusive, preghiere per le anime del Purgatorio, Anima Christi e cinque Piaghe, orazione per il Sommo Pontefice, Pange lingua e Lodi divine. Restano sempre il Rosario, il Magnificat, l’antifona del giorno e il Segno della Croce.
- Bonus per le indulgenze: in pubblico, dopo la santa Comunione, davanti al Santissimo Sacramento. Vanno spuntati solo se valgono per la recita che stai per fare e si tolgono da soli a fine recita.

**Contatore delle indulgenze.** Segue l’*Enchiridion Indulgentiarum* del 1952, come il libretto. Compare nella schermata iniziale dopo la prima recita finita; toccandolo si apre la pagina con il totale e il pulsante per azzerare.

- Conta una volta ogni volta che arrivi in fondo al Rosario, dall’inizio al Segno della Croce finale. Le parti facoltative non entrano nel conto; se ti fermi a metà non si conta niente.
- Per ogni preghiera prende la concessione base, più i bonus che dipendono dalla data (maggio, ottobre, novembre, festa degli Angeli Custodi) o dalle spunte.
- Si conta una sola plenaria al giorno (can. 928 del Codice del 1917). La plenaria concessa alle preghiere «ripetute ogni giorno per un mese intero» (per il Rosario il n. 395) viene assegnata l’ultimo giorno del mese, se il Rosario è stato recitato per intero ogni giorno.
- Le condizioni consuete (confessione sacramentale, santa Comunione, preghiera secondo le intenzioni del Sommo Pontefice) restano a carico del fedele: il contatore si fida di te. I dati restano sul dispositivo.

## 📲 Installazione

1. Apri <https://dnafinder.github.io/rosarium/> sul telefono.
2. Nel menu del browser scegli *Aggiungi a schermata Home* o *Installa app*.

Dopo un aggiornamento chiudi e riapri l'app. Due volte, se compare ancora la versione vecchia.

## ⚙️ Requisiti

**Per usare l'app** basta un browser recente: nessun account, nessun programma sul server. Opzioni e punto di ripresa restano sul dispositivo.

**Per rigenerare i dati** (facoltativo):

- Python 3 con `python-docx`, `lxml` e `Pillow`;
- il DOCX originale del libretto, che non è nel repository.

## 🚀 Uso

Nella schermata iniziale tocca *Inizia il Rosario*, poi *Avanti*; durante la decina ogni tocco conta un'*Ave*. *Calendario* apre qualsiasi giorno dal 2026 al 2060.

Per provare l’app sul computer:

```bash
python3 -m http.server -d docs 8000
```

<http://localhost:8000/>

Per estrarre di nuovo testi e immagini dal DOCX:

```bash
python3 strumenti/estrai.py path/to/Ad_Jesum_per_Mariam.docx
```

Per rigenerare il calendario:

1. In GitHub, *Actions* → *Calendario liturgico* → *Run workflow*, scegliendo gli anni.
2. `python3 strumenti/converti.py`
3. Copia `calendario/*.json` in `docs/cal/`.

L'app memorizza gli anni 2026–2060. Per un intervallo diverso vanno modificati anche `docs/sw.js` e `docs/app.js`.

**Struttura del repository**

| Percorso | Contenuto |
| --- | --- |
| `docs/` | L’app pubblicata (GitHub Pages) |
| `calendario/` | Calendario generato, grezzo e JSON |
| `strumenti/` | Estrazione dei testi e conversione del calendario |
| `.github/workflows/` | Generazione del calendario, avviata a mano |

## 📝 Note

- Il calendario è quello universale, senza propri locali o domenicani. È stato controllato a campione, non confrontato riga per riga con un *Ordo* stampato. I nomi delle feste sono in latino.
- Comprende la festa di Maria Regina, istituita nell'ottobre 1954.
- Prima di ogni pubblicazione si lanciano `strumenti/guida.sh` (copia i README in `docs/guida/`, da cui l'app li legge nella pagina *Leggimi*) e `strumenti/stampa.sh` (aumenta la versione in `docs/versione.js`), altrimenti i telefoni tengono i file vecchi.
- L'indice del libretto cartaceo non compare nell'app.

## 📚 Citazione

Cardillo, G. (2026). *Rosarium: Ad Jesum per Mariam* [Web app]. GitHub. <https://github.com/dnafinder/rosarium>

## 👤 Autore

**Giuseppe Cardillo**  
GitHub: [dnafinder](https://github.com/dnafinder)

## ⚖️ Licenza

Il codice dell'app e il materiale originale di Giuseppe Cardillo (ordinamento e impaginazione del libretto, traduzioni di Efesini e del Salmo 90, fotografie) sono distribuiti con licenza [Creative Commons Attribuzione - Non commerciale - Non opere derivate 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/) (CC BY-NC-ND 4.0). Chiunque può usarli e condividerli, a queste condizioni:

- citare **Giuseppe Cardillo**, con il collegamento a questo repository;
- nessun uso commerciale;
- nessuna distribuzione di versioni modificate.

Restano fuori da questa licenza:

- **Calendario:** generato con [Divinum Officium](https://github.com/DivinumOfficium/divinum-officium), MIT ([copia inclusa](calendario/LICENSE-DivinumOfficium)).
- **Testi inglese, francese, spagnolo e tedesco:** dove c’era, il testo è preso da [Divinum Officium](https://github.com/DivinumOfficium/divinum-officium) (MIT); per l’inglese anche da *The Raccolta* (1910) e dalla versione Douay-Rheims; il resto è tradotto da Claude (intelligenza artificiale) e va riletto. La provenienza di ogni testo è indicata nei file di [strumenti/lingue](strumenti/lingue).
- **Testi e immagini di terzi:** fonti, autori e licenze sono nel libretto, capitoli *Fonti* e *Crediti e licenze*. Le opere di pubblico dominio restano tali; le immagini con licenza Creative Commons (CC BY-SA 4.0, CC BY-SA 3.0 AT, CC BY 2.5) conservano le proprie condizioni.

---

*Ad majorem Dei gloriam.*
