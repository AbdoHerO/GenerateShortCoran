"""Words on the picture of the story films: film title, place and time, key words, brand, end card. Few and short: the voice tells the story (no running captions)."""
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

from script import ease

ROOT = Path(__file__).resolve().parent.parent.parent
F = ROOT / "renderer" / "fonts"
FONTS = {"title": "ArefRuqaa-Bold.ttf", "key": "Tajawal-ExtraBold.ttf", "text": "Tajawal-Bold.ttf", "small": "Tajawal-Medium.ttf", "latin": "Montserrat-SemiBold.ttf", "poster": "Lalezar-Regular.ttf"}
HANDLE = "@without_riya2"


def img(text, font="key", size=64, col=(245, 240, 230), glow=None, shadow=.75, track=0, pad=60, stroke=0):
    """A line of text as an RGBA picture with a soft shadow (or a coloured glow)."""
    f = ImageFont.truetype(str(F / FONTS[font]), size, layout_engine=ImageFont.Layout.RAQM); ar = any("\u0600" <= c <= "\u06ff" for c in text); k = dict(direction="rtl", language="ar") if ar else {}
    lines = text.split("\n"); d0 = ImageDraw.Draw(Image.new("L", (4, 4))); B = [d0.textbbox((0, 0), q, font=f, stroke_width=stroke, **k) for q in lines]; lh = int(size * 1.35); w = max(b[2] - b[0] for b in B) + 2 * pad; h = lh * len(lines) + 2 * pad
    m = Image.new("L", (w, h)); d = ImageDraw.Draw(m)
    for i, (q, b) in enumerate(zip(lines, B)):
        d.text(((w - (b[2] - b[0])) / 2 - b[0], pad + i * lh + (lh - size) / 2 - size * .08), q, font=f, fill=255, stroke_width=stroke, **k)
    s = m.filter(ImageFilter.GaussianBlur(size * .14 + 4)).point(lambda v: min(255, int(v * 1.7 * shadow))); sc = glow or (0, 0, 0); out = Image.new("RGBA", (w, h), (*sc, 0)); out.putalpha(s); top = Image.new("RGBA", (w, h), (*col, 0)); top.putalpha(m); out.alpha_composite(top); return out


def show(t, a, b, fi=.5, fo=.5):
    return ease((t - a) / fi) * ease((b - t) / fo)


_C = {}


def _get(key, fn):
    if key not in _C:
        _C[key] = fn()
    return _C[key]


def word(text, a, b, x=.5, y=.5, size=92, font="key", col=(245, 240, 230), glow=None, drift=.012):
    """A key word or a short line from a to b (seconds), centre at x, y (parts of the frame); it moves a little."""
    def f(E, t, d):
        if a <= t <= b:
            k = (text, font, size, col, glow); im = _get(k, lambda: img(text, font, size, col, glow)); E.text(k, im, int(x * E.w - im.width / 2), int((y + drift * (.5 - (t - a) / (b - a))) * E.h - im.height / 2), show(t, a, b))
    return f


def label(line1, line2, a, b, side="right"):
    """Place and time in the lower corner: a thin line, the name, the smaller line under it."""
    def mk():
        i1 = img(line1, "key", 50, pad=30); i2 = img(line2, "small", 34, (214, 205, 188), pad=30) if line2 else None; w = max(i1.width, i2.width if i2 else 0) + 40; im = Image.new("RGBA", (w, 176)); r = side == "right"
        im.alpha_composite(i1, (w - 26 - i1.width if r else 26, 6)); i2 and im.alpha_composite(i2, (w - 26 - i2.width if r else 26, 74)); ImageDraw.Draw(im).rectangle((w - 14, 42, w - 9, 142) if r else (9, 42, 14, 142), fill=(214, 60, 44, 255)); return im
    def f(E, t, d):
        if a <= t <= b:
            k = ("label", line1, line2, side); im = _get(k, mk); s = show(t, a, b, .6, .5); E.text(k, im, int(E.w - 96 - im.width + (1 - s) * 30) if side == "right" else int(96 - (1 - s) * 30), E.h - 250, s)
    return f


def title(name, series, a, b):
    """The title of the film: over a dark moment, after the hook."""
    def f(E, t, d):
        if a <= t <= b:
            k = ("title", name); im = _get(k, lambda: img(name, "title", 150, (247, 241, 230), pad=90)); s = show(t, a, b, .9, .7); E.text(k, im, (E.w - im.width) // 2, int(E.h * .46 - im.height / 2 - 8 * (t - a) / (b - a)), s)
            k2 = ("series", series); i2 = _get(k2, lambda: img(series, "text", 44, (232, 222, 200), pad=36, shadow=1.0)); E.text(k2, i2, (E.w - i2.width) // 2, int(E.h * .46 + im.height / 2 - 70), show(t, a + .5, b, .7, .6))
    return f


def brand(until=None, after=0.0):
    """The small handle in the corner."""
    def f(E, t, d):
        if t >= after and t < (until or d):
            im = _get("brand", lambda: img(HANDLE, "latin", 24, (240, 236, 228), shadow=.5, pad=16)); E.text("brand", im, 44, 30, .42 * ease((t - after) / 1.0))
    return f


def note(text, a, b):
    """A quiet line at the bottom centre (« إعادة تمثيل بالرسوم المتحركة »)."""
    def f(E, t, d):
        if a <= t <= b:
            k = ("note", text); im = _get(k, lambda: img(text, "small", 32, (222, 216, 204), pad=24)); E.text(k, im, (E.w - im.width) // 2, E.h - 112, .85 * show(t, a, b, .6, .6))
    return f


def end(a, ask="ما رأيكم؟ اكتبوه في التعليقات"):
    """The last seconds: the logo, the handle, one question; both sides stay free for YouTube's end screen."""
    def f(E, t, d):
        if t >= a:
            s = ease((t - a) / .9); lg = _get("logo", lambda: Image.open(ROOT / "renderer/brand/without_riyaa_logo_round.png").convert("RGBA").resize((230, 230), Image.LANCZOS)); E.text("logo", lg, (E.w - 230) // 2, int(E.h * .24), s)
            for k, (tx, fo, sz, y, dl, c) in enumerate(((HANDLE, "latin", 44, .50, .3, (245, 240, 230)), (ask, "key", 46, .60, .6, (232, 214, 180)))):
                im = _get(("end", tx), lambda tx=tx, fo=fo, sz=sz, c=c: img(tx, fo, sz, c, pad=30)); E.text(("end", tx), im, (E.w - im.width) // 2, int(E.h * y), ease((t - a - dl) / .8))
    return f
