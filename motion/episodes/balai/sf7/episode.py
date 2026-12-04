"""FILM Season 1 bagian 7/7 (16:9): Agenda 10 Perang Terakhir (Ep 10) + notulen + kredit + 2 pasca-kredit (Season 2 "Jalan ke Pelabuhan", pemilik 4 Des). Fiksi."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "_s1"))
from filmlib import sc, bab, putusan, film, ids, hud, COMMON
globals().update(COMMON)
META = dict(format="film S1", suara="Charon", bagian=7)
compute = hud("MALAM KE-12", "s1e10")
SCENES = ids([
    bab(10, "PERANG TERAKHIR", "Malam ke-12", "malam", "Agenda nomor sepuluh. Agenda terakhir. *Perang*."),
    sc("s1e10", "E10_SIAP", "Semua warga turun. Bu Yati siapin *perban*. Sinta gambar rencana di meja posko: parit di luar pagar, diisi jerami, keliling satu desa. *Parit api*. Pak Kardi... *jaga gudang beras*. Malam itu nggak ada yang tidur. Anak-anak dikumpulin di balai, para orang tua pegang bambu runcing."),
    sc("s1e10", "E10_KADESZ", "Mereka datang pas matahari tenggelam. *Ribuan*. Paling depan, *Pak Kades*. Udah jadi zombie, masih pakai peci, dan masih... *minta dibukain*."),
    sc("s1e10", "E10_GEL1", "Tengah malam, gelombang pertama *nabrak pagar*. Pemanah di semua menara nembak *panah api*. Bambu runcing keluar dari celah pagar. Gelombang pertama... *tumbang*. Panah api jatuh kayak *hujan bintang*.", sfx=[("nabrak", "tancap", 1), ("api", "wus", .8)]),
    sc("s1e10", "E10_GEL2", "Tapi gelombang kedua lebih banyak. Pagar selatan *roboh*. Zombie Pak Kades masuk duluan... dan langsung jalan *ke balai desa*. Kebiasaan. Lubangnya makin lebar. Kalau ini gagal, desa terakhir... *tamat*.", sfx=[("roboh", "tancap", 1)]),
    sc("s1e10", "E10_API", "Sinta naik ke menara dan teriak: *Sekarang!* Jerami di parit dinyalain. *Lingkaran api* ngurung ribuan zombie di luar pagar. Satu per satu... *tumbang*. Panasnya sampai kerasa di menara. Dan buat pertama kalinya sejak wabah, zombie-zombie itu *mundur*.", sfx=[("Sekarang", "kentongan", 1), ("Lingkaran", "wus", 1)]),
    sc("s1e10", "E10_MENANG", "Pas matahari terbit, nggak ada lagi zombie yang berdiri. Seribu tiga ratus dua puluh tujuh *penyintas*... *selamat*. Desa Terakhir *menang*. Gue lihat Sinta, Bu Yati, Pak Kardi, ribuan warga. Kami masih hidup. Kami *beneran masih hidup*."),
    film("F_NOTULEN", "Notulen rapat terakhir. Seribu tiga ratus dua puluh tujuh orang selamat. Sepuluh keputusan, semuanya diambil *kalian*. Terima kasih, warga. Kalau mau ikut perjalanan berikutnya, *subscribe* dan *follow*. Rapat... *ditutup*.",
         baris=["1.327 penyintas selamat", "10 agenda rapat, semua diputuskan penonton", "Pagar: 2 kali jebol, 2 kali ditambal", "Strategi Pak Kardi: 4 kali, berhasil 0 kali", "Bantuan dari kota: 1 spanduk"]),
    film("F_KREDIT", "Terima kasih sudah *bertahan* sampai akhir.",
         baris=["#DESA TERAKHIR · SEASON 1", "Gilang", "Sinta", "Bu Yati", "Pak Kardi", "Pak Kades (dan motor dinasnya)", "#KEPUTUSAN DIAMBIL OLEH", "Warga di kolom komentar", "#PERSEMBAHAN", "Balai Desa Bocor", "#CATATAN", "Cerita dan tokoh fiksi"]),
    film("F_PASCA1", "Di abu lingkaran api... ada sesuatu yang *bergerak*."),
    film("F_PASCA2", "Seminggu kemudian, radio bunyi lagi. Ada *kapal terakhir* di pelabuhan, berangkat *tiga puluh hari lagi*. Dan kami... harus ada di atasnya. *Season dua*. *Jalan ke pelabuhan*."),
])
TEMPO = 0.94   # film: narasi sedikit lebih pelan (dramatis) + durasi >= 15 mnt
END_PAD = 1.2
