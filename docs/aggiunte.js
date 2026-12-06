// Blocchi aggiunti a mano, fuori da data.js (che si rigenera dal DOCX con strumenti/estrai.py).
// Vanno aggiunti anche al DOCX sorgente; DOPO dice dopo quale blocco di data.js si inseriscono.
Object.assign(BLOCKS, {
  '469a': { p: '<p class="c"><span class="b red h">Christus vincit, Christus regnat, Christus ímperat.</span></p>' },
  '469b': { p: '<p class="c"><span class="i teal h">Cristo vince, Cristo regna, Cristo impera.</span></p>' },
});
const DOPO = { 469: ['469a', '469b'] };
