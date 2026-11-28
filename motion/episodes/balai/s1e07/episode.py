"""Desa Terakhir (akun Balai Desa Bocor) · Season 1 · Arc 2 "Malam Penyerbuan" PART 1/5 "Radio" (tayang 29 Nov 2026 siang-sore).
FORMAT BARU (pemilik 28 Nov, dari evaluasi docs/evaluasi/2026-11-28-balai-ig.md + riset vidIQ outlier IG Indonesia):
- Penonton = tokoh ("kamu"), tiap part bisa dipahami tanpa nonton sebelumnya; arc pendek berlabel PART 1/5.
- Hook = jam + tempat + bahaya ("Jam dua pagi. Di luar pagar ada ratusan zombie..."); tanpa kartu angka di video (angka di caption).
- Ajakan share/tag teman; kalimat akhir "...sebelum jam dua pagi" nyambung ke detik 0 (loop).
- MUSIK latar prosedural (pemilik: "coba aja pakai musik"): uji A/B, versi IG pakai musik (narration_musik.wav), TikTok + YouTube tanpa musik.
Voting Ep 6 (komentar dibaca langsung 28 Nov ±23:30 WIB, satu akun satu suara):
- Gabungan "panah (api) buat perlindungan + satu orang tercepat ambil ransel" = 4 (IG 3, YouTube 1); B. panah api bakar = 3 (IG 2, TikTok 1); A. buka gerbang ambil ransel = 2 (IG 1, YouTube 1).
- Usul lain: tetap diam tunggu pagi, kurung Pak Kardi, tim pembantai zombie, tinggiin pagar.
Bantuan susulan (audit 28 Nov, docs/evaluasi/2026-11-28-balai-ig.md bagian 5): like yang belum terhitung 6.209 -> 620 (310 karung + 310 ikat); follow TikTok kelewat 53 -> +53 penyintas.
Ep 6 (tayang 28 Nov) like/follow dihitung di part berikutnya. Semua tokoh, tempat, angka = fiksi. Tanpa komentar pertama otomatis."""

META = dict(format="arc pendek POV kamu", pilar="bertahan hidup", tokoh="kamu (warga tercepat), Gilang, Bu Yati, Pak Kardi, suara radio misterius",
            lokasi="balik gerbang gelap (POV), menara panah api, lari keluar gerbang (POV), meja posko, radio, POV pegang radio",
            hook="Jam dua pagi. Di luar pagar ada ratusan zombie. Kamu disuruh keluar gerbang.", variasi="POV orang pertama + loop",
            interaksi="A jawab radio / B matiin radio + tag teman", sindiran="Pak Kardi jawab radio musuh: ini siapa ya?", suara="Charon", season=1, episode=7, arc=2, part=1)
DATA = dict(vote=dict(gabung=3 + 1, B=2 + 1, A=1 + 1), susulan=dict(like=6209, follow_tt=53))
STATE0 = dict(penyintas=1134, beras=204, bambu=199)
MUSIC = "tegang"


def compute():
    d, s = DATA, STATE0
    unit = d["susulan"]["like"] // 10; karung, ikat = unit - unit // 2, unit // 2
    assert unit == 620 and (karung, ikat) == (310, 310) and d["vote"]["gabung"] > d["vote"]["B"] > d["vote"]["A"]
    pen = s["penyintas"] + d["susulan"]["follow_tt"]
    return dict(hud=dict(judul="DESA TERAKHIR", hari="EPS 7 · PART 1/5", items=[f"🧍 {pen} PENYINTAS", f"🌾 {s['beras'] + karung} KARUNG", f"🎋 {s['bambu'] + ikat} BAMBU"]), pen=pen)


SCENES = [
    dict(id="c1", type="P1_HOOK", kicker="", sub="", data=["hud"], sfx=[(0.0, "detak", .8)],
         say="Jam dua pagi. Di luar pagar ada *ratusan zombie*. Dan kamu, warga yang larinya paling cepat... disuruh *keluar gerbang*."),
    dict(id="c2", type="P1_PANAH", kicker="", sub="", data=["hud"], sfx=[("hujan", "wus", .8)],
         say="Warga udah milih: *hujan panah api* buat nutupin kamu. Kamu lari, ambil ranselnya, terus balik."),
    dict(id="c3", type="P1_LARI", kicker="", sub="", data=["hud"], sfx=[("dibanting", "tancap", 1)],
         say="Lima langkah. Panah api lewat di atas kepala. Zombie paling depan tinggal *tiga meter*... gerbang *dibanting*."),
    dict(id="c4", type="P1_RANSEL", kicker="", sub="", data=["hud"],
         say="Isi ranselnya: peta desa kita, *dicoret merah*. Sama satu *radio*."),
    dict(id="c5", type="P1_RADIO", kicker="", sub="", data=["hud"],
         say="Radionya bunyi. *Desa Terakhir... kami tahu kalian di situ.* Pak Kardi langsung jawab: *ini siapa ya?*"),
    dict(id="c6", type="P1_AJAK", kicker="", sub="", data=["hud"], sfx=[("radionya", "tik", .6)],
         say="Kalau kamu yang pegang radionya: A, *jawab*, tanya mereka mau apa. B, *matiin*, jangan kasih tahu kita di sini. Tag temen lo yang pasti langsung jawab... sebelum jam dua pagi."),
]
END_PAD = 0.2
TEMPO = 1.05   # 53 -> ~51 dtk
SPLIT_SHIFT = {3: 1, 4: 1}
CONFIG_OVERRIDE = {"style": "zombie", "theme": {"look": "premium", "figure": "stick", "exposure": 1.18}}
