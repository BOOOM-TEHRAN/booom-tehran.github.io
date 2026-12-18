#!/usr/bin/env python3
"""Rebuild the camera-recognition targets (ar/targets.*) from data.js.

Runs ar-compile.html in headless Chromium, so the result is identical to pressing
the button on that page. Skips the build when the artworks and their photos have
not changed since the last build (fingerprint stored in ar/targets.json).

  python tools/build_targets.py            # build if needed
  python tools/build_targets.py --force    # always build
  python tools/build_targets.py --check    # exit 1 if a rebuild is needed
"""
import asyncio, base64, functools, hashlib, http.server, json, os, pathlib, subprocess, sys, threading

ROOT = pathlib.Path(__file__).resolve().parent.parent
AR = ROOT / "ar"


def artworks():
    js = ("global.window={};require(process.argv[1]);"
          "const a=window.CATALOG.sections.filter(s=>s.kind==='art').flatMap(s=>s.items)"
          ".map(i=>[i.code,i.img]);console.log(JSON.stringify(a))")
    out = subprocess.run(["node", "-e", js, str(ROOT / "data.js")], check=True, capture_output=True, text=True).stdout
    return json.loads(out)


def fingerprint(items):
    h = hashlib.sha256()
    for code, img in items:
        h.update(code.encode()); h.update(b"\0")
        h.update(hashlib.sha256((ROOT / img).read_bytes()).digest())
    return h.hexdigest()[:20]


async def build(port):
    from playwright.async_api import async_playwright
    args = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ.get("CHROME") or None, args=args)
        page = await browser.new_page()
        page.on("pageerror", lambda e: print("page error:", e, file=sys.stderr))
        await page.goto(f"http://127.0.0.1:{port}/ar-compile.html")
        await page.wait_for_timeout(1500)
        await page.click("#go")
        await page.wait_for_function("window.__targets", timeout=40 * 60 * 1000)
        res = await page.evaluate("""(() => {
          const b64 = (b) => { let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); };
          return { mind: b64(__targets.mind), gz: b64(__targets.gz), json: __targets.json };
        })()""")
        await browser.close()
    return res


def main():
    items = artworks()
    missing = [img for _, img in items if not (ROOT / img).exists()]
    if missing:
        sys.exit("missing artwork photos: " + ", ".join(missing))
    fp = fingerprint(items)
    try:
        cur = json.loads((AR / "targets.json").read_text())
    except Exception:
        cur = {}
    fresh = cur.get("source") == fp and [t["code"] for t in cur.get("targets", [])] == [c for c, _ in items]
    if "--check" in sys.argv:
        print("up to date" if fresh else "rebuild needed"); sys.exit(0 if fresh else 1)
    if fresh and "--force" not in sys.argv:
        print(f"targets already match {len(items)} artworks; nothing to do"); return

    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a, **k): pass
    handler = functools.partial(Quiet, directory=str(ROOT))
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    try:
        res = asyncio.run(build(srv.server_address[1]))
    finally:
        srv.shutdown()

    manifest = json.loads(res["json"])
    codes = [t["code"] for t in manifest["targets"]]
    if codes != [c for c, _ in items]:
        sys.exit("built targets do not match data.js")
    manifest["source"] = fp
    (AR / "targets.mind").write_bytes(base64.b64decode(res["mind"]))
    (AR / "targets.mind.gz").write_bytes(base64.b64decode(res["gz"]))
    (AR / "targets.json").write_text(json.dumps(manifest, indent=1) + "\n")
    print(f"built {len(codes)} targets · {manifest['bytes']['gz'] // 1024} KB gzipped")


if __name__ == "__main__":
    main()
