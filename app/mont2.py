import glob, sys
from PIL import Image
d='/tmp/claude-0/s/735456945946/scratchpad/app/pv2/'; cs=sys.argv[2].split(','); out=sys.argv[1]
keys=['00-depart','02-A-aide','03-A-pose','10-B-pose','B-suite','oeil-q0','oeil-q1','oeil-fin']
rows=[]
for c in cs:
    fs=sorted(glob.glob(d+c+'-*.png')); pick=[]
    for k in keys:
        m=[f for f in fs if k in f]
        if m: pick.append(m[-1] if k=='B-suite' else m[0])
    rows.append(pick)
w=300; H=int(896*w/414)
P=Image.new('RGB',(8*(w+6),len(rows)*(H+6)),'#888')
for r,row in enumerate(rows):
    for k,f in enumerate(row[:8]): P.paste(Image.open(f).resize((w,H)),(k*(w+6),r*(H+6)))
P.save(d+out); print(P.size)
