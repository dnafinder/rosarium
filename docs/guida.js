// Pagina "Leggimi": mostra il README nella lingua dell'app (file copiati in docs/guida/ da strumenti/guida.sh).
const GUIDA_LINGUE = ['it', 'en', 'fr', 'es', 'de', 'nap', 'la'];
const GUIDA_REPO = 'https://github.com/dnafinder/rosarium/blob/main/';

function mdLink(u) {
  const m = u.match(/^README(?:\.([a-z]+))?\.md$/);
  if (m) return { href: `#guida/${m[1] || 'la'}` };
  if (/^https?:\/\//.test(u)) return { href: u, ext: true };
  return { href: GUIDA_REPO + u, ext: true };
}
function mdInline(s) {
  const cod = [];
  s = s.replace(/<img src="docs\/([^"]+)"[^>]*>/g, '![]($1)')
    .replace(/&/g, '&amp;').replace(/<(https?:\/\/[^>\s]+)>/g, '[$1]($1)').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/`([^`]+)`/g, (_, c) => `\u0000${cod.push(c)- 1}\u0000`)
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, a, u) => /^https?:/.test(u) ? '' : `<img src="${u}" alt="${a}" class="mdimg">`)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, a, u) => { const l = mdLink(u); return `<a href="${l.href}"${l.ext ? ' target="_blank" rel="noopener"' : ''}>${a}</a>`; })
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*]+)\*/g, '<i>$1</i>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${cod[i]}</code>`);
}
function mdHtml(md) {
  const L = md.replace(/\r/g, '').split('\n'), o = [];
  for (let i = 0; i < L.length;) {
    const r = L[i];
    if (/^```/.test(r)) {
      const c = []; i++;
      while (i < L.length && !/^```/.test(L[i])) c.push(L[i++]);
      i++; o.push(`<pre>${c.join('\n').replace(/&/g, '&amp;').replace(/</g, '&lt;')}</pre>`); continue;
    }
    if (!r.trim() || /^# /.test(r) || /shields\.io/.test(r)) { i++; continue; }
    let m;
    if ((m = r.match(/^(#{2,3}) (.*)/))) { o.push(`<h${m[1].length}>${mdInline(m[2])}</h${m[1].length}>`); i++; continue; }
    if (/^---+$/.test(r.trim())) { o.push('<hr>'); i++; continue; }
    if (/^\|/.test(r)) {
      const righe = [];
      while (i < L.length && /^\|/.test(L[i])) righe.push(L[i++]);
      const cel = x => x.replace(/^\||\|$/g, '').split('|').map(c => mdInline(c.trim()));
      const [h, , ...b] = righe;
      o.push(`<div class="tab"><table><thead><tr>${cel(h).map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${b.map(x => `<tr>${cel(x).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if ((m = r.match(/^(- |\d+\. )/))) {
      const ol = m[1] !== '- ', v = [];
      while (i < L.length && (/^(- |\d+\. )/.test(L[i]) || /^\s+\S/.test(L[i]))) {
        if (/^\s+\S/.test(L[i])) v[v.length - 1] += ' ' + L[i].trim(); else v.push(L[i].replace(/^(- |\d+\. )/, ''));
        i++;
      }
      o.push(`<${ol ? 'ol' : 'ul'}>${v.map(x => `<li>${mdInline(x)}</li>`).join('')}</${ol ? 'ol' : 'ul'}>`); continue;
    }
    const p = [];
    while (i < L.length && L[i].trim() && !/^(#|```|\||- |\d+\. |---)/.test(L[i])) p.push(L[i++]);
    o.push(`<p>${p.map(x => mdInline(x.replace(/ {2,}$/, '\u0001'))).join(' ').replace(/\u0001 ?/g, '<br>')}</p>`);
  }
  return o.join('\n');
}
async function guida(l) {
  testata('Leggimi');
  const q = GUIDA_LINGUE.includes(l) ? l : volgare();
  main.innerHTML = `<div class="guida"><p class="nota">…</p></div>`;
  try {
    const r = await fetch(`guida/${q}.md`);
    if (!r.ok) throw 0;
    const html = mdHtml(await r.text());
    if (location.hash.split('/')[0] !== '#guida') return;
    main.innerHTML = `<div class="guida">${html}<p><a href="#">‹ ${t('Indietro')}</a></p></div>`;
    window.scrollTo(0, 0);
  } catch { main.innerHTML = `<div class="guida"><p class="nota">${t('Non disponibile senza rete.')}</p><p><a href="#">‹ ${t('Indietro')}</a></p></div>`; }
}
