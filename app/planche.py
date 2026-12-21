import sys, glob
from PIL import Image
pat, out, cols = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 6
fs = sorted(glob.glob(pat)); per = cols*2
for k in range(0, len(fs), per):
    g = fs[k:k+per]; ims = [Image.open(f) for f in g]; w, h = ims[0].size
    S = Image.new('RGB', (w*cols, h*((len(g)+cols-1)//cols)), 'white')
    for i, im in enumerate(ims): S.paste(im, ((i % cols)*w, (i//cols)*h))
    S.save(f'{out}-{k//per+1}.png'); print(f'{out}-{k//per+1}.png', [f.split('/')[-1] for f in g])
