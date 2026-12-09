const $ = s => document.querySelector(s);
const main = $('#main'), piede = $('#piede');
const leggi = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const salva = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const OPZ = Object.assign({ lingua: 'due', volgare: 'it', corpo: 1, tema: 'auto', salta: [], bonus: [] }, leggi('opzioni', {}));
// lingua accanto al latino: i testi stanno in en.js, le scritte dell'app in ui-en.js; dove manca resta l'italiano
const LINGUE = [['it', 'Italiano', 'it-IT'], ['en', 'English', 'en-GB'], ['fr', 'Français', 'fr-FR'], ['es', 'Español', 'es-ES'], ['de', 'Deutsch', 'de-DE']];
const volgare = () => LINGUE.some(l => l[0] === OPZ.volgare) ? OPZ.volgare : 'it';
const trad = () => window.TR?.[volgare()];
const t = s => window.UI?.[volgare()]?.[s] ?? s;
const testo = (chiave, originale) => trad()?.[chiave] ?? originale;
const luogo = () => LINGUE.find(l => l[0] === volgare())[2];
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// numeri = posizione del blocco nel documento di origine (vedi strumenti/estrai.py)
const MISTERI = {
  gaudiosi: { nome: 'Misteri Gaudiosi', testa: [155, 156, 158], v: [159, 161, 164, 166, 169], fine: 171 },
  dolorosi: { nome: 'Misteri Dolorosi', testa: [172, 173, 175], v: [176, 178, 181, 183, 186], fine: 188 },
  gloriosi: { nome: 'Misteri Gloriosi', testa: [189, 190, 192], v: [193, 195, 198, 200, 203], fine: 206 }
};
const ANTIFONE = {
  avvento: ['Antifona d’Avvento', range(296, 305)], natale: ['Antifona del tempo di Natale', range(306, 315)],
  purificazione: ['Antifona dalla Purificazione', range(316, 325)], pasqua: ['Antifona del tempo pasquale', range(326, 334)],
  pentecoste: ['Antifona dopo Pentecoste', range(335, 345)]
};
const LIT_OP = [range(271, 272), range(254, 259), range(260, 261), range(262, 263), range(264, 265), range(267, 268), range(269, 270)];
const SUFFRAGI = [range(370, 372), range(373, 375), range(377, 379), range(380, 382), range(383, 385), range(386, 388), range(389, 391)];
const BONUS = { pubblico: 'Recito in pubblico', comunione: 'Dopo la santa Comunione', santissimo: 'Davanti al Santissimo Sacramento' };
const FACOLTATIVE = {
  preparazione: 'Preparazione spirituale', introduttive: 'Preghiere introduttive',
  domenicana: 'Litania domenicana', antifone: 'O gloriosa Domina e nove Ave', preci: 'Preci conclusive',
  purgatorio: 'Per le anime del Purgatorio', anima: 'Anima Christi e cinque Piaghe', papa: 'Orazione per il Sommo Pontefice',
  eucaristia: 'Pange lingua e Lodi divine'
};
// il nucleo del Rosario (recita, inizio, forma generale, misteri, Magnificat, Litanie Lauretane, antifone finali) non si toglie; le chiavi vecchie salvate sul telefono si ignorano
OPZ.salta = OPZ.salta.filter(k => k in FACOLTATIVE);
const CAPITOLI = [['Frontespizio', 0], ['Preparazione spirituale', 10], ['Preghiere introduttive', 40], ['Recita del Santo Rosario', 57],
  ['All’inizio del Rosario', 74], ['Forma generale', 113], ['Misteri Gaudiosi', 155], ['Misteri Dolorosi', 172], ['Misteri Gloriosi', 189],
  ['Magnificat', 207], ['Litanie Lauretane', 221], ['Litania domenicana', 249], ['Antifone finali', 277], ['Preci conclusive', 346],
  ['Per le anime del Purgatorio', 357], ['Anima Christi', 402], ['Le cinque Piaghe', 410], ['Per il Sommo Pontefice', 443],
  ['Pange lingua', 454], ['Lodi Divine', 462], ['Fonti', 499], ['Crediti e licenze', 516]];
const INDICE_CARTA = range(473, 495);   // indice con i numeri di pagina: non serve nell'app

