import http.server
import webbrowser
import os
import sys

PORT = 8765
LINK_NAME = "physucs"
os.chdir(os.path.dirname(os.path.abspath(__file__)))


class ReuseThreadingHTTPServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        '.js': 'application/javascript',
        '.mjs': 'application/javascript',
        '.css': 'text/css',
        '.html': 'text/html',
    }

    def do_GET(self):
        prefix = f"/{LINK_NAME}"
        if self.path == "/" or self.path == prefix:
            self.send_response(302)
            self.send_header("Location", f"{prefix}/")
            self.end_headers()
            return
        if self.path.startswith(f"{prefix}/"):
            self.path = self.path[len(prefix):] or "/"
        return super().do_GET()


with ReuseThreadingHTTPServer(("127.0.0.1", PORT), Handler) as httpd:
    url = f"http://127.0.0.1:{PORT}/{LINK_NAME}/"
    print(f"PH23132 3D Virtual Physics Lab running at {url}", flush=True)
    if "--no-browser" not in sys.argv:
        webbrowser.open(url)
    httpd.serve_forever()
