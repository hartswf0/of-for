"""Optional. Rebuild the small street images from the bundled original works.
Requires Pillow with WebP support. Run build.py afterwards.
"""
from pathlib import Path
import base64,gzip,json,re
def load(name):
 return {k:v for f in (root/name).glob("*.js") for k,v in
         [json.loads('['+x[7:-2]+']') for x in f.read_text().splitlines()]}
from PIL import Image
import io
root=Path(__file__).resolve().parent.parent;out=root/'streets';out.mkdir(exist_ok=True)
bank=load('plates')
index={};blobs={};pages={}
def img(pix,dim,q=77):
 target=io.BytesIO()
 pix.thumbnail(dim,Image.Resampling.LANCZOS)
 pix.save(target,format='WEBP',quality=q,method=4)
 return base64.b64encode(target.getvalue()).decode()
def output(name,entries):
 if not entries:return
 for k in entries:index[k]=name
 (out/(name+'.js')).write_text(''.join('supply("'+k+'","'+v+'");\n' for k,v in entries.items()))
def take(d,b,region=None,suffix='',full=False):
 id='pg%d-%d'%(d,b);key='view%d-%d'%(d,b)+suffix
 if id not in pages:pages.clear();pages[id]=Image.open(io.BytesIO(base64.b64decode(bank[id]))).convert('RGB')
 im=pages[id]
 if region:im=im.crop([round(v*(im.width if i%2==0 else im.height)) for i,v in enumerate(region)])
 blobs[key]=img(im.copy(),(1180,1550) if full else (900,980),84 if full else 77)
# Read the original Pattern Atlas photos in the order of its 30 cases.
archive=load('bank')
atlas=gzip.decompress(base64.b64decode(archive['file20'])).decode()
photoIds=re.findall(r'"img": "data:image/[^;]+;base64,__of_(\d+)__"',atlas)
screens=json.loads((root/'source/screens.json').read_text())
assert len(photoIds)>=len(screens)==30  # The atlas also has a closing illustration.
for j,(v,photoId) in enumerate(zip(screens,photoIds)):
 src=Image.open(io.BytesIO(base64.b64decode(archive['asset'+photoId])))
 assert list(src.size)==v['dims']
 x,y,w,h=v['crop']
 cut=src.convert("RGB").crop((x,y,x+w,y+h))
 cut.thumbnail((300,580))
 frame=io.BytesIO()
 cut.save(frame,format='WEBP',quality=87)
 im=Image.open(frame)
 blobs['front'+str(j)]=img(im,(166,340),75)
del archive
# Normalized print regions match present() in rooms.js.
for b in range(1,9):take(8,b,[.033,.049,.967,.492])
take(5,0,[.039,.166,.506,.517])
for b in range(8):take(4,b,[.142,.057,.497,.95])
take(6,1,[.05,.18,.95,.54])
for n in range(30):
 if n<10:
  take(9,n,[.005,.122,.385,.818]);take(10,n,[.028,.141,.616,.737],'L');take(10,n,[.384,.141,.972,.737],'R')
 else:
  take(12,n+15,[.38,.085,.62,.431]);take(12,n+15,[.02,.086,.584,.431],'L');take(12,n+15,[.416,.086,.98,.431],'R')
 for j in range(5):
  y=.467+.0876*j;take(11 if n<10 else 12,n if n<10 else n+15,[.389,y,.611,y+.085],'j'+str(j))
 take(13,n+1,[.031,.136,.221,.88])
for b in range(15):take(12,b,[.03,.192,.97,.638])
for b in range(2,14):take(14,b,[.04,.119,.96,.234])
take(0,9,[.24,.02,.76,.593])
take(15,0,full=True);take(1,0,[.055,.202,.946,.334]);take(3,1,full=True)
take(3,2,[.06,.551,.955,.802],'a');take(3,2,[.097,.131,.884,.506],'b')
for b in range(1,17):take(2,b,[.054,.209,.481,.569])
start=['front'+str(i) for i in [0,1,2,3,4,5,6,7,8,9,10,12,13,14,15,17,18,19,24,25,29]]+['view8-1','view5-0','view9-0']
seed={k:blobs.pop(k) for k in start}
(root/'source/first.json').write_text(json.dumps(seed,separators=(',',':')))
order=['view4-1','view6-1','view10-0L','view10-0R','view11-0j0','view12-0','view13-1','view14-2','view0-9','view15-0','view1-0','view3-1','view3-2a','view2-1']
groups={k:blobs.pop(k) for k in order};groups.update(blobs)
batch={};k=0
for name,val in groups.items():
 if len(val)+sum(map(len,batch.values()))>395000 and batch:
  output('view-'+str(k),batch);batch={};k+=1
 batch[name]=val
output('view-'+str(k),batch)
(root/'source/views.json').write_text(json.dumps(index,indent=1))
