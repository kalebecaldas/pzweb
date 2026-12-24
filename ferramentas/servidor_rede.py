"""Abre o jogo para os aparelhos da rede de casa. Só leitura: entrega a página, src e recursos, e mais nada.
Uso: python ferramentas/servidor_rede.py [porta] [ip]. Para desligar, feche a janela."""
import http.server, ipaddress, os, re, socket, sys
RAIZ = os.path.realpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
TIPOS = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.glb': 'model/gltf-binary', '.bin': 'application/octet-stream'}
PODE = re.compile(r'(?:src/(?!teste_)[A-Za-z0-9_]+\.(?:js|css)|recursos/[A-Za-z0-9_]+\.(?:json|bin|glb))')

def ip_da_casa():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try: s.connect(('192.168.0.1', 9)); ip = s.getsockname()[0]  # não envia nada: só pergunta ao Windows por qual placa sairia
    except OSError: ip = ''
    finally: s.close()
    return ip if ip.startswith('192.168.') else None

class H(http.server.BaseHTTPRequestHandler):
    timeout = 20; server_version = 'jogo'; sys_version = ''
    def arquivo(self):
        if ipaddress.ip_address(self.client_address[0]) not in REDE or self.headers.get('Host') not in (f'{IP}:{PORTA}', IP): return None
        c = self.path.split('?', 1)[0]; c = 'index.html' if c in ('/', '/index.html') else c[1:]
        if c != 'index.html' and not PODE.fullmatch(c): return None
        f = os.path.realpath(os.path.join(RAIZ, *c.split('/')))  # um atalho para fora da pasta muda o caminho e é barrado
        return f if f == os.path.join(RAIZ, *c.split('/')) and os.path.isfile(f) else None
    def responde(self, corpo):
        f = self.arquivo()
        if not f: self.send_error(404, 'Nao existe'); return
        with open(f, 'rb') as a:
            d = a.read()
        self.send_response(200); self.send_header('Content-Type', TIPOS[os.path.splitext(f)[1]]); self.send_header('Content-Length', str(len(d))); self.send_header('Cache-Control', 'no-cache'); self.send_header('X-Content-Type-Options', 'nosniff'); self.end_headers()
        if corpo: self.wfile.write(d)
    def do_GET(self): self.responde(True)
    def do_HEAD(self): self.responde(False)
    def log_message(self, *a): pass

class S(http.server.ThreadingHTTPServer): allow_reuse_address = False; daemon_threads = True; request_queue_size = 128

if __name__ == '__main__':
    PORTA = int(sys.argv[1]) if len(sys.argv) > 1 else 8080; IP = sys.argv[2] if len(sys.argv) > 2 else ip_da_casa()
    if not IP or not ipaddress.ip_address(IP).is_private: sys.exit('Nao achei a rede de casa neste PC.')
    REDE = ipaddress.ip_network(IP + '/24', strict=False)
    try: s = S((IP, PORTA), H)
    except OSError as e: sys.exit(f'Nao consegui abrir a porta {PORTA}. O jogo ja esta ligado na rede? ({e})')
    print(f'\n  O jogo esta aberto na rede da casa.\n\n  Em outro aparelho, abra:  http://{IP}:{PORTA}\n\n  Para desligar, feche esta janela.\n', flush=True)
    try: s.serve_forever()
    except KeyboardInterrupt: pass