// un numero indica il blocco intero; [blocco, da, a] solo alcune righe di una tabella
// nell'Ave Maria della recita, dopo «Jesus» entra la clausola del mistero e «Sancta María…» va a capo
const conClausola = (h, c) => {
  const f = [...h.matchAll(/\. (?=[^<]+<\/span>)/g)];   // il confine è il penultimo punto: prima di «Sancta María…», che finisce con «Amen.»
  const x = f[f.length - 2];
  return c && x ? `${h.slice(0, x.index)}, ${c}</span></p><p class=""><span class="h">${h.slice(x.index + 2)}` : h;
};
// titoli su un rigo solo da aprire in due colonne; il valore sono i blocchi (latino, volgare) con l'indulgenza da mettere sotto, che poi non si disegnano da soli
const TITOLI_DUE = { 394: [395, 396], 398: [], 440: [441] };
const RUBRICHE_DUE = { 447: [449, 450] };   // come TITOLI_DUE, ma in corsivo e senza maiuscolo: è una rubrica, non un titolo
const UNITE = [395, 396, 441, 449, 450];
const blocco = v => {
  const [i, da, a, mis] = [].concat(v), b = BLOCKS[i];
  if (!b || INDICE_CARTA.includes(i)) return '';
  if (UNITE.includes(i)) return '';   // indulgenza già messa sotto il suo titolo (vedi TITOLI_DUE)
  if (b.p) {
    const x = testo(i, b.p), o = x.match(/^<p class="c"><span class="[^"]*red[^"]*">(.*?)<\/span><span class="[^"]*teal[^"]*">(.*?)<\/span><\/p>$/);
    // titolo scritto su un rigo solo, latino e volgare insieme («Orémus   Preghiamo»): lo apro come un titolo a due colonne, maiuscolo e centrato su ciascuna
    if (o && (/^Orémus\s*$/.test(o[1]) || i in TITOLI_DUE || i in RUBRICHE_DUE)) {
      const su = h => h.replace(/^\s+|[\s·]+$/g, '').toLocaleUpperCase(luogo()), sotto = TITOLI_DUE[i] || RUBRICHE_DUE[i] || [], tit = (c, h) => i in RUBRICHE_DUE ? `<p class="c"><span class="i ${c} h">${h.replace(/^\s+|[\s·]+$/g, '')}</span></p>` : `<p class="c"><span class="b ${c} h">${su(h)}</span></p>`;
      let [lv, vv] = sotto.map(n => BLOCKS[n] ? testo(n, BLOCKS[n].p) : '');
      // indulgenza scritta in un solo paragrafo con le due lingue («indulgéntia 3 annórum   indulgenza 3 anni»): una metà per colonna
      const y = sotto.length === 1 && lv.match(/^<p class="[^"]*"><span class="[^"]*red[^"]*">(.*?)<\/span><span class="[^"]*teal[^"]*">(.*?)<\/span><\/p>$/);
      if (y) { const ini = h => { h = h.trim(); return h.charAt(0).toLocaleUpperCase(luogo()) + h.slice(1); }; lv = `<p class="c"><span class="i red">${ini(y[1])}</span></p>`; vv = `<p class="c"><span class="i teal">${ini(y[2])}</span></p>`; }
      else if (sotto.length === 1) lv = vv = '';
      return `<div class="tab"><div class="riga"><div class="la" lang="la">${tit('red', o[1])}${lv || ''}</div><div class="it" lang="${trad()?.[i] ? volgare() : 'it'}">${tit('teal', o[2])}${vv || ''}</div></div></div>`;
    }
    return `<div class="par">${x}</div>`;
  }
  return `<div class="tab">${b.t.slice(da, a).map((r, k) => {
    if (r.length < 2) return `<div class="par">${r[0] || ''}</div>`;   // riga a cella unica (le indulgenze sotto San Giuseppe e Regina cæli): a tutta larghezza, non nella metà sinistra
    const chiave = `${i}.${(da || 0) + k}`, lingua = trad()?.[chiave] ? volgare() : 'it';
    const cl = mis !== undefined && (da || 0) + k === 1 ? CLAUSOLE[mis] : null;
    return `<div class="riga"><div class="la" lang="la">${conClausola(r[0] || '', cl?.la)}</div><div class="it" lang="${lingua}">${conClausola(testo(chiave, r[1] || ''), cl?.[lingua])}</div></div>`;
  }).join('')}</div>`;
};
const blocchi = l => l.map(blocco).join('');

