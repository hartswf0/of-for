"""Make the readable phone views from the archive. Uses Pillow with WebP."""
from pathlib import Path
import base64,gzip,io,json,re
from PIL import Image
root=Path(__file__).resolve().parent.parent
archive={k:v for f in (root/'bank').glob('*.js') for line in f.read_text().splitlines()
         for k,v in [json.loads('['+line[7:-2]+']')]}
atlas=gzip.decompress(base64.b64decode(archive['file20'])).decode()
ids=re.findall(r'"img": "data:image/[^;]+;base64,__of_(\d+)__"',atlas)
cases=json.loads((root/'source/screens.json').read_text())
assert len(ids)>=len(cases)==30
for group in range(10):
    payload=[]
    for n in range(group*3,group*3+3):
        screen=cases[n]
        photo=Image.open(io.BytesIO(base64.b64decode(archive['asset'+ids[n]])))
        assert list(photo.size)==screen['dims']
        x,y,w,h=screen['crop']
        img=photo.convert('RGB').crop((x,y,x+w,y+h))
        img.thumbnail((720,1650),Image.Resampling.LANCZOS)
        output=io.BytesIO()
        img.save(output,format='WEBP',quality=90,method=5)
        payload.append(f'supply("phone{n}","{base64.b64encode(output.getvalue()).decode()}");\n')
    (root/'streets'/f'phone-{group}.js').write_text(''.join(payload))
