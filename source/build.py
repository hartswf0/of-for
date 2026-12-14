from pathlib import Path
import json,base64,os,shutil
here=Path(__file__).resolve().parent
os.chdir(here)
base=here.parent
def read(n):return Path(n).read_text()
def data(n):return json.loads(read(n+'.json'))
def b64(n):return base64.b64encode(Path(n).read_bytes()).decode()
def run():
 o={k:data(k) for k in ['quote','patterns','stops','social','screens','pages','critique','ys','bundles','views','first']}
 for i in range(len(o['screens'])):o['bundles']['phone'+str(i)]=f'streets/phone-{i//3}.js'
 o['files']=json.loads((base/'lookup.json').read_text())
 for key,group in o['views'].items():o['bundles'][key]='streets/'+group+'.js'
 for _,book in o['pages']:
  for page in book:page[2]=bool(page[2].strip())
 transcripts=[[p[2] for p in book] for _,book in data('pages')]
 raw=json.dumps(transcripts,ensure_ascii=False)
 o['bundles']['transcripts']='streets/transcripts.js'
 o['bundles']['typeset']='streets/typeset.js'
 (base/'streets/transcripts.js').write_text('supply("transcripts","'+base64.b64encode(raw.encode()).decode()+'");\n')
 readings=[
  ('Symbols','The flame and the steady gaze belong to a practice the man understands as a way to sense the divine.'),
  ('Mood and motivation','He might feel calm. That is a mood. He wants to keep his composure even when he feels upset. That is a motivation.'),
  ('A view of the world','He believes the divine can be present in ordinary life. A lamp can be a place to encounter it.'),
  ('Why it feels true','He experiences something as he concentrates. To him, that experience can count as evidence for his belief.'),
  ('What feels natural','Imagine someone insults him the next day. Restraint may now feel like the only fitting response. This is our example.')
 ]
 clauses=''.join(f'<li><span class="num">({j+1})</span><canvas width="368" height="248" class="seal" aria-hidden="true"></canvas><div><strong>{title}</strong>{reading}</div></li>' for j,(title,reading) in enumerate(readings))
 sentence='“A religion is '+ ' '.join(f'<span>({j+1})</span> {clause}' for j,clause in enumerate(o['quote']))+'”'
 s=read('base.html').replace('@APPROACH@',read('approach.html').replace('@CLAUSES@',clauses).replace('@SENTENCE@',sentence)).replace('@TEACH@',read('figures.js')+read('approach.js'))
 for k,v in {'STYLE':read('look.css')+read('approach.css')+read('reader.css'),'MARK':read('mark.svg'),'MARK2':read('mark.svg').replace('id="o"','id="oo"').replace('id="f"','id="ff"').replace('#o"','#oo"').replace('#f"','#ff"'),'ROMAN':b64('book.woff'),'ITALIC':b64('italic.woff'),'ICO':b64('icon.svg'),'ART':read('art.js')+'\n'+read('engravings.js')+'\n'+read('film.js'),'PLAN':read('plan.js'),'DATA':json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c'),'INSTRUMENT':read('rooms.js')+'\n'+read('detail.js')+'\n'+read('reader.js'),'STREET':read('street.js'),'CAMERA':read('ribbon.js')+'\n'+read('camera.js'),'LICENSE':read('OFL.txt').replace('--','—')}.items():s=s.replace('@'+k+'@',v)
 for single in [False,True]:
  name='City.html' if single else 'index.html'
  out=base/name
  t=s.replace('@ONE@',str(single).lower())
  if single and '--single' not in __import__('sys').argv:continue
  with out.open('w') as f:
   a,b=t.split('@BANK@')
   f.write(a)
   if single:
    def embed(name,v):
     f.write('<script type="application/octet-stream" id="w'+name+'">'+v+'</script>\n')
    for path in sorted(set(o['bundles'].values())):
     for line in (base/path).read_text().splitlines():
      key,value=json.loads('['+line[len('supply('):-2]+']')
      embed(key,value)
   f.write(b)
if __name__=='__main__':run()
