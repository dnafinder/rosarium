#!/bin/sh
# Da lanciare a mano subito prima del commit che cambia docs/: aumenta il numero di versione
# e scrive in docs/versione.js il commit di partenza (HEAD) e la data.
cd "$(git rev-parse --show-toplevel)" || exit 1
n=$(sed -n 's/.*build: \([0-9]*\).*/\1/p' docs/versione.js)
printf "// Scritto da strumenti/stampa.sh prima di ogni pubblicazione. Non modificare a mano.\nconst APP = { build: %s, base: '%s', data: '%s' };\n" "$((n + 1))" "$(git rev-parse HEAD)" "$(date +%F)" > docs/versione.js
cat docs/versione.js
