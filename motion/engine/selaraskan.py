"""Cari batas adegan yang tepat di audio TTS satu panggilan (hasil: SPLIT_AT untuk episode.py) bila pemotongan otomatis meleset.
Cara: audio (cache full.wav + TEMPO) dipotong di SETIAP jeda; tiap potongan ditranskrip Gemini (gemini-3.5-flash, kuota pemeriksa);
transkrip dicocokkan berurutan ke kata-kata naskah; batas adegan = jeda sebelum potongan tempat kata pertama adegan itu jatuh.
Pakai: GOOGLE_API_KEY=dummy python3 motion/engine/selaraskan.py <akun> <ep>"""
import base64, io, json, os, re, subprocess, sys, time, urllib.request, wave, importlib.util, difflib
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
acc, ep = sys.argv[1], sys.argv[2]
epdir = f"{ROOT}/episodes/{acc}/{ep}"
sp = importlib.util.spec_from_file_location("m", f"{epdir}/episode.py"); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
w = wave.open(f"{epdir}/audio_{acc}/full.wav"); sr = w.getframerate(); raw = w.readframes(w.getnframes())
f = getattr(m, "TEMPO", 1)
if f != 1: raw = subprocess.run(["ffmpeg", "-v", "error", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-i", "-", "-filter:a", f"atempo={f}", "-f", "s16le", "-ar", str(sr), "-ac", "1", "-"], input=raw, capture_output=True, check=True).stdout
import struct
pcm = struct.unpack("<%dh" % (len(raw) // 2), raw[:len(raw) // 2 * 2])
win = int(.02 * sr); env = [max(abs(x) for x in pcm[i:i + win]) for i in range(0, len(pcm) - win, win)]
srt = sorted(env); thr = max(300, srt[int(len(srt) * .95)] * .06); sil = [e < thr for e in env]
runs, i = [], 0
while i < len(sil):
    if sil[i]:
        j = i
        while j < len(sil) and sil[j]: j += 1
        if j - i >= 6: runs.append((i, j))
        i = j
    else: i += 1
mids = [(a + b) / 2 * win for a, b in runs]   # sampel
cuts = [0] + [int(x) for x in mids] + [len(pcm)]
segs = [(cuts[k], cuts[k + 1]) for k in range(len(cuts) - 1) if cuts[k + 1] - cuts[k] > sr * .15]
parts = []
for k, (a, b) in enumerate(segs):
    buf = io.BytesIO(); o = wave.open(buf, "wb"); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(struct.pack("<%dh" % (b - a), *pcm[a:b])); o.close()
    parts += [{"text": f"POTONGAN p{k}"}, {"inlineData": {"mimeType": "audio/wav", "data": base64.b64encode(buf.getvalue()).decode()}}]
parts.append({"text": "Tuliskan kata demi kata (bahasa Indonesia) apa yang terdengar di tiap POTONGAN. Jawab JSON object saja, kunci = id (p0, p1, ...), nilai = transkrip (kosong bila tidak ada suara). Angka ditulis sebagai kata."})
body = {"contents": [{"parts": parts}], "generationConfig": {"responseMimeType": "application/json"}}
req = urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent", json.dumps(body).encode(),
                             {"Content-Type": "application/json", "x-goog-api-key": os.environ.get("GOOGLE_API_KEY", "dummy")})
for k in range(4):
    try: r = json.load(urllib.request.urlopen(req, timeout=400)); break
    except urllib.error.HTTPError as e:
        if e.code not in (429, 500, 503) or k == 3: raise
        time.sleep(15 * (k + 1))
got = json.loads(r["candidates"][0]["content"]["parts"][0]["text"])
if isinstance(got, list): got = {k: v for x in got for k, v in x.items()} if all(isinstance(x, dict) for x in got) else {f"p{i}": v for i, v in enumerate(got)}
if not any(f"p{k}" in got for k in range(len(segs))): got = {f"p{i}": v for i, v in enumerate(got.values())}   # kunci ditulis lain: pakai urutan
if "-v" in sys.argv: print(json.dumps(got, ensure_ascii=False)[:1500])
SAMA = {"gua": "gue", "lu": "lo", "enggak": "nggak", "gak": "nggak"}
norm = lambda x: [SAMA.get(w, w) for w in re.sub(r"[^a-z0-9 ]", " ", x.lower()).split()]
heard, owner = [], []   # kata terdengar + potongan asalnya
for k in range(len(segs)):
    for wd in norm(got.get(f"p{k}", "")): heard.append(wd); owner.append(k)
want, scene_of = [], []
for si, s in enumerate(m.SCENES):
    for wd in norm(re.sub(r"\{[^}]*\}", "", s["say"])): want.append(wd); scene_of.append(si)
sm = difflib.SequenceMatcher(None, want, heard, autojunk=False); mp = {}
for a, b, n in sm.get_matching_blocks():
    for q in range(n): mp[a + q] = b + q
at = []
for si in range(1, len(m.SCENES)):
    idxs = [i for i, s in enumerate(scene_of) if s == si]
    hit = next((mp[i] for i in idxs[:6] if i in mp), None)
    if hit is None: print(f"adegan {si + 1}: tidak ketemu, pakai perkiraan"); at.append(None); continue
    k = owner[hit]; at.append(segs[k][0] / sr + .12)
    if '-v' in sys.argv: print(si + 1, 'kata', want[idxs[0]], '-> p%d' % k, got.get(f'p{k}', '')[:40], round(segs[k][0] / sr, 2))   # awal potongan tempat kata pertama adegan
print(f"durasi audio {len(pcm) / sr:.1f} dtk, {len(segs)} potongan, cocok {sm.ratio():.2f}")
print("SPLIT_AT = [" + ", ".join("None" if t is None else f"{t:.2f}" for t in at) + "]")
