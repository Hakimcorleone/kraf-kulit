"""Prerender: bake the rendered homepage HTML into dist/index.html so crawlers and
link previews see real text without running JS. Run after `vite build`:
    python3 scripts/prerender.py
Needs Chromium (CHROME env or the Hermes bundled one)."""
import http.server, os, re, subprocess, threading, functools

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, "dist")
CHROME = os.environ.get("CHROME", "/root/.hermes/tools/chromium-1208/chrome-linux64/chrome")

class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
H = functools.partial(Q, directory=DIST)
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{srv.server_address[1]}/"

dom = subprocess.run([CHROME, "--headless=new", "--no-sandbox", "--disable-gpu", "--virtual-time-budget=6000",
                      "--window-size=1280,900", "--dump-dom", url], capture_output=True, text=True, timeout=90).stdout
srv.shutdown()
m = re.search(r'<div id="root">(.*)</div>\s*</body>', dom, re.S)
if not m or "<h1" not in m.group(1):
    raise SystemExit("prerender failed: root not rendered")
inner = m.group(1)
# keep the toast/floating bits but drop anything browser-only state like "in" reveal flags
inner = inner.replace(' in"', '"')
path = os.path.join(DIST, "index.html")
html = open(path, encoding="utf-8").read()
html = html.replace('<div id="root"></div>', f'<div id="root">{inner}</div>', 1)
open(path, "w", encoding="utf-8").write(html)
print("prerendered", len(inner), "chars,", inner.count("<h2"), "h2,", inner.count("<img"), "img")
