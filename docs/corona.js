// La corona che si illumina. Il percorso segue le rubriche del libretto:
// croce, grano grande, tre piccoli, grano grande, crociera, cinque decine.
// Le decine hanno i colori del Rosario missionario di Fulton Sheen (1951):
// verde Africa, rosso Americhe, bianco Europa, blu Oceania, giallo Asia.
const Corona = (() => {
  const percorso = ['croce', 'p1', 'v1', 'v2', 'v3', 'p2', 'crociera'];
  for (let n = 0; n < 5; n++) {
    for (let k = 0; k < 10; k++) percorso.push(`a${n}-${k}`);
    percorso.push(n < 4 ? `g${n}` : 'crociera');   // il Gloria dell'ultima decina torna alla crociera
  }

  // posizioni: anello ovale, pendente verso l'interno (la croce in alto)
  const CX = 180, CY = 86, RX = 170, RY = 77;
  const punti = { croce: [CX, 40], p1: [CX, 71], v1: [CX, 90], v2: [CX, 104], v3: [CX, 118], p2: [CX, 137], crociera: [CX, CY + RY] };
  const arco = [[0, CX, CY + RY]];
  for (let i = 1; i <= 720; i++) {
    const t = Math.PI / 2 + i * Math.PI / 360, x = CX + RX * Math.cos(t), y = CY + RY * Math.sin(t);
    const [l, px, py] = arco[i - 1];
    arco.push([l + Math.hypot(x - px, y - py), x, y]);
  }
  const anello = percorso.slice(7, -1);
  const peso = id => id === 'crociera' ? 2 : id[0] === 'g' ? 1.7 : 1;
  const giro = ['crociera', ...anello, 'crociera'];
  const passi = giro.slice(1).map((id, i) => (peso(id) + peso(giro[i])) / 2);
  const totale = passi.reduce((a, b) => a + b, 0), lungo = arco[720][0];
  let fatto = 0;
  anello.forEach((id, i) => {
    fatto += passi[i];
    const p = arco.find(a => a[0] >= lungo * fatto / totale);
    punti[id] = [p[1], p[2]];
  });

  const forma = (id, classe) => {
    const [x, y] = punti[id].map(v => +v.toFixed(1)), acceso = classe === 'ora' ? 1.8 : 0;
    if (id === 'croce') return `<path class="${classe}" data-g="${id}" d="M${x - 4} ${y - 20}h8v10h10v8h-10v22h-8v-22h-10v-8h10z"/>`;
    const r = id === 'crociera' ? 9 : /^[pg]/.test(id) ? 7.2 : 4.8;
    const tinta = id[0] === 'a' ? ` d${id[1]}` : '';   // colore della decina
    return `<circle class="${classe}${tinta}" data-g="${id}" cx="${x}" cy="${y}" r="${r + acceso}"/>`;
  };

  // pos = indice nel percorso; -1 = corona ancora spenta
  function disegna(pos) {
    const detti = new Set(percorso.slice(0, Math.max(pos, 0))), ora = percorso[pos];
    const classe = id => id === ora ? 'ora' : detti.has(id) ? 'detto' : '';
    const ids = Object.keys(punti).sort((a, b) => (a === ora) - (b === ora));   // il grano acceso sopra gli altri
    return `<svg viewBox="0 0 360 174" role="img" aria-label="Corona del Rosario">
      <ellipse class="filo" cx="${CX}" cy="${CY}" rx="${RX}" ry="${RY}"/><path class="filo" d="M${CX} 55V${CY + RY}"/>
      ${ids.map(id => forma(id, classe(id))).join('')}</svg>`;
  }

  // posizione per una schermata della recita
  const decina = n => 7 + n * 11;
  const pater = n => n ? decina(n - 1) + 10 : 6;
  return { disegna, percorso, decina, pater };
})();
