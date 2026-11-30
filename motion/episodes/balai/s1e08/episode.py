"""Desa Terakhir (akun Balai Desa Bocor) · Season 1 · Episode 8 "Perang di Pagar Timur" (tayang 1 Des 2026 siang-sore).
FORMAT "PINTU MASUK" (pemilik 30 Nov, docs/evaluasi/2026-11-30-balai-ig-rencana.md): tiru struktur Ep 0 (satu-satunya yang viral):
premis zombie 1 kalimat + sindiran kades lucu + masalah konkret + ajakan main (follow = penyintas) + pilihan A/B. Nomor episode lanjut (pemilik:
"jangan putus ep-nya"), wajib ada adegan PERANG (pemilik: "harus ada kisah war-nya, jangan membosankan"). Tanpa label PART.
Voting Ep 7 (komentar dibaca langsung 30 Nov ±21:45 WIB, satu akun satu suara): A. jawab radio 12 (IG 9, YouTube 3 termasuk "jawab bang"),
B. matiin 5 (IG 4, TikTok 1). Usul: "tawarin pinjol / pura-pura siskamling", "siapa pun yang bahayain kampung habisin".
Follow sejak patokan Ep 5 (docs/evaluasi/2026-11-28-balai-ig.md): IG 4.189 -> 4.266 (+77), YouTube 100 -> 110 (+10). TikTok per video belum dihitung.
Like Ep 6-7 belum dihitung (tidak ditampilkan; format tanpa kartu angka). Semua tokoh, tempat, angka = fiksi. Tanpa komentar pertama otomatis."""

META = dict(format="pintu masuk + perang", pilar="bertahan hidup", tokoh="Gilang (narator), Pak Kades yang kabur, Bu Yati, Pak Kardi, pemanah",
            lokasi="langit desa malam (gerombolan dari segala arah), bukit + motor dinas + radio, depan gerbang + spanduk, gerombolan menoleh, pagar timur jebol (perang), dinding api, gerbang + kades di luar",
            hook="Wabah zombie di mana-mana. Desa gue tempat bertahan terakhir. Dan malam ini... perang.", variasi="plot twist (suara radio = kades kabur) + perang",
            interaksi="A bukain gerbang buat Pak Kades / B biarin di luar sampai pagi + follow = penyintas",
            sindiran="kades kabur balik bawa 'bantuan kota' = spanduk 'Tetap Semangat, Warga!', klakson minta dibukain -> mancing zombie", suara="Charon", season=1, episode=8)
DATA = dict(vote=dict(A=9 + 3, B=4 + 1), follow=dict(ig=(4189, 4266), yt=(100, 110)))
STATE0 = dict(penyintas=1187)
MUSIC = "tegang"


def compute():
    d, s = DATA, STATE0
    f = sum(b - a for a, b in d["follow"].values()); pen = s["penyintas"] + f
    assert f == 87 and pen == 1274 and d["vote"]["A"] == 12 and d["vote"]["B"] == 5
    return dict(hud=dict(judul="DESA TERAKHIR", hari="EPISODE 8", items=[f"🧍 {pen} PENYINTAS"]), pen=pen, vA=d["vote"]["A"], vB=d["vote"]["B"])


SCENES = [
    dict(id="c1", type="E8_HOOK", kicker="", sub="", data=["hud"], sfx=[(0.0, "kentongan", .9)],
         say="Wabah zombie di mana-mana. Desa gue tempat bertahan terakhir. Dan malam ini... *perang*."),
    dict(id="c2", type="E8_RADIO", kicker="", sub="", data=["hud"],
         say="Kalian milih jawab radionya, *{vA|w} lawan {vB|w}*. Dan suara di radio itu ternyata... *Pak Kades*. Yang dulu *kabur pakai motor dinas*."),
    dict(id="c3", type="E8_SPANDUK", kicker="", sub="", data=["hud"],
         say="Katanya dia balik bawa *bantuan dari kota*. Pas sampai gerbang, bantuannya cuma *spanduk*: *Tetap Semangat, Warga!*"),
    dict(id="c4", type="E8_KLAKSON", kicker="", sub="", data=["hud"], sfx=[("Tiga", "ketuk", .8)],
         say="Terus dia *klakson* minta dibukain. Tiga kali. Dan ratusan zombie di sawah... *nengok*."),
    dict(id="c5", type="E8_PERANG", kicker="", sub="", data=["hud"], sfx=[("jebol", "tancap", 1), ("api", "wus", .8)],
         say="Pagar timur *jebol*. Bu Yati maju pakai *bambu runcing*. Pemanah di menara *nembak api*. Pak Kardi lempar obor... ke *jerami sendiri*."),
    dict(id="c6", type="E8_API", kicker="", sub="", data=["hud"], sfx=[("mundur", "wus", .7)],
         say="Tapi jeraminya kebakar *pas di lubang pagar*. Zombienya *mundur semua*. Pak Kardi langsung bilang: *itu strategi*."),
    dict(id="c7", type="E8_AJAK", kicker="", sub="", data=["hud"], sfx=[("bukain", "tik", .6)],
         say="Sekarang Pak Kades masih di luar, *minta masuk*. A, *bukain gerbangnya*. B, *biarin di luar* sampai pagi. Follow biar penyintasnya nambah... sebelum perang berikutnya."),
]
END_PAD = 0.3
SPLIT_SHIFT = {}
CONFIG_OVERRIDE = {"style": "zombie", "theme": {"look": "premium", "figure": "stick", "exposure": 1.18}}