// ---------- indulgenze: lette dalle righe «Indulgenza: …» del libretto (Enchiridion 1952), solo la misura base ----------
const MESI_IND = { maggio: 5, ottobre: 10, novembre: 11 };
const indulgenza = (v, data) => {
  const [i, da, a] = [].concat(v), b = BLOCKS[i];
  if (!b) return null;
  const teal = h => [...h.matchAll(/<span class="[^"]*teal[^"]*">(.*?)<\/span>/g)].map(m => m[1]).join(' ');
  const x = (b.p ? teal(b.p) : b.t.slice(da, a).map(r => teal(r[0] || '') + ' ' + (r[1] || '')).join(' '))
    .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  if (!/indulgenza|recita del Rosario/i.test(x)) return null;
  const [, mese, giorno] = data.split('-').map(Number);
  let gg = 0;
  // misure parziali: la base vale sempre; i bonus solo se la data li prevede (mese, o «ogni giorno di» un mese).
  // «dopo la Comunione», «in pubblico», «davanti al Santissimo» dipendono da come preghi: si contano solo se spuntati nelle Opzioni.
  for (const seg of x.replace(/^.*?indulgenza:?/i, '').split(';')) {
    const m = seg.match(/(\d+)\s*(giorni|anni)/i);
    if (!m || /plenaria/i.test(seg)) continue;
    const mm = seg.match(/mese di (\w+)|giorno di (\w+)/i), nome = mm && (mm[1] || mm[2]).toLowerCase();
    const cond = /pubblico/i.test(seg) ? 'pubblico' : /dopo la Comunione/i.test(seg) ? 'comunione' : /davanti/i.test(seg) ? 'santissimo' : '';
    if (mm ? MESI_IND[nome] === mese : !cond || OPZ.bonus.includes(cond)) gg = Math.max(gg, +m[1] * (/anni/i.test(m[2]) ? 365 : 1));
  }
  return { gg, ros: /recita del Rosario/i.test(x), pl: /plenaria/i.test(x), mens: !/confessione e Comunione/i.test(x), ang: /Angeli Custodi/i.test(x) && mese === 10 && giorno === 2 };
};
const indulgenzeDi = (l, data) => l.reduce((r, v) => {
  const x = indulgenza(v, data);
  if (x) { r.gg += x.gg; if (x.pl) (x.mens ? r.pl : r.sing).push([].concat(v).join('.')); if (x.ang) r.ang.push([].concat(v).join('.')); }
  return r;
}, { gg: 0, pl: [], sing: [], ang: [] });
const durata = gg => {
  const A = Math.floor(gg / 365), G = gg % 365, v = [];
  if (A) v.push(`${A} ${t(A === 1 ? 'anno' : 'anni')}`);
  if (G || !A) v.push(`${G} ${t(G === 1 ? 'giorno' : 'giorni')}`);
  return v.join(` ${t('e')} `);
};
// si chiama a ogni preghiera recitata (con quelle che non sono «per la recita del Rosario») e, a Rosario finito, con le sole indulgenze del Rosario in quanto tale.
// una sola plenaria al giorno (can. 928 del Codice del 1917).
// «plenaria mensile» = plenaria per chi ripete la stessa preghiera ogni giorno per un mese intero (Enchiridion 1952, es. n. 395 per il Rosario):
// si assegna l'ultimo giorno del mese, solo se non è mancato nessun giorno. Le plenarie senza quella clausola (es. «con confessione e Comunione») si contano una volta al giorno.
// Nella festa degli Angeli Custodi la plenaria della festa è una concessione in più per quella preghiera.
const giorniMese = data => new Date(+data.slice(0, 4), +data.slice(5, 7), 0).getDate();
const conta = (l, data) => {
  const x = indulgenzeDi(l, data);
  if (!x.gg && !x.pl.length && !x.sing.length && !x.ang.length) return { gg: 0, nuova: false };
  const c = leggi('indulgenze', { gg: 0, mesi: [] });
  c.usate ||= []; c.giorni ||= {};
  c.gg += x.gg;
  const ym = data.slice(0, 7), g = +data.slice(8, 10), cand = [];
  for (const b of x.pl) {
    const k = `${ym}:${b}`, s = (c.giorni[k] ||= []);
    if (!s.includes(g)) s.push(g);
    if (s.length >= giorniMese(data) && !c.usate.includes(k)) cand.push(k);
  }
  for (const b of x.sing) { const k = `${data}:${b}`; if (!c.usate.includes(k)) cand.push(k); }
  for (const b of x.ang) { const k = `${data.slice(0, 4)}-angeli:${b}`; if (!c.usate.includes(k)) cand.push(k); }
  let nuova = false;
  if (cand.length && !c.mesi.includes(data)) { c.usate.push(cand[0]); c.mesi.push(data); nuova = true; }
  for (const k of Object.keys(c.giorni)) if (k.slice(0, 7) < ym) delete c.giorni[k];
  salva('indulgenze', c);
  return { gg: x.gg, nuova };
};
const somma = (a, b) => ({ gg: (a.gg || 0) + b.gg, nuova: !!a.nuova || b.nuova });
const scritta = r => [r.gg ? `+${durata(r.gg)}` : '', r.nuova ? `+1 ${t('plenaria')}` : ''].filter(Boolean).join(' · ');
const èRosario = (v, data) => !!indulgenza(v, data)?.ros;
function avviso(m) {
  if (!m) return;
  let e = document.getElementById('avviso');
  if (!e) { e = document.createElement('div'); e.id = 'avviso'; document.body.append(e); }
  e.textContent = m; e.classList.add('su'); clearTimeout(avviso.t); avviso.t = setTimeout(() => e.classList.remove('su'), 2600);
}

