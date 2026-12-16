# Gera figuras em bastão (SVG com variáveis do tema) a partir de SMILES, via RDKit.
import sys, json, math
from rdkit import Chem
from rdkit.Chem import AllChem, rdDepictor
rdDepictor.SetPreferCoordGen(True)
SUB = str.maketrans('0123456789', '₀₁₂₃₄₅₆₇₈₉')
def svg(smi, aria, rot=0, bl=36, pad=26, showC=False, flip=False):
    m = Chem.MolFromSmiles(smi); Chem.Kekulize(m, clearAromaticFlags=True)
    rdDepictor.Compute2DCoords(m)
    conf = m.GetConformer()
    P = []
    for i in range(m.GetNumAtoms()):
        p = conf.GetAtomPosition(i); x, y = p.x, -p.y
        if flip: x = -x
        c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot))
        P.append([x*c - y*s, x*s + y*c])
    # escala: comprimento médio de ligação = bl
    L = [math.dist(P[b.GetBeginAtomIdx()], P[b.GetEndAtomIdx()]) for b in m.GetBonds()]
    k = bl / (sum(L)/len(L))
    P = [[x*k, y*k] for x, y in P]
    xs = [p[0] for p in P]; ys = [p[1] for p in P]
    ox, oy = min(xs) - pad, min(ys) - pad
    P = [[x - ox, y - oy] for x, y in P]
    W = max(xs)*k - min(xs)*k if False else (max(p[0] for p in P) + pad); H = max(p[1] for p in P) + pad
    lab = {}
    for a in m.GetAtoms():
        sym = a.GetSymbol(); h = a.GetTotalNumHs()
        if sym != 'C' or a.GetDegree() == 0:
            i = a.GetIdx(); nb = [P[n.GetIdx()] for n in a.GetNeighbors()]
            mx = sum(q[0] for q in nb)/len(nb) if nb else P[i][0]
            hs = ('H' + (str(h) if h > 1 else '').translate(SUB)) if h else ''
            lab[i] = (hs + sym) if (hs and mx > P[i][0] + 1) else (sym + hs)
            lab[i] = lab[i]
    out = []
    ring = m.GetRingInfo()
    def cen(b):
        for r in ring.BondRings():
            if b.GetIdx() in r:
                at = set()
                for bi in r: bb = m.GetBondWithIdx(bi); at |= {bb.GetBeginAtomIdx(), bb.GetEndAtomIdx()}
                return [sum(P[a][0] for a in at)/len(at), sum(P[a][1] for a in at)/len(at)]
        return None
    for b in m.GetBonds():
        i, j = b.GetBeginAtomIdx(), b.GetEndAtomIdx()
        (x1, y1), (x2, y2) = P[i], P[j]
        dx, dy = x2-x1, y2-y1; d = math.hypot(dx, dy); ux, uy = dx/d, dy/d
        s1 = 9 if i in lab else 0; s2 = 9 if j in lab else 0
        a1 = [x1 + ux*s1, y1 + uy*s1]; a2 = [x2 - ux*s2, y2 - uy*s2]
        ln = lambda p, q: out.append(f'<line x1="{p[0]:.1f}" y1="{p[1]:.1f}" x2="{q[0]:.1f}" y2="{q[1]:.1f}" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>')
        o = b.GetBondTypeAsDouble()
        nx, ny = -uy, ux
        if o == 2:
            c = cen(b)
            if c is not None:
                mxp, myp = (x1+x2)/2, (y1+y2)/2
                if (c[0]-mxp)*nx + (c[1]-myp)*ny < 0: nx, ny = -nx, -ny
                ln(a1, a2); sh = 6; t = 0.16*d
                ln([a1[0]+nx*sh+ux*t*(0 if s1 else 1), a1[1]+ny*sh+uy*t*(0 if s1 else 1)], [a2[0]+nx*sh-ux*t*(0 if s2 else 1), a2[1]+ny*sh-uy*t*(0 if s2 else 1)])
            else:
                # dupla fora de anel: se uma ponta é terminal, centraliza; senão desloca para um lado
                term = m.GetAtomWithIdx(i).GetDegree() == 1 or m.GetAtomWithIdx(j).GetDegree() == 1
                if term and not (i in lab or j in lab):
                    sh = 3.2; ln([a1[0]+nx*sh, a1[1]+ny*sh], [a2[0]+nx*sh, a2[1]+ny*sh]); ln([a1[0]-nx*sh, a1[1]-ny*sh], [a2[0]-nx*sh, a2[1]-ny*sh])
                elif i in lab or j in lab:
                    sh = 3.2; ln([a1[0]+nx*sh, a1[1]+ny*sh], [a2[0]+nx*sh, a2[1]+ny*sh]); ln([a1[0]-nx*sh, a1[1]-ny*sh], [a2[0]-nx*sh, a2[1]-ny*sh])
                else:
                    # lado com mais vizinhos
                    sc = 0
                    for a in (i, j):
                        for n in m.GetAtomWithIdx(a).GetNeighbors():
                            q = P[n.GetIdx()]; sc += (q[0]-x1)*nx + (q[1]-y1)*ny
                    if sc < 0: nx, ny = -nx, -ny
                    ln(a1, a2); sh = 6; t = 0.14*d
                    ln([a1[0]+nx*sh+ux*t, a1[1]+ny*sh+uy*t], [a2[0]+nx*sh-ux*t, a2[1]+ny*sh-uy*t])
        elif o == 3:
            ln(a1, a2); sh = 5
            ln([a1[0]+nx*sh, a1[1]+ny*sh], [a2[0]+nx*sh, a2[1]+ny*sh]); ln([a1[0]-nx*sh, a1[1]-ny*sh], [a2[0]-nx*sh, a2[1]-ny*sh])
        else:
            ln(a1, a2)
    for i, t in lab.items():
        x, y = P[i]
        sym = m.GetAtomWithIdx(i).GetSymbol()
        if t == sym: anc, xx = 'middle', x
        elif t.startswith(sym): anc, xx = 'start', x - 5.5
        else: anc, xx = 'end', x + 5.5
        out.append(f'<text x="{xx:.1f}" y="{y+5:.1f}" text-anchor="{anc}" class="pt pt-lab" style="fill:var(--ink)">{t}</text>')
    W = math.ceil(W); H = math.ceil(H)
    return W, H, ''.join(out)
if __name__ == '__main__':
    spec = json.load(open(sys.argv[1]))
    js = ['/* Figuras em bastão geradas a partir de SMILES (RDKit). Não editar à mão: rodar o gerador. */']
    for nome, d in spec.items():
        W, H, inner = svg(d['smi'], d['aria'], d.get('rot', 0), flip=d.get('flip', False))
        aria = d['aria'].replace('"', '&quot;')
        js.append(f"const {nome} = fig('0 0 {W} {H}', \"{aria}\", `{inner}`, {min(W+20, 320)});")
    open(sys.argv[2], 'w').write('\n'.join(js) + '\n')
    print('ok', len(spec))
