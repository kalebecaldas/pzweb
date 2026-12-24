"""Servidor local simples para desenvolver o Project Zombie WEB (sem cache)."""
import http.server, os, sys
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORTA = int(sys.argv[1]) if len(sys.argv) > 1 else 5173

class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript', '.mjs': 'text/javascript'}
    def __init__(self, *a, **k): super().__init__(*a, directory=RAIZ, **k)
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()
    def log_message(self, *a): pass

if __name__ == '__main__':
    http.server.ThreadingHTTPServer.allow_reuse_address = True
    http.server.ThreadingHTTPServer.request_queue_size = 128  # a página pede dezenas de arquivos de uma vez
    with http.server.ThreadingHTTPServer(('127.0.0.1', PORTA), H) as s:
        print(f'Project Zombie WEB em http://localhost:{PORTA}', flush=True)
        s.serve_forever()
