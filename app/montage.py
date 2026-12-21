import sys, glob
from PIL import Image
d, pref, out = sys.argv[1], sys.argv[2], sys.argv[3]; cols = int(sys.argv[4]) if len(sys.argv) > 4 else 6; filt = sys.argv[5].split(',') if len(sys.argv) > 5 else None
fs = sorted(glob.glob(d + '/' + pref + '*.png'))
if filt: fs = [f for f in fs if any(x in f for x in filt)]
ims = [Image.open(f) for f in fs]; w = 300; ims = [i.resize((w, int(i.height*w/i.width))) for i in ims]; hh = max(i.height for i in ims); rows = (len(ims) + cols - 1)//cols
P = Image.new('RGB', (cols*(w + 6), rows*(hh + 6)), '#888')
for k, im in enumerate(ims): P.paste(im, ((k % cols)*(w + 6), (k//cols)*(hh + 6)))
P.save(out); print(len(ims), P.size)
