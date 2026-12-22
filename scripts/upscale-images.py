"""
Rebuild 4K site images from the generated source art.

  python scripts/upscale-images.py fast     # instant Lanczos 3840px pass for any black/missing output
  python scripts/upscale-images.py esrgan   # Real-ESRGAN x4 (fixed 200px tiles) replaces each file

Env: NHG_ASSETS (source folder), ESRGAN_EXE (realesrgan-ncnn-vulkan.exe path).
Fixed tiles matter: auto tile size on Intel iGPUs silently writes black frames.
"""
import os
import re
import subprocess
import sys
import tempfile

from PIL import Image, ImageFilter, ImageStat

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "images")
ASSETS = os.environ.get(
    "NHG_ASSETS", r"C:\Users\hrvph_gg5w5\.cursor\projects\c-Users-hrvph-gg5w5-Desktop-nhg\assets"
)
EXE = os.environ.get("ESRGAN_EXE", os.path.join(tempfile.gettempdir(), "esrgan", "realesrgan-ncnn-vulkan.exe"))
WORK = os.path.join(tempfile.gettempdir(), "nhg-upscale")
PAT = re.compile(r"^(v[1235])-(.+)\.jpg$")


def dark(path):
    return ImageStat.Stat(Image.open(path).convert("L").resize((32, 32))).mean[0] < 8


def differs(a, b):
    """True when two renders of the same art disagree (e.g. partly black tiles)."""
    sa = Image.open(a).convert("L").resize((16, 16))
    sb = Image.open(b).convert("L").resize((16, 16))
    diff = [abs(x - y) for x, y in zip(sa.tobytes(), sb.tobytes())]
    return max(diff) > 60 or sum(diff) / len(diff) > 12


def save(im, dst):
    im = im.convert("RGB")
    im.thumbnail((3840, 3840), Image.LANCZOS)
    part = os.path.join(WORK, "part.jpg")
    im.save(part, "JPEG", quality=86, optimize=True, progressive=True)
    os.replace(part, dst)
    return im.size


def jobs():
    for f in sorted(os.listdir(ASSETS)):
        m = PAT.match(f)
        if m:
            yield os.path.join(ASSETS, f), os.path.join(OUT, m.group(1), m.group(2) + ".jpg")


def fast():
    force = set(filter(None, os.environ.get("NHG_FORCE", "").split(",")))
    for src, dst in jobs():
        ok = os.path.exists(dst) and not dark(dst) and not differs(dst, src)
        if os.path.basename(src) not in force and ok:
            continue
        im = Image.open(src).convert("RGB")
        k = 3840 / max(im.size)
        im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        im = im.filter(ImageFilter.UnsharpMask(radius=1.6, percent=60, threshold=2))
        print("fast", os.path.relpath(dst, ROOT), save(im, dst), flush=True)


def esrgan():
    done = os.path.join(WORK, "done")
    os.makedirs(done, exist_ok=True)
    tmp = os.path.join(WORK, "x4.png")
    for src, dst in jobs():
        marker = os.path.join(done, os.path.basename(src))
        if os.path.exists(marker):
            continue
        r = subprocess.run(
            [EXE, "-i", src, "-o", tmp, "-n", "realesrgan-x4plus", "-s", "4", "-t", "200"],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        if r.returncode != 0 or dark(tmp) or differs(tmp, src):
            print("skip (bad output)", os.path.relpath(dst, ROOT), flush=True)
            continue
        print("esrgan", os.path.relpath(dst, ROOT), save(Image.open(tmp), dst), flush=True)
        open(marker, "w").close()


if __name__ == "__main__":
    os.makedirs(WORK, exist_ok=True)
    mode = sys.argv[1] if len(sys.argv) > 1 else "fast"
    if mode in ("fast", "all"):
        fast()
    if mode in ("esrgan", "all"):
        esrgan()
