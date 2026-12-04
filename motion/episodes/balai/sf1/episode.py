"""FILM Season 1 bagian 1/7 (16:9): cold open + hook Ep 0 + judul + Agenda 1 Gerbang Macet. Narasi baru (pemilik 4 Des). Konsep: docs/konsep/S1-FILM-BALAI.md. Fiksi."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "_s1"))
from filmlib import sc, bab, putusan, film, ids, hud, COMMON
globals().update(COMMON)
META = dict(format="film S1", suara="Charon", bagian=1)
compute = hud("HARI KE-0", "s1e00", "s1e10")
SCENES = ids([
    sc("s1e10", "E10_API", "Wabah zombie ada di mana-mana. Desa gue jadi *tempat bertahan terakhir*. Dan malam ini... mereka datang. *Ribuan*.", sfx=[(0.0, "kentongan", .9)]),
    sc("s1e10", "E10_KADESZ", "Yang jalan paling depan? *Kepala desa kami sendiri*. Masih pakai peci."),
    film("F_JUDUL", "Gimana bisa sampai begini? Kita mundur *dua belas hari*."),
    bab(1, "GERBANG MACET", "Hari ke-0", "senja", "Agenda rapat darurat nomor satu. *Gerbang macet*."),
    sc("s1e00", "B0_KENTONGAN", "Semua dimulai dari bunyi *kentongan*. Tiga kali, cepat. Di desa kami, itu artinya *bahaya*. Tapi hari itu, nggak ada yang tahu bahayanya *sebesar apa*.", sfx=[(0.0, "kentongan", .9)]),
    sc("s1e00", "B0_UDARA", "Gue Gilang, ketua karang taruna. Desa ini punya ratusan rumah, satu pagar bambu, dan satu balai desa yang atapnya *bocor* sejak gue SD. Sinyal HP cuma satu bar, dan pesan terakhir di grup warga cuma satu kalimat: *jangan keluar rumah*."),
    sc("s1e00", "B0_KABUR", "Harusnya yang mimpin kami Pak Kades. Tapi pas kabar wabah sampai, beliau yang *pertama kabur*. Pakai *motor dinas*. Yang ditinggal cuma spanduk: *bantuan kota segera datang*. Spanduknya masih ada. Bantuannya... belum."),
    sc("s1e00", "B0_TIM", "Jadi tinggal kami. *Bu Yati*, bidan desa, satu-satunya orang yang nggak pernah panik. *Pak Kardi*, mantan hansip, yang ngakunya pernah ngusir maling sendirian. Dan *Sinta*, adik gue. Dua belas tahun. Otaknya paling encer di desa ini."),
    sc("s1e00", "B0_SAWAH", "Sore itu, Sinta nunjuk ke ujung sawah. Ada orang jalan pelan, *miring-miring*. Satu. Lalu lima. Lalu gue *berhenti ngitung*."),
    sc("s1e00", "B0_GERBANG", "Gue lari ke gerbang, gue dorong sekuat tenaga. Engselnya *karatan*. Gerbang terakhir yang ngelindungin desa kami... *nggak bisa ditutup*. Dan dari balik sawah, langkah mereka *makin dekat*."),
    putusan("Ganjal pakai gerobak + naik ke balai", "pilihan penonton · seri, dipakai dua-duanya", "senja", "Malam itu kami tanya kalian harus ngapain. Suaranya *seri*. Jadi kami pakai *dua-duanya*. Itu pertama kalinya kalian ikut nentuin nasib desa kami. Dan *bukan yang terakhir*."),
])
SPLIT_AT = [9.03, 15.31, 20.32, 24.86, 37.32, 55.35, 73.89, 92.82, 103.80, 117.96]   # selaraskan.py + koreksi cek_satu.py
TEMPO = 0.94   # film: narasi sedikit lebih pelan (dramatis) + durasi >= 15 mnt
END_PAD = 0.3
