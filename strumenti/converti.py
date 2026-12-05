"""Trasforma calendario/grezzo/AAAA.html in calendario/AAAA.json."""
import re, json, html, glob, collections, datetime
from pathlib import Path
root = Path(__file__).resolve().parent.parent / 'calendario'
COL = {'': 'bianco', 'red': 'rosso', 'purple': 'viola', 'green': 'verde', 'grey': 'nero', 'black': 'nero', 'rose': 'rosaceo', 'deeppink': 'rosaceo', 'blue': 'bianco'}
colori = collections.Counter()
def txt(s): return ' '.join(html.unescape(re.sub('<[^>]+>', ' ', s)).split())
def voci(cella):
    out = []
    for m in re.finditer(r'<B><FONT ([^>]*)>(.*?)</FONT></B>(?:<FONT SIZE=\'1\' COLOR="maroon">(.*?)</FONT>)?', cella, re.S):
        c = re.search(r'COLOR="(\w+)"', m[1]); c = c[1] if c else ''
        colori[c] += 1
        out.append(('festa', txt(m[2]), COL.get(c, c), txt(m[3] or '')))
    for m in re.finditer(r'Commemoratio[^<]*</FONT>\s*<I><FONT ([^>]*)>(.*?)</FONT></I>', cella, re.S):
        out.append(('comm', txt(m[2])))
    return out
for f in sorted(glob.glob(str(root / 'grezzo' / '*.html'))):
    anno = Path(f).stem
    giorni = {}
    for riga in re.findall(r'<TR>(<TD.*?)</TR>', Path(f).read_text(encoding='utf-8'), re.S):
        d = re.search(r"callbrevi\('(\d\d)-(\d\d)-(\d{4})'\)", riga)
        if not d: continue
        celle = re.findall(r'<TD[^>]*>(.*?)</TD>', riga, re.S)
        v = voci(celle[1]) + voci(celle[2])
        mariana = int(bool(re.search(r'<B><FONT COLOR="blue">', riga)))
        feste = [x for x in v if x[0] == 'festa']
        assert len(feste) == 1, (anno, d.groups(), v)
        _, nome, colore, grado = feste[0]
        giorni[f'{d[1]}-{d[2]}'] = [nome, grado, colore, [x[1] for x in v if x[0] == 'comm'], mariana]
    atteso = (datetime.date(int(anno), 12, 31) - datetime.date(int(anno), 1, 1)).days + 1
    assert len(giorni) == atteso, (anno, len(giorni))
    (root / f'{anno}.json').write_text(json.dumps(giorni, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print('colori', colori)
