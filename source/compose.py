"""Rebuild the reading order from the bundled PDFs with PyMuPDF.
Run after editing a source paper, then run build.py. The printed view always
uses the complete facsimile, including tables, page furniture and figures.
"""
import base64, json, re
from pathlib import Path
import fitz

root = Path(__file__).resolve().parent.parent
catalog = json.loads((root/'source/pages.json').read_text())

def clean(s):
    return ' '.join(s.replace('\x00','').replace('\u00ad','').replace('ﬁ','fi').replace('ﬀ','ff').split())

def compose(i, j, page):
    if i in (0,4,7,8) or (i == 13 and j):
        return []
    raw = page.get_text('blocks')
    b = [clean(t[4]) for t in raw]
    rows = [[clean(t) for t in a[4].splitlines() if clean(t)] for a in raw]
    out = []
    def put(tag, value):
        if value: out.append([tag, value])
    def figure(x, y, w, h, description):
        out.append(['figure',[x,y,w,h,description]])
    def story(a,z=None):
        for k in range(a, len(b) if z is None else z):
            lines=rows[k]
            if not lines: continue
            head=lines[0]
            if len(lines)>1 and head.isupper() and len(head)<76 and not head.startswith('“'):
                put('label', head)
                put('p',' '.join(lines[1:]))
            elif re.match(r'^(Source ·|Clifford Geertz ·|Geertz’s (words|definition)|Publisher examples|Research note ·)',b[k]):
                put('credit', b[k])
            elif len(b[k])<72 and (b[k].isupper() or b[k].startswith('INTERPRETATION ·')):
                put('label',b[k])
            elif len(b[k])<63 and not b[k].endswith(('.', '”', '!',',', '↗',':')) and not b[k][0].islower():
                put('h3',b[k])
            elif b[k].startswith('(') and out and out[-1][0]=='p' and not out[-1][1].endswith(('.','?','!')):
                out[-1][1]+=' '+b[k]
            else:put('p',b[k])
    if i==1:
        put('h2',b[1]);story(2,4)
        figure(.052,.197,.895,.146,'The portal uses the arrival time. The course uses the submission time.')
        story(4,18)
    elif i==2:
        put('label',rows[0][0]);put('h2',' '.join(rows[0][1:]))
        if j==0:
            story(1,4);figure(.263,.383,.475,.436,'Two reconstructions of the crossing')
        elif j<=16:
            figure(.053,.205,.43,.387,'Earlier and revised designs')
            for k in range(2,len(b)-1):
                m=re.match(r'^(Of|For|Revision|Test) (.+)',b[k])
                if m: put('label',m[1]);put('p',m[2])
                else:put('p',b[k])
        else:story(1,len(b)-1)
    elif i in (3,16,17):
        put('h2',b[1])
        if not j:figure(.067,.19,.866,.418,'The two piers at the harbor')
        if i!=16 and j in (1,2):
            for k,y in [(2,.168),(3,.576)]:
                figure(.062,y,.876,.302,rows[k][1]);put('h3',rows[k][1]);put('p',' '.join(rows[k][2:]))
        else:
            for k in range(2,len(b)):
                if len(rows[k])>1 and len(rows[k][0])<26 and not rows[k][0].endswith(('.',',')) and k>3:
                    put('label',rows[k][0]);put('p',' '.join(rows[k][1:]))
                else:story(k,k+1)
    elif i==5:
        put('h2',b[1]);put('p',b[2])
        figure(.039,.166,.467,.351,'The five clauses around a lamp')
        put('quote',b[3]+' '+' '.join('('+str(k+1)+') '+' '.join(rows[34+k][1:]).replace('long- lasting','long-lasting') for k in range(5)))
        put('h3',b[4])
        for k in range(6,26,4):
            put('h3',b[k]);put('credit',b[k+1]);put('p',b[k+2]);put('p',b[k+3])
        put('credit',b[26])
    elif i==6:
        put('h2',b[1]);put('p',b[2])
        figure(.05,.18,.9,.36,b[1])
        story(3,11)
    elif i==9 and j<10:
        put('label',rows[1][0]);put('h2',' '.join(rows[1][1:]))
        put('phone',str(j));put('p','A religion is:')
        for k in range(6,21,3):
            put('quote',b[k+2]+' '+b[k]);put('p',b[k+1])
        story(3,6);put('credit',b[21])
    elif i in (10,11) and j<=10 or i==12 and j>=15:
        put('label',rows[0][0]);put('h2',rows[1][0]);put('p',' '.join(rows[1][1:]))
        n=j-15 if i==12 else j
        if n<(30 if i==12 else 10):put('phone',str(n))
        stop=next((k for k,v in enumerate(b) if k>10 and v.startswith('MODEL OF / WHAT')),len(b))
        k=2
        while k<stop:
            if b[k]=='GEERTZ · FULL DEFINITION':
                z=k+1
                while z<stop and (b[z].startswith('A religion') or b[z].startswith('(')):z+=1
                put('quote',' '.join(b[k+1:z]));k=z
            else:story(k,k+1);k+=1
        if stop<len(b):
            k=stop+1
            for part in range(5):
                assert b[k]==str(part+1),(i,j,k,b[k])
                put('h3',b[k+3])
                for u in [k+1,k+5]:
                    put('label',rows[u][0]);put('p',' '.join(rows[u][1:]+[b[u+1]]))
                k+=7
            story(k,k+2)
    elif i==12:
        put('label',rows[1][0]);put('h2',' '.join(rows[1][1:]));put('p',b[2])
        for k in range(3,len(b)):
            m=re.search(r'SCREEN (\d+)',b[k])
            if m:
                put('h3',rows[k][0]);put('phone',str(int(m[1])-1))
            elif b[k]!='Publisher ↗':story(k,k+1)
    elif i==13:
        put('h2',b[0]);story(1)
    elif i==14 and 2<=j<=13:
        put('label',rows[1][0]);put('h2',' '.join(rows[1][1:]))
        put('label',b[2]);put('p',' '.join(b[18:27:2]));put('p',b[27]);story(3,6)
        put('label',b[6])
        for k in range(2):
            put('label',rows[7][k]);put('quote',b[8+k])
        for k in range(28,len(b)):
            if b[k].isnumeric():continue
            s=re.sub('^[1-5] ', '',b[k]);m=re.match(r'^(.+? · (?:OF|FOR))($| .+)',s)
            if m:put('label',m[1]);put('p',m[2].strip())
            else:put('p',s)
        story(10,16)
    elif i==15:
        put('label',rows[0][-1]);put('h2',b[1]);put('p',b[2])
        if not j:figure(.065,.225,.867,.262,'Ten blue chairs and two empty positions. The sign says twelve.')
        story(8 if not j else 3,len(b)-1)
    else:
        put('label',b[0]);put('h2',b[1]);story(2)
    urls=list(dict.fromkeys(link['uri'] for link in page.get_links() if link.get('uri','').startswith(('https://','http://'))))
    if urls:put('urls',urls)
    return out

def main():
    result=[]
    for i,(pdf,leaves) in enumerate(catalog):
        with fitz.open(root/'books'/pdf) as doc:
            assert len(doc)==len(leaves)
            result.append([compose(i,j,page) for j,page in enumerate(doc)])
    data=base64.b64encode(json.dumps(result,ensure_ascii=False,separators=(',',':')).encode()).decode()
    (root/'streets/typeset.js').write_text('supply("typeset","'+data+'");\n')
if __name__=='__main__':main()
