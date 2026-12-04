"""FILM Season 1 bagian 6/7 (16:9): Agenda 9 Gudang Kota (CERITA BARU, pemilik 4 Des: gabungan misi gudang senyap + semalam di minimarket). Fiksi."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "_s1"))
from filmlib import sc, bab, putusan, film, ids, hud, COMMON
globals().update(COMMON)
META = dict(format="film S1", suara="Charon", bagian=6)
compute = hud("HARI KE-9", "s1e10")
SCENES = ids([
    bab(9, "GUDANG KOTA", "Hari ke-9 dan ke-10", "senja", "Agenda nomor sembilan. *Gudang kota*."),
    film("F9_JALAN", "Kami berangkat bertiga: gue, Sinta, dan Pak Kardi, yang ngotot ikut karena katanya *hafal jalan*. Kota sebelah udah mati sejak hari pertama. Mobil ditinggal di tengah jalan, pintu toko kebuka, dan sepinya... bikin kuping *berdenging*. Sinta duduk di belakang megangin peta. Tiap belokan dia bisik: kiri. Kanan. Lurus."),
    film("F9_GUDANG", "Gudang berasnya di ujung jalan. Di parkirannya, zombie berdiri diam, kayak lagi *nunggu antrean*. Kami jalan jongkok. Pelan. Nggak boleh ada *suara sedikit pun*. Gue bisa denger napas gue sendiri. Dan napas Pak Kardi, yang *kenceng banget*."),
    film("F9_KALENG", "Lalu Pak Kardi nyenggol tumpukan *kaleng*. Klontang. Semua kepala noleh ke arah kami. Gue cuma bisa teriak satu kata: *lari*! Kami lari nembus gang sempit, ngelewatin mobil-mobil yang ditinggal, sampai kaki gue *nggak kerasa*.", sfx=[("kaleng", "ketuk", 1)]),
    film("F9_MINI", "Kami masuk ke minimarket terdekat. Dan di dalamnya... ada *tiga puluh satu orang*, udah sembunyi di situ dua minggu. Malam itu kami berbagi satu lilin. Pak Kardi bilang dia yang *jaga pintu*. Lima menit kemudian, dia yang *pertama tidur*. Salah satu dari mereka, anak kecil, nanya ke gue: di desa kalian masih ada *nasi anget*? Gue jawab ada. Dan gue janji bawa mereka *pulang*."),
    film("F9_ATAP", "Subuh, gue naik ke atap. Dari situ gue lihat *ribuan zombie* bergerak barengan. Yang paling depan pakai peci. *Pak Kades*. Dan arahnya... *ke desa kami*. Kami harus pulang *sebelum mereka*. Sekarang juga."),
    sc("s1e10", "E10_REKAP", "Kami pulang bawa beras, *tiga puluh satu penyintas baru*, dan kabar paling buruk yang pernah gue bawa. Di gerbang, Bu Yati udah nunggu. Gue nggak perlu ngomong apa-apa. Dia udah lihat muka gue."),
])
TEMPO = 0.94   # film: narasi sedikit lebih pelan (dramatis) + durasi >= 15 mnt
END_PAD = 0.3
