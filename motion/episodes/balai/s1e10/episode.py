"""Desa Terakhir (akun Balai Desa Bocor) · Season 1 · Episode 10 FINAL "Perang Terakhir" (tayang 4 Des 2026 siang-sore).
Pemilik 4 Des: Season 1 tamat di Ep 10, zombie ditarik mundur lewat PERANG BESAR dan zombie kalah; epic, agak panjang; rekap ep sebelumnya +
penyintas baru cukup ±5 detik, jangan kebanyakan kesimpulan. Struktur tetap ATM Ep 0 (premis zombie 1 kalimat di detik 0, sindiran kades, tokoh,
perang, ajakan follow/komen + A/B) dan nomor episode lanjut.
Voting Ep 9 (komentar IG dibaca langsung 4 Des ±10:20 WIB, satu akun satu suara): A. ke gudang kota 19, B. cari Pak Kades 2 (termasuk
"cari kades sekalian bawa ke gudang"). TikTok + YouTube tidak dihitung (episode final, kemenangan A sudah jelas).
Follow sejak Ep 9: IG 4.286 -> 4.317 (+31). YouTube/TikTok tidak dihitung. Semua tokoh, tempat, angka = fiksi. Tanpa komentar pertama otomatis."""

META = dict(format="final season (perang besar)", pilar="bertahan hidup", tokoh="Gilang (narator), Pak Kades (jadi zombie), Bu Yati, Pak Kardi, Sinta, warga",
            lokasi="udara desa (gerombolan segala arah), jalan pulang dari gudang kota (senja), jalan bukit (kades zombie memimpin), dalam desa (persiapan), gerbang selatan (gelombang 1), pagar roboh + balai (gelombang 2), lingkaran api di parit, subuh (menang), balai siang (tamat + radio)",
            hook="Wabah zombie di mana-mana. Desa gue tempat bertahan terakhir. Dan malam ini... perang terakhir.", variasi="final + plot twist (kades jadi zombie)",
            interaksi="Season 2: A berangkat ke kota / B bangun desa dulu + follow", sindiran="Pak Kades jadi zombie masih pakai peci, masih minta dibukain, dan begitu masuk langsung ke balai desa (kebiasaan)",
            suara="Charon", season=1, episode=10, final=True)
DATA = dict(vote=dict(A=19, B=2), follow=dict(ig=(4286, 4317)))
STATE0 = dict(penyintas=1296)
MUSIC = "tegang"


def compute():
    d, s = DATA, STATE0
    f = sum(b - a for a, b in d["follow"].values()); pen = s["penyintas"] + f
    assert f == 31 and pen == 1327 and d["vote"]["A"] > d["vote"]["B"]
    return dict(hud=dict(judul="DESA TERAKHIR", hari="EPISODE 10 · FINAL", items=[f"🧍 {pen} PENYINTAS"]), pen=pen, baru=f)


SCENES = [
    dict(id="c1", type="E10_HOOK", kicker="", sub="", data=["hud"], sfx=[(0.0, "kentongan", .9)],
         say="Wabah zombie di mana-mana. Desa gue tempat bertahan terakhir. Dan malam ini... *perang terakhir*."),
    dict(id="c2", type="E10_REKAP", kicker="", sub="", data=["hud"],
         say="Kalian milih gudang kota. Berasnya dapet, plus *{baru|w} penyintas baru*."),
    dict(id="c3", type="E10_KADESZ", kicker="", sub="", data=["hud"],
         say="Tapi di jalan pulang, *ribuan zombie* jalan ke arah desa. Yang paling depan... *Pak Kades*. Udah jadi zombie, masih pakai peci, masih *minta dibukain*."),
    dict(id="c4", type="E10_SIAP", kicker="", sub="", data=["hud"],
         say="Semua warga turun. Bu Yati siapin perban. Sinta bikin rencana: *parit api* keliling desa. Pak Kardi... *jaga gudang beras*."),
    dict(id="c5", type="E10_GEL1", kicker="", sub="", data=["hud"], sfx=[("nabrak", "tancap", 1), ("api", "wus", .8)],
         say="Tengah malam, gelombang pertama *nabrak pagar*. Pemanah di semua menara nembak *panah api*. Bambu runcing dari celah pagar. Gelombang pertama... *tumbang*."),
    dict(id="c6", type="E10_GEL2", kicker="", sub="", data=["hud"], sfx=[("roboh", "tancap", 1)],
         say="Tapi gelombang kedua lebih banyak. Pagar selatan *roboh*. Zombie Pak Kades masuk duluan... dan langsung jalan *ke balai desa*. Kebiasaan."),
    dict(id="c7", type="E10_API", kicker="", sub="", data=["hud"], sfx=[("Sekarang", "kentongan", 1), ("lingkaran", "wus", 1)],
         say="Sinta teriak: *Sekarang!* Jerami di parit dinyalain. *Lingkaran api* ngurung ribuan zombie di luar pagar. Satu per satu... *tumbang*."),
    dict(id="c8", type="E10_MENANG", kicker="", sub="", data=["hud"],
         say="Pas matahari terbit, nggak ada lagi zombie yang berdiri. *{pen|w} penyintas*... *selamat*. Desa Terakhir *menang*."),
    dict(id="c9", type="E10_TAMAT", kicker="", sub="", data=["hud"], sfx=[("radio", "tik", .7)],
         say="Season satu, *tamat*. Tapi pagi itu radio bunyi lagi: *masih ada yang hidup di kota*. Komen: A, *berangkat ke kota*. B, *bangun desa dulu*. Follow, biar kalian ikut di *Season dua*."),
]
END_PAD = 0.8
SPLIT_SHIFT = {5: -1}
TEMPO = 1.04   # 92,5 -> ~89 dtk
CONFIG_OVERRIDE = {"style": "zombie", "theme": {"look": "premium", "figure": "stick", "exposure": 1.18}}
