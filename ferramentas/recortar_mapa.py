# Recorta o centro de Irvington (400 x 400 m) dos dados do projeto para recursos/mapa.json. Uso: python -I ferramentas/recortar_mapa.py <pasta mapa_irvington> recursos/mapa.json
import json, sys, os
P, OUT = sys.argv[1], sys.argv[2]; CX, CY, H = 45, -45, 200
L = lambda f: json.load(open(os.path.join(P, f), encoding='utf8'))
d = L('irvington.json'); pl = L('plantas_das_casas.json'); cm = L('casas_montadas.json')['casas']; po = L('populacao.json')
dentro = lambda x, y, m=0: abs(x - CX) < H - m and abs(y - CY) < H - m
pr = [[b['id'], b['modelo'], b['nome'] or '', round(b['x'] - CX, 2), round(b['y'] - CY, 2), b['giro'], b['largura_m'], b['fundo_m'], b['andares']] for b in d['predios'] if dentro(b['x'], b['y'], 14)]
def corta(p):
    o = []; at = []
    for a, b in zip(p, p[1:]):
        n = 40; ps = [(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n) for i in range(n + 1)]; ins = [dentro(*q, -30) for q in ps]
        if any(ins):
            i0 = max(0, ins.index(True) - 1); i1 = min(n, n - ins[::-1].index(True) + 1)
            if not at or at[-1] != ps[i0]:
                if len(at) > 1: o.append(at)
                at = [ps[i0]]
            at.append(ps[i1])
    if len(at) > 1: o.append(at)
    return [[[round(x - CX, 2), round(y - CY, 2)] for x, y in q] for q in o]
ruas = [{'n': r['nome'], 'c': r['classe'], 'w': r['pista_m'], 's': r['calcada_m'], 'p': q} for r in d['ruas'] for q in corta(r['pontos'])]
tri = [q for r in d['trilhos'] for q in corta(r['pontos'])]
pop = {'lugares': [[round(a - CX, 1), round(b - CY, 1), m, i, f] for a, b, m, i, f in po['lugares'] if dentro(a, b)], 'areas': [[a - CX, b - CY, n] for a, b, n in po['areas'] if dentro(a, b, -100) and n], 'rotas': [[[round(a - CX), round(b - CY)] for a, b in r if dentro(a, b, -60)] for r in po['rotas']], 'bordas': po['bordas']}
json.dump({'origem': [CX, CY], 'credito': d['credito'], 'predios': pr, 'ruas': ruas, 'trilhos': tri, 'plantas': pl['casas'], 'cores': {k: [v['cor_hex'], v['telhado']] for k, v in cm.items()}, 'pop': pop}, open(OUT, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print(len(pr), 'predios', len(ruas), 'ruas', len(tri), 'trilhos', len(pop['lugares']), 'lugares', [len(r) for r in pop['rotas']], os.path.getsize(OUT))
