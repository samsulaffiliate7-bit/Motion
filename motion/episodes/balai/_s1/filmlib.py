"""Pembantu FILM Season 1 (16:9): pakai ulang shot + data episode lama dengan narasi baru. Konsep: docs/konsep/S1-FILM-BALAI.md."""
import importlib.util, os
HERE = os.path.dirname(os.path.abspath(__file__)); EPS = os.path.dirname(HERE)
_cache = {}


def old(ep):
    if ep not in _cache:
        sp = importlib.util.spec_from_file_location(f"old_{ep}", os.path.join(EPS, ep, "episode.py")); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
        _cache[ep] = (m, m.compute())
    return _cache[ep]


def sc(ep, typ, say, sfx=None):
    m, v = old(ep); src = next(s for s in m.SCENES if s["type"] == typ)
    d = dict(type=typ, kicker="", sub="", data=list(src["data"]), vals={k: v[k] for k in src["data"]}, say=say)
    if sfx: d["sfx"] = sfx
    return d


def bab(no, judul, ket, waktu, say):
    return dict(type="F_BAB", kicker="", sub="", data=[], vals=dict(no=no, judul=judul, ket=ket, waktu=waktu), say=say)


def putusan(pilihan, suara, waktu, say):
    return dict(type="F_PUTUSAN", kicker="", sub="", data=[], vals=dict(pilihan=pilihan, suara=suara, waktu=waktu), say=say)


def film(typ, say, sfx=None, **vals):
    d = dict(type=typ, kicker="", sub="", data=[], vals=vals, say=say)
    if sfx: d["sfx"] = sfx
    return d


def ids(scenes):
    for i, s in enumerate(scenes): s["id"] = f"c{i + 1}"
    return scenes


def hud(hari, *eps):
    """vars timeline = gabungan compute() episode lama yang dipakai (beberapa shot lama membaca TL.vars), HUD film menimpa."""
    def f():
        v = {}
        for e in eps: v.update(old(e)[1])
        v["hud"] = dict(judul="DESA TERAKHIR", hari=hari, items=[]); return v
    return f


COMMON = dict(FORMAT="16:9", MUSIC="tegang", CONFIG_OVERRIDE={"style": "zombie", "theme": {"look": "premium", "figure": "stick", "exposure": 1.18}})
