# vérifie, par un calcul indépendant (fractions exactes), que chaque paire du Coup d'œil est bien classée « pareil » ou « pas pareil »
import re, sys
from fractions import Fraction as F
from decimal import Decimal, ROUND_HALF_UP
SUP = {'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-'}
def val(s):
    s = s.strip().replace('≈', '').replace('€', '').strip()
    m = re.match(r'^\[(\w+) (\d+)/(\d+)', s)
    if m: return F(int(m[2]), int(m[3]))
    s = re.sub(r'(\d) (\d{3})', r'\1\2', s); s = re.sub(r'(\d) (\d{3})', r'\1\2', s)
    s = s.replace('−', '-').replace('×', '*').replace('÷', '/').replace(' de ', ' * ')
    s = re.sub(r'(\d+) %', r'F(\1,100)', s)
    s = re.sub(r'√(\d+)', lambda m: str(int(int(m[1])**.5)), s)
    s = re.sub(r'10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)', lambda m: 'F(10)**(' + ''.join(SUP[c] for c in m[1]) + ')', s)
    s = re.sub(r'(?<![\d,(])(\d+)/(\d+)', r'F(\1,\2)', s)                 # une fraction écrite a/b = un seul nombre
    s = re.sub(r'(?<![\w(,])(\d+),(\d+)', lambda m: 'F(%d,%d)' % (int(m[1] + m[2]), 10**len(m[2])), s)
    s = re.sub(r'(?<![\w,(])(\d+)(?![\d,)]|\s*\))', r'F(\1)', s) if 'F(' not in s else re.sub(r'(?<![\w,(])(\d+)(?![\d,)])', r'F(\1)', s)
    return eval(s)
ko = n = 0; ch = None
for l in open(sys.argv[1]):
    l = l.rstrip('\n')
    if l and not l.startswith(' '): ch = l.split()[0]; continue
    m = re.match(r'^  ([=≠]) (.*?)  ~  (.*?)   «', l)
    if not m: continue
    n += 1; dit = m[1] == '='; g, d = m[2], m[3]
    if ch == 'fracneg': g = g.replace(' | ', ' ')
    try:
        if ch == 'proportion':
            a = [F(x.replace(',', '.')) for x in re.findall(r'\d+', g)]; b = [F(x) for x in re.findall(r'\d+', d)]; vrai = a[0]/a[1] == b[0]/b[1]
        elif ch == 'arrondir':
            vrai = int(Decimal(g.replace(',', '.')).quantize(Decimal(1), rounding=ROUND_HALF_UP)) == int(d.replace('≈', ''))
        elif ch == 'evolution':
            x = F(re.match(r'(\d+) €', g)[1])
            for sg, pc in re.findall(r'([+−]) (\d+) %', g): x = x*(100 + int(pc)*(1 if sg == '+' else -1))/100
            vrai = x == val(d)
        elif ch == 'cache':
            ga, dr = g.split(' = '); X = val(d); vrai = val(ga.replace('?', 'X')) == val(dr)
        elif g.startswith('L’opposé de '): vrai = -val(g[12:]) == val(d)
        elif g.startswith('L’inverse de '): vrai = 1/val(g[13:]) == val(d)
        else: vrai = val(g) == val(d)
    except Exception as e: print('ILLISIBLE', ch, l, repr(e)); ko += 1; continue
    if vrai != dit: print('FAUX', ch, l); ko += 1
print(n, 'paires vérifiées,', ko, 'problèmes')
