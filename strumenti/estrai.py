import docx, html, json, io, os, sys
from pathlib import Path
DOCS=str(Path(__file__).resolve().parent.parent/'docs')
os.makedirs(DOCS+'/img',exist_ok=True)
from docx.oxml.ns import qn
from PIL import Image
d=docx.Document(sys.argv[1]); part=d.part
styles={s.style_id:s for s in d.styles}
def chain(sid):
    s=styles.get(sid)
    while s is not None:
        yield s.element
        s=getattr(s,'base_style',None)
def prop(rprs,tag):
    for r in rprs:
        if r is None: continue
        e=r.find(qn('w:'+tag))
        if e is not None: return e
def on(e): return e is not None and e.get(qn('w:val')) not in ('0','false','none')
defaults=d.styles.element.find('.//'+qn('w:rPrDefault'))
drpr=defaults.find(qn('w:rPr')) if defaults is not None else None
def run_html(r,psid,tsid):
    out=''
    for c in r.iterchildren():
        if c.tag==qn('w:t'): out+=html.escape(c.text or '')
        elif c.tag==qn('w:tab'): out+=' '
        elif c.tag in (qn('w:br'),qn('w:cr')) and c.get(qn('w:type')) not in ('page','column'): out+='<br>'
        elif c.tag==qn('w:noBreakHyphen'): out+='-'
        elif c.tag==qn('w:sym'): out+='&#x%s;'%c.get(qn('w:char'))
    if not out: return None
    rpr=r.find(qn('w:rPr'))
    l=[rpr]
    if rpr is not None and rpr.find(qn('w:rStyle')) is not None:
        l+=[s.find(qn('w:rPr')) for s in chain(rpr.find(qn('w:rStyle')).get(qn('w:val')))]
    for sid in (psid,tsid):
        if sid: l+=[s.find(qn('w:rPr')) for s in chain(sid)]
    l.append(drpr)
    c=prop(l,'color'); col=c.get(qn('w:val')).upper() if c is not None else ''
    sz=prop(l,'sz'); pt=int(sz.get(qn('w:val')))/2 if sz is not None else 11
    cls=[]
    if on(prop(l,'b')): cls.append('b')
    if on(prop(l,'i')): cls.append('i')
    if col not in ('','AUTO','000000'):
        R,G,B=(int(col[i:i+2],16) for i in (0,2,4))
        if R>G+40 and R>B+30: cls.append('red')
        elif G>R+30: cls.append('teal')
    return (tuple(cls),pt,out)
imgs={}
def image(blip,drawing):
    rid=blip.get(qn('r:embed'))
    crop=drawing.find('.//'+qn('a:srcRect'))
    cr=tuple(int(crop.get(k,0))/100000 for k in 'ltrb') if crop is not None else (0,0,0,0)
    if (rid,cr) not in imgs:
        im=Image.open(io.BytesIO(part.related_parts[rid].blob)); im.load()
        w,h=im.size; l,t,r,b=cr
        if any(cr): im=im.crop((int(w*max(l,0)),int(h*max(t,0)),int(w*(1-max(r,0))),int(h*(1-max(b,0)))))
        if im.mode in ('RGBA','LA','P'):
            im=im.convert('RGBA'); bg=Image.new('RGB',im.size,'white'); bg.paste(im,mask=im.split()[3]); im=bg
        im=im.convert('RGB'); im.thumbnail((1100,1100))
        name='img/%02d.jpg'%(len(imgs)+1); im.save(DOCS+'/'+name,quality=80,optimize=True); imgs[(rid,cr)]=name
    return imgs[(rid,cr)]
def para(p,tsid=None):
    ppr=p.find(qn('w:pPr')); psid=None; jc=None
    if ppr is not None:
        s=ppr.find(qn('w:pStyle')); psid=s.get(qn('w:val')) if s is not None else None
        j=ppr.find(qn('w:jc')); jc=j.get(qn('w:val')) if j is not None else None
    if not jc and psid:
        for s in chain(psid):
            j=s.find(qn('w:pPr')+'/'+qn('w:jc'))
            if j is not None: jc=j.get(qn('w:val')); break
    runs=[]; pics=[]
    for r in p.iter(qn('w:r')):
        if any(a.tag.endswith('}Fallback') for a in r.iterancestors()): continue
        x=run_html(r,psid,tsid)
        if x:
            if runs and runs[-1][:2]==x[:2]: runs[-1]=(x[0],x[1],runs[-1][2]+x[2])
            else: runs.append(x)
        for dr in r.findall('.//'+qn('w:drawing')):
            for b in dr.iter(qn('a:blip')): pics.append(image(b,dr))
    s=''
    for cls,pt,t in runs:
        c=list(cls)
        if pt>=13: c.append('h')
        elif pt<=9.5: c.append('s')
        s+='<span class="%s">%s</span>'%(' '.join(c),t) if c else t
    out=''
    if s.strip():
        out='<p class="%s">%s</p>'%({'center':'c','right':'r'}.get(jc,''),s)
    return out+''.join('<img src="%s" alt="">'%n for n in pics)
blocks={}
for i,el in enumerate(d.element.body.iterchildren()):
    if el.tag==qn('w:p'):
        h=para(el)
        if h: blocks[i]={'p':h}
    elif el.tag==qn('w:tbl'):
        ts=el.find(qn('w:tblPr')+'/'+qn('w:tblStyle')); ts=ts.get(qn('w:val')) if ts is not None else None
        rows=[]
        for tr in el.findall(qn('w:tr')):
            rows.append([''.join(para(p,ts) for p in tc.iter(qn('w:p'))) for tc in tr.findall(qn('w:tc'))])
        blocks[i]={'t':rows}

open(DOCS+'/data.js','w').write('const BLOCKS='+json.dumps(blocks,ensure_ascii=False)+';')
open(DOCS+'/images.js','w').write('const IMAGES='+json.dumps(sorted(set(imgs.values())))+';')
# controllo: nessun carattere perso
import re
src=''.join(t.text or '' for t in d.element.body.iter(qn('w:t')) if not any(a.tag.endswith('}Fallback') for a in t.iterancestors()))
out=''
for b in blocks.values():
    s=b.get('p') or ''.join(c for r in b['t'] for c in r)
    out+=html.unescape(re.sub('<[^>]+>','',s))
norm=lambda x: re.sub(r'\s','',x)
print('caratteri sorgente',len(norm(src)),'estratti',len(norm(out)),'identici',norm(src)==norm(out))
print('immagini',len(imgs))