const chiave = d => `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const iso = d => `${d.getFullYear()}-${chiave(d)}`;
const oggi = () => { const n = new Date(); return Lit.D(n.getFullYear(), n.getMonth() + 1, n.getDate()); };
const daIso = s => Lit.D(...s.split('-').map(Number));
const cache = {};
async function anno(y) {
  if (!cache[y]) {
    try { const r = await fetch(`cal/${y}.json`); if (!r.ok) return null; cache[y] = await r.json(); } catch { return null; }
  }
  return cache[y];
}
const voceDi = async d => (await anno(d.getFullYear()))?.[chiave(d)] || null;
const lunga = d => { const x = d.toLocaleDateString(luogo(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); return x.charAt(0).toUpperCase() + x.slice(1); };

// ---------- sequenza della recita ----------
function sequenza(d, tipo, voce) {
  const s = [], salta = k => OPZ.salta.includes(k);
  let gr = '', fa = false;
  const G = n => { gr = n; };
  const agg = (titolo, l, extra = {}) => s.push({ titolo, l, gr, fac: fa, ...extra });
  // le parti che si possono togliere dalle Opzioni sono facoltative: non entrano nel conto delle indulgenze
  const opz = (k, f) => { if (salta(k)) return; fa = true; f(); fa = false; };
  opz('preparazione', () => {
    G('Preparazione spirituale'); agg('Preparazione', range(10, 17)); agg('Gloria e Armatura di Dio', [19]); agg('Efesini 6', [21, 22]);
    agg('Salmo 90', [23]); agg('San Michele e San Benedetto', [26, 28, 29]); agg('Croce di San Zaccaria', range(32, 38));
  });
  opz('introduttive', () => { G('Preghiere introduttive'); agg('Preghiere introduttive', range(40, 55)); });
  G('Recita del Santo Rosario'); agg('Inizio del Rosario', range(57, 71).concat(73), { corona: -1 });
  agg('Credo', [74, 75, 77, 78], { corona: 0 }); agg('Padre Nostro', [79], { corona: 1 });
  agg('Atto di fede', [81], { corona: 2 }); agg('Atto di speranza', [[83, 0, 2]], { corona: 3 });
  agg('Atto di carità', [[83, 2, 4]], { corona: 4 }); agg('Gloria', [84, 85], { corona: 5 });
  agg('Ricordati', [87, 88, 89, 90], { corona: 6 }); agg('Preghiera di San Bernardo', range(91, 112), { corona: 6 });
  const m = MISTERI[tipo];
  m.v.forEach((v, n) => {
    const et = volgare() === 'it' ? `${n + 1}ª decina` : `${t('Decina')} ${n + 1}`;
    const pater = Corona.pater(n), ave = Corona.decina(n), gloria = ave + 10;
    agg(`${et} · ${t('Mistero')}`, (n ? [] : m.testa).concat(v), { corona: pater });
    agg(`${et} · ${t('Padre Nostro')}`, [116], { corona: pater });
    agg(`${et} · ${t('Ave Maria')}`, [[118, 0, 2, m.v[n]]], { grani: 10, corona: ave });
    agg(`${et} · ${t('Gloria')}`, [120, 122], { corona: gloria });
    agg(`${et} · ${t('Riparazione e giaculatorie')}`, range(124, 152).concat(n === 4 ? [m.fine] : []), { corona: gloria });   // l'immagine che chiude la serie dei misteri sta in fondo all'ultima decina
  });
  G('Magnificat e litanie'); agg('Magnificat', range(207, 210));
  agg('Litanie Lauretane', range(221, 232));
  opz('domenicana', () => { agg('Litania domenicana', range(249, 253).concat(LIT_OP[d.getDay()], range(273, 276))); });
  G('Antifone finali');
  // «O gloriosa Domina» e le nove Ave sono facoltative; il titolo «Antifone finali» e le antifone no: se la parte facoltativa manca, il titolo passa al primo blocco che resta
  let tit = [277, 278];
  opz('antifone', () => { agg('O gloriosa Domina e nove Ave', range(277, 286)); tit = []; });
  if (Lit.festaMariana(d, voce)) { agg('Nelle feste della B.V. Maria', tit.concat(range(287, 294))); tit = []; }
  const a = Lit.antifona(d);
  if (a) agg(ANTIFONE[a][0], tit.concat(ANTIFONE[a][1]));
  opz('preci', () => { G('Preci conclusive'); agg('Preci conclusive', range(346, 356)); });
  opz('purgatorio', () => { G('Per le anime del Purgatorio'); agg('Per le anime del Purgatorio', range(357, 369).concat(SUFFRAGI[d.getDay()]));
    agg('Cinque Pater e Ave', [393, 394, 395, 396], { grani: 5, etichetta: 'Pater e Ave' });
    agg('Tre Salve Regina', [397, 398, 399, 400], { grani: 3, etichetta: 'Salve Regina' }); });
  opz('anima', () => { G('Anima Christi e cinque Piaghe'); agg('Anima Christi', range(402, 408)); agg('Le cinque Piaghe', range(410, 438)); agg('Cinque Gloria al Padre', [439, 440, 441], { grani: 5, etichetta: 'Gloria' }); });
  opz('papa', () => { G('Per il Sommo Pontefice'); agg('Per il Sommo Pontefice', range(443, 451)); });
  opz('eucaristia', () => { G('Pange lingua e Lodi divine'); agg('Pange lingua', range(454, 460)); agg('Lodi Divine', range(462, 468)); });
  G('Segno della Croce'); agg('Segno della Croce', [469, ...DOPO[469], 470, 471]);   // Cristo Re e Christus vincit chiudono la recita anche se si saltano le Lodi
  return s;
}

// ---------- schermate ----------
let blocco_schermo = null;
async function acceso(si) {
  try {
    if (si && !blocco_schermo && navigator.wakeLock) {
      blocco_schermo = await navigator.wakeLock.request('screen');
      blocco_schermo.addEventListener('release', () => blocco_schermo = null);
    } else if (!si && blocco_schermo) { await blocco_schermo.release(); blocco_schermo = null; }
  } catch {}
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && location.hash.startsWith('#recita')) acceso(true); });

// la fascia in cima segue il colore liturgico del giorno
const TINTE = { bianco: '#f4efe2', rosso: '#c1121f', viola: '#5b2478', verde: '#256b2a', nero: '#000000', rosaceo: '#e8849b' };
function tinta(voce) {
  const c = TINTE[voce?.[2]] || TINTE.bianco;
  $('meta[name=theme-color]').content = c;
  document.documentElement.style.setProperty('--liturgico', c);
}

function testata(titolo, p = '') { $('#titolo').textContent = t(titolo); $('#passo').textContent = p; piede.hidden = true; piede.innerHTML = ''; document.body.style.paddingBottom = ''; }

function indulgenzeHome() {
  const c = leggi('indulgenze', { gg: 0, mesi: [] });
  if (!c.gg && !c.mesi.length) return '';
  const pl = c.mesi.length ? ` · ${c.mesi.length} ${t(c.mesi.length === 1 ? 'plenaria' : 'plenarie')}` : '';
  return `<p class="indul"><a href="#indulgenze" title="${t('Indulgenze lucrate')}">✠ ${durata(c.gg)}${pl}</a></p>`;
}

const NOTA_INDUL = 'Il computo segue l’Enchiridion Indulgentiarum del 1952, come nel libretto. Ogni preghiera che hai recitato, cioè su cui sei andato avanti, porta le sue indulgenze, anche se poi non finisci il Rosario; vale anche per le parti facoltative che hai lasciato attive. Le sole indulgenze del Rosario in quanto tale (per la recita del Rosario, n. 395) si contano soltanto se arrivi in fondo, dall’inizio al Segno della Croce finale, senza saltare niente di ciò che non è facoltativo. Per ogni preghiera prende la concessione base, più i bonus che dipendono dalla data (maggio, ottobre, novembre, festa degli Angeli Custodi). Quelli che dipendono da come preghi (in pubblico, dopo la Comunione, davanti al Santissimo) si contano solo se li spunti nelle Opzioni; le spunte si tolgono da sole a fine recita. Si conta una sola indulgenza plenaria al giorno (can. 928 del Codice del 1917). La plenaria che l’Enchiridion concede alle preghiere «ripetute ogni giorno per un mese intero» (per il Rosario il n. 395) viene assegnata l’ultimo giorno del mese, se quella preghiera, o il Rosario intero, è stata recitata ogni giorno. Si applica a te o ai defunti, alle condizioni consuete: confessione sacramentale, santa Comunione e preghiera secondo le intenzioni del Sommo Pontefice. Il contatore si fida di te.';
function indulgenze() {
  testata('Indulgenze lucrate');
  const c = leggi('indulgenze', { gg: 0, mesi: [] });
  main.innerHTML = `<div class="indulg"><p class="cifra">${durata(c.gg)}</p>
    <p class="cifra">${c.mesi.length} ${t(c.mesi.length === 1 ? 'plenaria' : 'plenarie')}</p>
    <p class="nota">${volgare() === 'it' ? NOTA_INDUL : t('Nota indulgenze')}</p>
    <p><button id="azzera">${t('Azzera il contatore')}</button></p>
    <p><a href="#">‹ ${t('Indietro')}</a></p></div>`;
  $('#azzera').onclick = e => {
    const b = e.currentTarget;
    if (!b.dataset.sicuro) { b.dataset.sicuro = '1'; b.textContent = t('Tocca ancora per azzerare'); setTimeout(() => { delete b.dataset.sicuro; b.textContent = t('Azzera il contatore'); }, 3000); return; }
    salva('indulgenze', { gg: 0, mesi: [] }); indulgenze();
  };
}

const PROMESSE = ["A chi mi serve fedelmente con la recita del Rosario darò grazie particolari.","Prometto la mia speciale protezione e le più grandi grazie a quanti lo reciteranno.","Il Rosario è un’arma potente contro l’inferno: distrugge i vizi, diminuisce il peccato, sconfigge le eresie.","Fa fiorire le virtù e le opere buone, ottiene alle anime le misericordie di Dio, distoglie i cuori dall’amore del mondo e dalle sue vanità e li innalza al desiderio dei beni eterni.","L’anima che si affida a me con il Rosario non perirà.","Chi lo recita devotamente, meditandone i misteri, non sarà vinto dalla sventura né morirà impreparato: il peccatore si convertirà, il giusto perseverà nella grazia.","I veri devoti del Rosario non moriranno senza i Sacramenti della Chiesa.","Quelli che recitano il Rosario troveranno in vita e in morte la luce di Dio e la pienezza della sua grazia, e in morte parteciperanno ai meriti dei beati.","Libererò presto dal purgatorio le anime devote del Rosario.","I veri figli del Rosario godranno in cielo di un alto grado di gloria.","Otterrete tutto ciò che chiederete con il Rosario.","Soccorrerò in ogni loro necessità quanti diffondono il Rosario.","Chi è iscritto alla Confraternita del Rosario avrà come intercessori tutta la corte celeste, in vita e nell’ora della morte.","Quanti recitano il Rosario sono miei figli amatissimi, fratelli e sorelle di Gesù Cristo.","La devozione al mio Rosario è un grande segno di predestinazione."];
const PROMESSE_IT = { 'Intro promesse': "Secondo la tradizione domenicana, la Beata Vergine ha fatto queste promesse a chi recita devotamente il Rosario, in una rivelazione privata attribuita a san Domenico e al beato Alano della Rupe (XV secolo). Non sono dottrina della Chiesa: si possono accogliere o no. L’elenco segue quello dei Frati Domenicani.", 'Promesse Fatima': "A Fatima, il 13 maggio 1917, la Madonna chiese ai pastorelli: «Recitate il rosario tutti i giorni per ottenere la pace nel mondo e la fine della guerra». Lo ripeté nei mesi seguenti e il 13 ottobre si disse la «Signora del Rosario».", 'Promesse sabati': "A suor Lucia, il 10 dicembre 1925, promise di assistere nell’ora della morte, con tutte le grazie necessarie alla salvezza, chi per cinque primi sabati del mese consecutivi si confessa, riceve la Comunione, recita un Rosario e le tiene compagnia quindici minuti meditando i misteri, in spirito di riparazione. La confessione può essere fatta anche otto giorni prima o dopo (15 febbraio 1926).", 'Promesse Pompei': "Il beato Bartolo Longo raccontò di aver sentito: «Se cerchi salvezza, propaga il Rosario. È promessa di Maria». È una sua testimonianza personale." };
function promesse() {
  testata('Promesse del Rosario');
  const x = k => volgare() === 'it' ? PROMESSE_IT[k] : t(k);
  main.innerHTML = `<div class="promesse"><p class="nota">${x('Intro promesse')}</p>
    <h3>${t('Le quindici promesse')}</h3><ol>${PROMESSE.map(p => `<li>${t(p)}</li>`).join('')}</ol>
    <h3>${t('Fatima e i primi sabati')}</h3><p>${x('Promesse Fatima')}</p><p>${x('Promesse sabati')}</p>
    <h3>${t('Pompei')}</h3><p>${x('Promesse Pompei')}</p>
    <p class="nota">${t('Fonti')}: Frati Domenicani (Provincia di San Giuseppe), «The 15 Promises of the Rosary»; Santuário de Fátima, «Narrativa delle apparizioni»; La Nuova Bussola Quotidiana, «Riparare i peccati».</p>
    <p><a href="#">‹ ${t('Indietro')}</a></p></div>`;
}

async function inizio() {
  testata('Rosarium'); document.body.style.paddingBottom = '0';
  const d = oggi(), v = await voceDi(d), tipo = Lit.misteri(d), a = Lit.antifona(d), r = leggi('ripresa', null);
  tinta(v);
  main.innerHTML = `<div class="home">
  <div class="copertina"><img src="img/01.jpg" alt=""><p class="motto">FIDES · SPES · CARITAS</p><h2>Ad Jesum<br>per Mariam</h2></div>
  <section class="giorno"><p class="data">${lunga(d)}</p>
    ${v ? `<p class="festa"><i class="colore ${v[2]}" title="${t(v[2])}"></i>${v[0]}</p><p class="grado">${v[1]} · ${t(v[2])}</p>
    ${v[3].map(c => `<p class="comm">Comm. ${c}</p>`).join('')}` : `<p>${t('Calendario non disponibile per questa data.')}</p>`}
    <p><b>${t(MISTERI[tipo].nome)}</b></p>
    <p class="grado">${t(a ? ANTIFONE[a][0] : 'Triduo Sacro: nessuna antifona mariana')}${Lit.festaMariana(d, v) ? ` · ${t('festa mariana')}` : ''}</p></section>
  ${r && r.data === iso(d) ? `<a class="grande" href="#recita/${r.data}/${r.tipo}/${r.i}">${t('Riprendi la recita')}</a>` : ''}
  <a class="grande" id="inizia" href="#recita/${iso(d)}/${tipo}/0">${t(r && r.data === iso(d) ? 'Ricomincia da capo' : 'Inizia il Rosario')}</a>
  <p class="altri">${t('Altri misteri')}: ${Object.keys(MISTERI).filter(k => k !== tipo).map(k => `<a href="#recita/${iso(d)}/${k}/0">${t(k)}</a>`).join(' · ')}</p>
  <p class="altri"><a href="#promesse">${t('Le promesse del Rosario')}</a> · <a href="#guida">${t('Leggimi')}</a></p>
  <nav><a href="#libretto">${t('Libretto')}</a><a href="#calendario">${t('Calendario')}</a><a href="#opzioni">${t('Opzioni')}</a></nav>
  ${indulgenzeHome()}
  <p class="scelta-lingua"><label>🌐 <select id="lingua-home" aria-label="Language">${LINGUE.map(l => `<option value="${l[0]}" ${l[0] === volgare() ? 'selected' : ''}>${l[1]}</option>`).join('')}</select></label></p>
  <p class="admdg">Ad majórem Dei glóriam</p>
  <p class="versione" id="versione">${t('Versione')} ${APP.build} · ${APP.data} · ${APP.base.slice(0, 7)}</p></div>`;
  $('#lingua-home').onchange = e => { OPZ.volgare = e.target.value; salva('opzioni', OPZ); applica(); inizio(); };
  $('#inizia').onclick = () => { try { localStorage.removeItem('ripresa'); } catch {} grano = 0; ultimo = ''; };
  verificaVersione().then(r => { const e = $('#versione'); if (e && r !== null) e.append(r ? ' ✓' : ` · ${t('Nuova versione')}`); });
}

// Confronta con l’ultimo commit che ha toccato docs/ su GitHub: se il suo genitore è la base di questa copia, questa è l’ultima.
let _ver;
function verificaVersione() {
  return _ver ??= fetch('https://api.github.com/repos/dnafinder/rosarium/commits?path=docs&per_page=1', { cache: 'no-store' })
    .then(r => r.ok ? r.json() : null).then(j => j?.[0] ? j[0].parents.some(p => p.sha === APP.base) : null).catch(() => null);
}

let grano = 0, ultimo = '', contate = [], guadagno = { gg: 0, nuova: false };
async function recita(data, tipo, i) {
  const d = daIso(data), voce = await voceDi(d), seq = sequenza(d, tipo, voce);
  tinta(voce);
  i = Math.max(0, Math.min(+i, seq.length - 1));
  const p = seq[i], id = `${data}/${tipo}/${i}`;
  if (id !== ultimo) { const r = leggi('ripresa', {}); grano = (r.data === data && r.tipo === tipo && r.i === i) ? r.grano || 0 : 0; ultimo = id; const mia = r.data === data && r.tipo === tipo; contate = (mia && r.ind) || []; guadagno = (mia && r.guad) || { gg: 0, nuova: false }; }
  const ricorda = () => salva('ripresa', { data, tipo, i, grano, ind: contate, guad: guadagno });
  testata(p.titolo, `${i + 1}/${seq.length}`);
  main.innerHTML = blocchi(p.l);
  window.scrollTo(0, 0); ricorda(); acceso(true);
  const vai = n => location.replace(`#recita/${data}/${tipo}/${n}`);
  piede.hidden = false;
  piede.innerHTML = `${p.corona !== undefined ? '<div id="corona"></div>' : ''}<div class="comandi"><button id="indietro">‹ ${t('Indietro')}</button><button id="avanti"></button></div><div class="salti"><select id="vaia" aria-label="${t('Vai a…')}"></select><button id="salta">${t('Salta sezione ››')}</button><button id="daccapo">${t('Ricomincia da capo')}</button></div>`;
  const disegna = () => {
    if (p.corona !== undefined) $('#corona').innerHTML = Corona.disegna(p.corona + (p.grani ? grano : 0));
    $('#avanti').textContent = p.grani && grano < p.grani ? `${t(p.etichetta || 'Ave')} ${grano + 1} ${t('di')} ${p.grani}` : i === seq.length - 1 ? t('Fine') : `${t('Avanti')} ›`;
  };
  $('#daccapo').onclick = e => {
    const b = e.currentTarget;
    if (!b.dataset.sicuro) {
      b.dataset.sicuro = '1'; b.textContent = t('Tocca ancora per ricominciare');
      setTimeout(() => { delete b.dataset.sicuro; b.textContent = t('Ricomincia da capo'); }, 3000);
      return;
    }
    try { localStorage.removeItem('ripresa'); } catch {}
    grano = 0; ultimo = '';
    if (i) vai(0); else recita(data, tipo, 0);
  };
  const gruppi = seq.map((x, n) => [x.gr, n]).filter((x, n, a) => !n || x[0] !== a[n - 1][0]);
  const mio = gruppi.filter(g => g[1] <= i).length - 1;
  $('#vaia').innerHTML = `<option value="">${t('Vai a…')}</option>` + gruppi.map(g => `<option value="${g[1]}">${t(g[0])}</option>`).join('') + `<option value="${seq.length - 1}">${t('Alla fine')}</option>`;
  $('#vaia').onchange = e => { if (e.target.value !== '') { grano = 0; vai(+e.target.value); } };
  $('#salta').onclick = () => { grano = 0; vai(mio + 1 < gruppi.length ? gruppi[mio + 1][1] : seq.length - 1); };
  $('#indietro').onclick = () => {
    if (p.grani && grano > 0) { grano--; ricorda(); disegna(); } else if (i) vai(i - 1); else location.hash = '';
  };
  $('#avanti').onclick = () => {
    if (p.grani && grano < p.grani) { grano++; ricorda(); disegna(); if (grano < p.grani) return; }   // la decima Ave passa subito al Gloria
    // ogni preghiera recitata (passata con Avanti) porta le sue indulgenze, anche se poi non finisci il Rosario; quelle del Rosario in quanto tale solo a Rosario finito
    if (!contate.includes(i)) { contate = [...contate, i]; guadagno = somma(guadagno, conta(p.l.filter(v => !èRosario(v, data)), data)); ricorda(); }
    if (i === seq.length - 1) {
      const nucleo = seq.flatMap((x, n) => x.fac ? [] : [n]);
      if (nucleo.every(n => contate.includes(n))) guadagno = somma(guadagno, conta(nucleo.flatMap(n => seq[n].l).filter(v => èRosario(v, data)), data));
      avviso(scritta(guadagno)); guadagno = { gg: 0, nuova: false };
      try { localStorage.removeItem('ripresa'); } catch {} OPZ.bonus = []; salva('opzioni', OPZ); location.hash = '';
    } else vai(i + 1);
  };
  disegna();
  document.body.style.paddingBottom = `${piede.offsetHeight + 24}px`;   // il testo non finisce sotto la corona
}

