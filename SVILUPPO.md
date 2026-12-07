# Rosarium: note per chi sviluppa

Questo file è per chi modifica il codice o rigenera i dati. Per usare l'app basta il [README](README.it.md).

## Provare l'app sul computer

```bash
python3 -m http.server -d docs 8000
```

Poi apri <http://localhost:8000/>.

## Pubblicare una modifica

L'app è la cartella `docs/`, servita da GitHub Pages. Prima di ogni commit che la cambia, dalla radice del repository:

```bash
./strumenti/guida.sh   # copia i README in docs/guida/ (pagina "Leggimi" dell'app)
./strumenti/stampa.sh  # alza la versione in docs/versione.js e vi scrive il commit di partenza
```

Poi commit e push su `main`. Il service worker prende i file dalla rete per primi (con `cache: 'no-cache'`) e usa la cache solo se la rete manca o non risponde in 5 secondi; la cache serve quindi solo offline. Se si salta `stampa.sh`, la cache del service worker (`rosarium-<numero>`) non cambia e i telefoni tengono i file vecchi. Se si salta `guida.sh`, la pagina *Leggimi* mostra un README vecchio.

In fondo alla schermata iniziale l'app mostra versione, data e commit di partenza. Chiede a GitHub l'ultimo commit che ha toccato `docs/` e, se il suo genitore è quel commit di partenza, aggiunge ✓; altrimenti scrive che c'è una versione più nuova. I commit che toccano solo i README non cambiano il risultato.

## Dati e traduzioni

- `docs/data.js` è generato da `strumenti/estrai.py` a partire dal DOCX originale del libretto, che non è nel repository: `python3 strumenti/estrai.py percorso/Ad_Jesum_per_Mariam.docx`. Servono Python 3 con `python-docx`, `lxml` e `Pillow`. Le correzioni fatte a mano in `data.js` vanno riportate nel DOCX, altrimenti una nuova estrazione le cancella.
- `docs/aggiunte.js` contiene i blocchi aggiunti a mano fuori da `data.js` e sopravvive a una nuova estrazione. Oggi: l'acclamazione *Christus vincit* (`469a`, `469b`) sotto l'immagine di Cristo Re, in coda alle Lodi Divine. `DOPO` dice dopo quale blocco di `data.js` si inseriscono nel libretto. Vanno aggiunti anche al DOCX; la traduzione è in `strumenti/lingue/XX.txt` alla chiave `469b`.
  Contiene anche `CLAUSOLE`: la clausola di ciascun mistero (la, it, en, fr, es, de) che nella recita entra nell'Ave Maria dopo «Jesus»; la usa `sequenza()` con `[118, 0, 2, blocco del mistero]` e `conClausola()` in `app.js`. Non è nel DOCX: se cambia il titolo di un mistero va aggiornata a mano.
- `docs/tr-XX.js` (en, fr, es, de) sono generati da `strumenti/lingue.py` dai file `strumenti/lingue/XX.txt`: `python3 strumenti/lingue.py en fr es de`. Non si modificano a mano.
- Le scritte dell'interfaccia sono in `docs/ui.js`, con chiave il testo italiano.

## Calendario liturgico

Il calendario (*Divino Afflatu*, 1954) è generato con Divinum Officium. Per rigenerarlo:

1. In GitHub, *Actions* → *Calendario liturgico* → *Run workflow*, scegliendo gli anni.
2. `python3 strumenti/converti.py`
3. Copia `calendario/*.json` in `docs/cal/`.

L'app memorizza gli anni 2026–2060. Per un intervallo diverso vanno modificati anche `docs/sw.js` e `docs/app.js`.

## Struttura del repository

| Percorso | Contenuto |
| --- | --- |
| `docs/` | L'app pubblicata (GitHub Pages) |
| `docs/guida/` | Copie dei README, lette dalla pagina *Leggimi* |
| `calendario/` | Calendario generato, grezzo e JSON |
| `strumenti/` | Estrazione dei testi, traduzioni, conversione del calendario, `guida.sh`, `stampa.sh` |
| `.github/workflows/` | Generazione del calendario, avviata a mano |
