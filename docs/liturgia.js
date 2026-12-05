// Regole di calendario usate dal Rosario. Date locali, senza orario.
const Lit = (() => {
  const D = (y, m, d) => new Date(y, m - 1, d, 12);
  const piu = (data, n) => D(data.getFullYear(), data.getMonth() + 1, data.getDate() + n);
  function pasqua(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
      g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), t = h + l - 7 * m + 114;
    return D(y, Math.floor(t / 31), (t % 31) + 1);
  }
  // I domenica d'Avvento: la quarta domenica prima di Natale
  function avvento(y) { const n = D(y, 12, 25); return piu(n, -(n.getDay() || 7) - 21); }
  function periodo(d) {
    const y = d.getFullYear(), P = pasqua(y), A = avvento(y);
    return {
      avvento: d >= A && d <= D(y, 12, 24),
      quaresimale: d >= piu(P, -63) && d < P,          // da Settuagesima al Sabato Santo
      triduo: d >= piu(P, -3) && d < P,
      P, A
    };
  }
  function misteri(d) {
    const p = periodo(d), g = d.getDay();
    if (p.triduo) return 'dolorosi';
    if (g === 0) return p.quaresimale ? 'dolorosi'
      : (p.avvento || d >= D(d.getFullYear(), 12, 25) || d < piu(p.P, -63)) ? 'gaudiosi' : 'gloriosi';
    return [null, 'gaudiosi', 'dolorosi', 'gloriosi', 'gaudiosi', 'dolorosi', 'gloriosi'][g];
  }
  // quale dei cinque blocchi dell'antifona finale
  function antifona(d) {
    const y = d.getFullYear(), p = periodo(d);
    if (p.triduo) return null;
    if (d >= piu(p.A, -1) && d <= D(y, 12, 24)) return 'avvento';
    if (d >= D(y, 12, 25) || d < D(y, 2, 2)) return 'natale';
    if (d < p.P) return 'purificazione';
    if (d <= piu(p.P, 54)) return 'pasqua';
    return 'pentecoste';
  }
  function festaMariana(d, voce) {
    if (d.getMonth() === 4 && d.getDate() === 8) return true;   // Pompei
    return !!voce && voce[4] === 1 && !/Sabbato/.test(voce[0]);
  }
  return { D, piu, pasqua, avvento, periodo, misteri, antifona, festaMariana };
})();
if (typeof module !== 'undefined') module.exports = Lit;