function libretto(n) {
  if (n === undefined) {
    testata('Libretto');
    main.innerHTML = `<ul class="indice">${CAPITOLI.map((c, k) => `<li><a href="#libretto/${k}">${t(c[0])}</a></li>`).join('')}</ul>`;
    return;
  }
  n = +n;
  const [nome, da] = CAPITOLI[n], a = n + 1 < CAPITOLI.length ? CAPITOLI[n + 1][1] - 1 : Math.max(...Object.keys(BLOCKS).map(Number).filter(Number.isFinite));
  testata(nome);
  main.innerHTML = blocchi(range(da, a).flatMap(i => [i, ...(DOPO[i] || [])])) + `<nav>${n ? `<a href="#libretto/${n - 1}">‹ ${t('Precedente')}</a>` : ''}<a href="#libretto">${t('Indice')}</a>${n + 1 < CAPITOLI.length ? `<a href="#libretto/${n + 1}">${t('Seguente')} ›</a>` : ''}</nav>`;
  window.scrollTo(0, 0);
}

async function calendario(mese) {
  testata('Calendario');
  mese = mese || iso(oggi()).slice(0, 7);
  const [y, m] = mese.split('-').map(Number), dati = await anno(y);
  const muovi = k => { const x = Lit.D(y, m + k, 1); return iso(x).slice(0, 7); };
  const giorni = range(1, Lit.D(y, m + 1, 0).getDate()).map(g => {
    const d = Lit.D(y, m, g), v = dati?.[chiave(d)];
    return `<li class="${d.getDay() ? '' : 'domenica'} ${iso(d) === iso(oggi()) ? 'oggi' : ''}"><a href="#recita/${iso(d)}/${Lit.misteri(d)}/0">
      <span class="num">${g}<small>${d.toLocaleDateString(luogo(), { weekday: 'short' })}</small></span><i class="colore ${v ? v[2] : ''}"></i>
      <span>${v ? `${v[0]}<small>${v[1]}</small>${v[3].map(c => `<small class="comm">Comm. ${c}</small>`).join('')}` : '—'}</span></a></li>`;
  }).join('');
  main.innerHTML = `<div class="mesi"><a href="#calendario/${muovi(-1)}">‹</a><input type="month" id="mese" value="${mese}" min="2026-01" max="2060-12"><a href="#calendario/${muovi(1)}">›</a></div>
    <ul class="calendario">${giorni}</ul>`;
  $('#mese').onchange = e => e.target.value && (location.hash = `#calendario/${e.target.value}`);
}

