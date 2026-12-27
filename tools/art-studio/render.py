#!/usr/bin/env python3
"""Render MathRaccoon's 3D artwork to image files.

    python3 render.py OUTDIR [--ids a,b,c] [--size 512] [--ss 2] [--spp 48] [--format webp] [--quality 86] [--pad 0.03]

Needs: playwright with Chromium (WebGL2 + float render targets), numpy, Pillow.
"""
import argparse, asyncio, base64, pathlib, time
import numpy as np
from PIL import Image
from playwright.async_api import async_playwright

HERE = pathlib.Path(__file__).resolve().parent


# Pictures that are also wanted small: id → width. Saved next to the big one as "<id>-small".
SMALL = {"valley-front": 1200, "valley-back": 1200, **{f"tile-{n}": 96 for n in ("note", "speaker", "moon", "hug", "memo", "paw", "trophy")}}


def shrink(im, w):
    a = np.asarray(im.convert("RGBA")).astype(np.float32) / 255
    return to_image({"data": None, "a": a}, w, round(im.height * w / im.width), False, 0)


def to_image(res, out_w, out_h, crop, pad):
    a = res["a"] if "a" in res else np.frombuffer(base64.b64decode(res["data"]), np.uint8).reshape(res["h"], res["w"], 4)[::-1].astype(np.float32) / 255
    a = a.copy()
    a[..., :3] *= a[..., 3:4]  # premultiply, so resizing cannot bleed edge colours
    if crop:
        ys, xs = np.where(a[..., 3] > 0.02)
        x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
        asp = out_w / out_h
        bh = int(max((x1 - x0) / asp, y1 - y0) * (1 + pad)); bw = int(bh * asp)
        cx = (x0 + x1) // 2
        sq = np.zeros((bh, bw, 4), np.float32)
        ox = bw // 2 - cx                      # centre horizontally
        oy = bh - int(bh * pad / 2) - y1       # sit on the bottom edge
        for_y = slice(max(0, oy + y0), min(bh, oy + y1)); src_y = slice(for_y.start - oy, for_y.stop - oy)
        for_x = slice(max(0, ox + x0), min(bw, ox + x1)); src_x = slice(for_x.start - ox, for_x.stop - ox)
        sq[for_y, for_x] = a[src_y, src_x]
        a = sq
    chans = [np.asarray(Image.fromarray(a[..., i]).resize((out_w, out_h), Image.LANCZOS)) for i in range(4)]
    o = np.clip(np.stack(chans, -1), 0, 1)
    al = o[..., 3:4]
    o[..., :3] = np.where(al > 1e-4, np.clip(o[..., :3] / np.maximum(al, 1e-4), 0, 1), 0)
    return Image.fromarray((o * 255 + 0.5).astype(np.uint8), "RGBA")


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("out"); ap.add_argument("--ids", default=""); ap.add_argument("--size", type=int, default=512)
    ap.add_argument("--ss", type=float, default=2); ap.add_argument("--spp", type=int, default=48)
    ap.add_argument("--format", default="webp"); ap.add_argument("--quality", type=int, default=86)
    ap.add_argument("--pad", type=float, default=0.03)
    a = ap.parse_args()
    out = pathlib.Path(a.out); out.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(headless=True, channel="chromium", args=["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist", "--allow-file-access-from-files"])
        pg = await b.new_page(); pg.set_default_timeout(0)
        pg.on("pageerror", lambda e: print("PAGE ERROR", e))
        await pg.goto((HERE / "studio.html").as_uri())
        ids = [i for i in a.ids.split(",") if i] or await pg.evaluate("Object.keys(Studio.MODELS)")
        failed = []
        for i in ids:
            v = await pg.evaluate("id => { const m = Studio.MODELS[id]; return m ? (m.out || {}) : null }", i)
            if v is None: raise SystemExit(f"unknown model: {i}")
            w, h = v.get("w", a.size), v.get("h", a.size)
            t = time.time()
            try:
                r = await pg.evaluate("([id,o]) => Studio.render(id,o)", [i, {"w": int((w if v.get("crop") is False else max(w, h)) * a.ss), "h": int((h if v.get("crop") is False else max(w, h)) * a.ss), "spp": v.get("spp", a.spp)}])
            except Exception as e:
                failed.append(i); print(f"{i}: FAILED\n" + "\n".join(str(e).splitlines()[:12]), flush=True); continue
            im = to_image(r, w, h, v.get("crop", True), a.pad)
            f = out / f"{i}.{a.format}"
            if v.get("opaque"): im = im.convert("RGB")
            im.save(f, quality=v.get("quality", a.quality), method=6) if a.format == "webp" else im.save(f)
            if i in SMALL: shrink(im, SMALL[i]).save(out / f"{i}-small.{a.format}", quality=82)
            print(f"{i}: {w}x{h} {time.time()-t:.1f}s {f.stat().st_size//1024} KB", flush=True)
        await b.close()
    if failed: raise SystemExit("failed: " + ", ".join(failed))

asyncio.run(main())
