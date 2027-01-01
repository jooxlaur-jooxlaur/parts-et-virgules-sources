import sys,glob
from PIL import Image, ImageDraw
pre, out = sys.argv[1], sys.argv[2]
fs = sorted(sum([glob.glob(f'{p}' if '/' in p else f'vu/{p}') for p in pre.split(',')], []))
ims=[Image.open(f).convert('RGB') for f in fs]
if not ims: sys.exit('rien')
w,h=ims[0].size; n=len(ims); cols=min(n,5); rows=(n+cols-1)//cols
c=Image.new('RGB',(cols*(w+10),rows*(h+26)),'white'); d=ImageDraw.Draw(c)
for k,(f,i) in enumerate(zip(fs,ims)):
    x=(k%cols)*(w+10); y=(k//cols)*(h+26); c.paste(i,(x,y+24)); d.text((x+4,y+4),f.split('/')[-1],fill='black')
s=0.62; c=c.resize((int(c.width*s),int(c.height*s))); c.save(out); print(out,c.size,[f.split('/')[-1] for f in fs])