function applica() {
  document.documentElement.lang = volgare();
  document.documentElement.dataset.lingua = OPZ.lingua;
  document.documentElement.dataset.tema = OPZ.tema;
  document.documentElement.style.setProperty('--scala', OPZ.corpo);
}
function opzioni() {
  testata('Opzioni');
  const sel = (k, voci) => `<select data-k="${k}">${voci.map(([v, n]) => `<option value="${v}" ${String(OPZ[k]) === String(v) ? 'selected' : ''}>${t(n)}</option>`).join('')}</select>`;
  main.innerHTML = `<form class="opzioni">
    <label>${t('Lingua accanto al latino')} ${sel('volgare', LINGUE.map(l => [l[0], l[1]]))}</label>
    <label>${t('Lingua')} ${sel('lingua', [['due', volgare() === 'it' ? 'Latino e italiano' : t('Latino e traduzione')], ['la', 'Solo latino'], ['it', volgare() === 'it' ? 'Solo italiano' : t('Solo traduzione')]])}</label>
    <label>${t('Grandezza del testo')} ${sel('corpo', [[0.9, 'Piccolo'], [1, 'Normale'], [1.2, 'Grande'], [1.45, 'Molto grande']])}</label>
    <label>${t('Tema')} ${sel('tema', [['auto', 'Come il telefono'], ['chiaro', 'Chiaro'], ['notte', 'Notte']])}</label>
    <fieldset><legend>${t('Parti da includere nella recita')}</legend>
    ${Object.entries(FACOLTATIVE).map(([k, n]) => `<label><input type="checkbox" data-parte="${k}" ${OPZ.salta.includes(k) ? '' : 'checked'}> ${t(n)}</label>`).join('')}</fieldset>
    <fieldset><legend>${t('Bonus per le indulgenze')}</legend><p class="nota">${t('Spunta solo ciò che è vero per la recita che stai per fare.')}</p>
    ${Object.entries(BONUS).map(([k, n]) => `<label><input type="checkbox" data-bonus="${k}" ${OPZ.bonus.includes(k) ? 'checked' : ''}> ${t(n)}</label>`).join('')}</fieldset></form>`;
  main.querySelector('form').onchange = () => {
    main.querySelectorAll('select').forEach(s => OPZ[s.dataset.k] = s.dataset.k === 'corpo' ? +s.value : s.value);
    OPZ.bonus = [...main.querySelectorAll('[data-bonus]')].filter(c => c.checked).map(c => c.dataset.bonus);
    OPZ.salta = [...main.querySelectorAll('[data-parte]')].filter(c => !c.checked).map(c => c.dataset.parte);
    const prima = document.documentElement.lang;
    salva('opzioni', OPZ); applica();
    if (prima !== OPZ.volgare) opzioni();
  };
}

function rotta() {
  const [v, ...a] = location.hash.slice(1).split('/');
  if (v !== 'recita') acceso(false);
  if (v && v !== 'recita') voceDi(oggi()).then(tinta);
  ({ recita, libretto, calendario, opzioni, indulgenze, promesse, guida }[v] || inizio)(...a);
}
$('#home').onclick = () => location.hash = '';
addEventListener('hashchange', rotta);
applica(); rotta();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
