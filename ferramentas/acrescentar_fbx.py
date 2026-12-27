"""Acrescenta clipes FBX do Mixamo ao recursos/gestos.bin, no lugar (sem o deslocamento da raiz). Os clipes que já existem ficam iguais.
Uso: python ferramentas/acrescentar_fbx.py NOME=arquivo.fbx ...
Com --local grava em recursos/local/gestos.bin, que fica fora do Git e substitui clipes de mesmo nome."""
import json, os, struct, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ler_fbx import clipe
P = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'recursos', 'gestos.bin')
b = open(P, 'rb').read(); n = struct.unpack('<I', b[:4])[0]; cab = json.loads(b[4:4 + n]); dados = bytearray(b[4 + n:])
args = [a for a in sys.argv[1:] if a != '--local']
if '--local' in sys.argv:
    fps = cab['fps']; P = os.path.join(os.path.dirname(P), 'local', 'gestos.bin'); os.makedirs(os.path.dirname(P), exist_ok=True); cab, dados = {'fps': fps, 'clips': []}, bytearray()
    if os.path.exists(P): b = open(P, 'rb').read(); n = struct.unpack('<I', b[:4])[0]; cab = json.loads(b[4:4 + n]); dados = bytearray(b[4 + n:])
for a in args:
    nome, arq = a.split('=', 1)
    if any(c['n'] == nome for c in cab['clips']): print('já existe:', nome); continue
    dur, Q, _ = clipe(arq, cab['fps']); u = len(Q) - 1; o = len(dados); dx, dz = [Q[-1][0][i] - Q[0][0][i] for i in (0, 2)]
    for k, (h, R) in enumerate(Q):
        p = [h[0] - Q[0][0][0] - dx * k / u, h[1], h[2] - Q[0][0][2] - dz * k / u]; dados += struct.pack('<3h', *[max(-32767, min(32767, round(c * 4096))) for c in p])
        for q in R: l = sum(c * c for c in q) ** .5 * (1 if q[3] >= 0 else -1); dados += struct.pack('<3h', *[round(c / l * 32767) for c in q[:3]])
    cab['clips'].append({'n': nome, 'q': len(Q), 'd': round(dur, 4), 'o': o}); print(nome, round(dur, 2), len(Q))
c = json.dumps(cab, ensure_ascii=False, separators=(',', ':')).encode('utf8'); c += b' ' * ((4 - len(c) % 4) % 4)
open(P + '.novo', 'wb').write(struct.pack('<I', len(c)) + c + dados); os.replace(P + '.novo', P)
