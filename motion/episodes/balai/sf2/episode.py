"""FILM Season 1 bagian 2/7 (16:9): Agenda 2 Malam Pertama + Agenda 3 Karantina. Narasi baru. Fiksi."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "_s1"))
from filmlib import sc, bab, putusan, film, ids, hud, COMMON
globals().update(COMMON)
META = dict(format="film S1", suara="Charon", bagian=2)
compute = hud("HARI KE-1", "s1e01", "s1e02")
SCENES = ids([
    bab(2, "MALAM PERTAMA", "Hari ke-1", "malam", "Agenda nomor dua. *Malam pertama*."),
    sc("s1e01", "B1_RENCANA", "Gerbang kami ganjal pakai *gerobak*. Semua warga yang tersisa naik ke *balai desa*. Atapnya bocor, tapi setidaknya tinggi. Pak Kardi bawa pentungan hansipnya. Bu Yati bawa kotak P3K. Sinta bawa buku tulis, buat nyatet semuanya."),
    sc("s1e01", "B1_SERANG", "Tengah malam, mereka datang. Pagar dihantam berkali-kali. Gerobaknya geser *sejengkal*... lalu *nahan*. Malam pertama, kami *selamat*. Gue nggak tidur sama sekali. Tiap bunyi kecil bikin jantung gue *lompat*.", sfx=[("dihantam", "ketuk", .9)]),
    sc("s1e01", "B1_DATANG", "Paginya, orang mulai berdatangan. Ternyata kabar soal desa yang *masih berpagar* udah nyebar ke mana-mana."),
    sc("s1e01", "B1_BARANG", "Ada yang bawa *engsel baru*. Ada tukang dari kota sebelah. Ada yang bawa paku dan *besi duri*. Bahkan *satu truk bantuan*. Bantuan beneran, bukan spanduk."),
    sc("s1e01", "B1_PRAMUKA", "Ada juga yang janji bawa *dua puluh pasukan militer*. Datangnya... dua puluh anak *pramuka*. Pak Kardi langsung minta *tembok baja*. Dikasih bambu."),
    sc("s1e01", "B1_GUDANG", "Beras dan bambu sumbangan warga numpuk di gudang. Buat pertama kalinya sejak wabah, gudang kami *nggak kosong*."),
    putusan("Periksa semua penyintas baru", "pilihan penonton", "siang", "Tapi gue lihat satu orang baru *garuk-garuk lengannya*. Kalian langsung minta: *periksa semua*."),
    bab(3, "KARANTINA", "Hari ke-2", "siang", "Agenda nomor tiga. *Karantina*."),
    sc("s1e02", "B2_ANTRE", "Hari kedua, *ratusan orang* antre di gerbang. Dan satu di antara mereka... mungkin *udah tergigit*."),
    sc("s1e02", "B2_PERIKSA", "Bu Yati sama Sinta bikin *pos periksa*. Cek lengan, cek leher, pakai senter. Yang ragu masuk *karantina*: satu kamar, satu orang, dijaga. Ada nenek yang nangis karena takut dipisah dari cucunya. Bu Yati nemenin mereka berdua di kamar yang sama."),
    sc("s1e02", "B2_GUDANG", "Usulan warga kami tempel semua di papan: parit, lonceng, jaga bergilir, sampai panah. Desa ini mulai punya *rencana*."),
    sc("s1e02", "B2_LUCU", "Ada warga usul: *gigit balik zombienya*. Ditolak Bu Yati. Pak Kardi ngaku pernah jadi *kapten pedang*. Disuruh motong ayam... *pingsan*."),
    sc("s1e02", "B2_KABUR", "Yang garuk lengan kemarin ternyata cuma *dicakar kucing*. Tapi pas antrean dicek ulang, satu orang *nolak diperiksa*. Dia lari ke *hutan bambu*. Dan kami nggak tahu... dia sakit, atau cuma takut. Malam itu, semua mata *ngeliatin hutan bambu*."),
])
TEMPO = 0.94   # film: narasi sedikit lebih pelan (dramatis) + durasi >= 15 mnt
END_PAD = 0.3
