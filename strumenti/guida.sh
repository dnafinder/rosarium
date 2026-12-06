#!/bin/sh
# Copia i README in docs/guida/, da dove l'app li legge (pagina "Leggimi"). Va lanciato prima della pubblicazione.
cd "$(git rev-parse --show-toplevel)" || exit 1
mkdir -p docs/guida
cp README.md docs/guida/la.md
for l in it en fr es de nap; do cp "README.$l.md" "docs/guida/$l.md"; done
