"""Atualiza a página ao vivo. Uso: python avisar.py "fazendo agora" ["parte pronta"] [--recarregar]"""
import json, os, sys
P = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'docs', 'ao_vivo.json')
j = json.load(open(P, encoding='utf8')); a = [x for x in sys.argv[1:] if not x.startswith('--')]
if a: j['fazendo'] = a[0]
if len(a) > 1 and a[1] not in j['feito']: j['feito'].append(a[1])
if '--recarregar' in sys.argv: j['v'] += 1
json.dump(j, open(P, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
