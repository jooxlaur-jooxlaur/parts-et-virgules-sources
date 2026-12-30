import re,sys,os
for d in sys.argv[1:]:
    G=P3=PO=0; manq=[]; det=[]
    for c in range(25):
        f=f'{d}/c{c}.txt'
        t=open(f,encoding='utf8',errors='replace').read() if os.path.exists(f) else ''
        m=re.findall(r'(\d+) gestes filmés · (\d+) avec 3 changements ou plus · (\d+) où',t)
        if not m: manq.append(c+1); continue
        g,a,b=map(int,m[-1]); G+=g; P3+=a; PO+=b
        if a or b: det.append(f'ch{c+1}:{a}/{b}')
    print(f'{d} : {G} gestes · {P3} avec 3 changements ou plus · {PO} « pompes » · chapitres sans bilan : {manq or "aucun"}'); print('   détail (≥3 / pompes) :', ' '.join(det) or 'rien')
