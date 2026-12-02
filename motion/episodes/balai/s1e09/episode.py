"""Desa Terakhir (akun Balai Desa Bocor) · Season 1 · Episode 9 "Baliho untuk Zombie" (tayang 2 Des 2026 siang-sore).
ATM Ep 0 (satu-satunya yang viral, 105 rb IG) TAPI nomor episode lanjut (pemilik 2 Des: "jangan bingung penonton jadi 0 lagi, ATM tapi lanjut ep";
tayang ulang Ep 0 dibatalkan). Urutan adegan meniru Ep 0: premis zombie 1 kalimat -> narator + keadaan -> sindiran kades -> kenalan tokoh
(Bu Yati, Pak Kardi, Sinta) -> ancaman -> masalah konkret -> "Kalian bisa bantu: follow / like / komen" + pilihan. Ditambah perang (pemilik 30 Nov).
Voting Ep 8 (komentar dibaca langsung 2 Des ±10:00 WIB, satu akun satu suara): B. biarin di luar 22 (IG 19, YouTube 3), A. bukain 3 (IG 2 termasuk
"buka, ikat, buang keluar", YouTube 1). TikTok tidak dihitung. Kutipan: "ngeselin jg tuh kades", "masih berguna Pak Kardi dibanding Pak Kades".
Follow sejak Ep 8: IG 4.266 -> 4.286 (+20), YouTube 110 -> 112 (+2). Semua tokoh, tempat, angka = fiksi. Tanpa komentar pertama otomatis."""

META = dict(format="ATM Ep 0 + perang", pilar="bertahan hidup", tokoh="Gilang (narator), Pak Kades, Bu Yati, Pak Kardi, Sinta",
            lokasi="depan gerbang malam (kades menggedor), kades tidur di motor dinas, baliho di sawah dikerubungi zombie, posko (kenalan tokoh), pagar timur (perang), depan gerbang subuh (motor + peta), atas gerbang (ajakan)",
            hook="Wabah zombie ada di mana-mana. Desa gue tempat bertahan terakhir. Dan malam ini... Pak Kades dikunci di luar.", variasi="ATM Ep 0 + perang + misteri",
            interaksi="A ke gudang kota ambil beras / B cari Pak Kades dulu + follow/like", sindiran="kades dikunci di luar malah pasang baliho 'Pilih Lagi Pak Kades', yang baca cuma zombie",
            suara="Charon", season=1, episode=9)
DATA = dict(vote=dict(B=19 + 3, A=2 + 1), follow=dict(ig=(4266, 4286), yt=(110, 112)))
STATE0 = dict(penyintas=1274)
MUSIC = "tegang"


def compute():
    d, s = DATA, STATE0
    f = sum(b - a for a, b in d["follow"].values()); pen = s["penyintas"] + f
    assert f == 22 and pen == 1296 and d["vote"]["B"] == 22 and d["vote"]["A"] == 3
    return dict(hud=dict(judul="DESA TERAKHIR", hari="EPISODE 9", items=[f"🧍 {pen} PENYINTAS"]), pen=pen, vA=d["vote"]["A"], vB=d["vote"]["B"])


SCENES = [
    dict(id="c1", type="E9_HOOK", kicker="", sub="", data=["hud"], sfx=[("dikunci", "ketuk", .9)],
         say="Wabah zombie ada di mana-mana. Desa gue tempat bertahan terakhir. Dan malam ini... Pak Kades *dikunci di luar*."),
    dict(id="c2", type="E9_TIDUR", kicker="", sub="", data=["hud"],
         say="Kalian yang milih, *{vB|w} lawan {vA|w}*: gerbangnya *nggak dibukain*. Jadi Pak Kades tidur di luar pagar... di atas *motor dinas*."),
    dict(id="c3", type="E9_BALIHO", kicker="", sub="", data=["hud"],
         say="Tapi bukannya sembunyi, dia malah pasang *baliho*: *Pilih Lagi Pak Kades*. Yang baca... cuma *zombie*."),
    dict(id="c4", type="E9_TOKOH", kicker="", sub="", data=["hud"],
         say="Di dalam pagar tinggal kami. *Bu Yati*, bidan, paling tenang. *Pak Kardi*, mantan hansip, ngakunya ahli strategi. Dan *Sinta*, adik gue, paling pinter."),
    dict(id="c5", type="E9_SERBU", kicker="", sub="", data=["hud"], sfx=[("nyerbu", "tancap", 1), ("subuh", "wus", .7)],
         say="Lampu balihonya bikin ratusan zombie *ngumpul*. Terus mereka *nyerbu* lubang pagar timur yang belum ditambal. Warga nahan pakai *bambu runcing* sampai subuh."),
    dict(id="c6", type="E9_HILANG", kicker="", sub="", data=["hud"],
         say="Pas matahari naik, zombienya mundur. Tapi Pak Kades *udah nggak ada*. Yang ketinggalan cuma motor dinas... sama *peta gudang beras kota*."),
    dict(id="c7", type="E9_AJAK", kicker="", sub="", data=["hud"], sfx=[("Komen", "tik", .6)],
         say="Kalian bisa bantu. *Follow*, satu penyintas datang. *Like*, gudang keisi. Komen: A, *ke gudang kota* ambil beras. Atau B, *cari Pak Kades* dulu?"),
]
END_PAD = 0.3
SPLIT_SHIFT = {4: -2, 5: -2}
CONFIG_OVERRIDE = {"style": "zombie", "theme": {"look": "premium", "figure": "stick", "exposure": 1.18}}
