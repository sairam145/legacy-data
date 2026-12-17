"""python3 tools/thumb.py <slug>  -> build/<slug>/thumbnail.jpg (the scene defines window.thumb)"""
import sys,base64,threading,http.server,functools,pathlib
from playwright.sync_api import sync_playwright
R=pathlib.Path(__file__).resolve().parent.parent;slug=sys.argv[1]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
v=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(H,directory=str(R)));threading.Thread(target=v.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);g=b.new_page(viewport=dict(width=1920,height=1080));g.set_default_timeout(180000)
    g.goto(f"http://127.0.0.1:{v.server_port}/build/{slug}/index.html");g.wait_for_function("window.ready");(R/"build"/slug/"thumbnail.jpg").write_bytes(base64.b64decode(g.evaluate("thumb()").split(",")[1]));b.close()
