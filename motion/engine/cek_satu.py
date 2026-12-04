"""Cek potongan suara per adegan, SATU PERMINTAAN PER ADEGAN (lebih akurat dari cek_potongan.py untuk video panjang/banyak adegan:
kalau semua potongan dikirim sekaligus, Gemini kadang menggeser label). Pakai: GOOGLE_API_KEY=dummy python3 motion/engine/cek_satu.py <akun> <ep>"""
import base64, io, json, os, re, sys, time, urllib.request, wave, difflib
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
acc, ep = sys.argv[1], sys.argv[2]
d = f"{ROOT}/out/{acc}-{ep}"; tl = json.load(open(f"{d}/timeline.json")); w = wave.open(f"{d}/narration.wav"); sr = w.getframerate(); pcm = w.readframes(w.getnframes())
SAMA = {"gua": "gue", "lu": "lo", "enggak": "nggak", "gak": "nggak"}
NUM = {"1": "satu", "2": "dua", "3": "tiga", "12": "dua belas"}
norm = lambda x: [SAMA.get(t, t) for t in re.sub(r"[^a-z0-9 ]", " ", " ".join(NUM.get(t, t) for t in x.lower().split())).split()]
bad = 0
ONLY = sys.argv[3].split(",") if len(sys.argv) > 3 else None
for s in tl["scenes"]:
    if ONLY and s["id"] not in ONLY: continue
    a, b = int(s["start"] * sr) * 2, int((s["start"] + s["dur"]) * sr) * 2
    buf = io.BytesIO(); o = wave.open(buf, "wb"); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(pcm[a:b]); o.close()
    body = {"contents": [{"parts": [{"inlineData": {"mimeType": "audio/wav", "data": base64.b64encode(buf.getvalue()).decode()}}, {"text": "Transkrip kata demi kata (bahasa Indonesia), angka ditulis sebagai kata. Jawab teksnya saja."}]}]}
    req = urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/" + os.environ.get("CEK_MODEL", "gemini-3.5-flash") + ":generateContent", json.dumps(body).encode(), {"Content-Type": "application/json", "x-goog-api-key": os.environ.get("GOOGLE_API_KEY", "dummy")})
    r = None; time.sleep(4)   # batas permintaan per menit model pemeriksa
    for k in range(6):
        try: r = json.load(urllib.request.urlopen(req, timeout=120)); break
        except Exception as e: time.sleep(15 * (k + 1))
    if r is None: print(f"{s['id']}: GAGAL (kuota/server)"); bad += 1; continue
    heard = norm(r["candidates"][0]["content"]["parts"][0].get("text", "")); want = norm(re.sub(r"\{[^}]*\}", "", s["say"]))
    ratio = difflib.SequenceMatcher(None, want, heard).ratio(); ok = ratio > .75 and heard[:1] == want[:1] and heard[-1:] == want[-1:]
    bad += not ok; print(f"{s['id']}: {'OK ' if ok else 'CEK'} {ratio:.2f} | '{' '.join(heard[:3])}' .. '{' '.join(heard[-3:])}'" + ("" if ok else f"  (naskah: '{' '.join(want[:3])}' .. '{' '.join(want[-3:])}')"))
print("SEMUA OK" if not bad else f"{bad} adegan perlu dicek")
