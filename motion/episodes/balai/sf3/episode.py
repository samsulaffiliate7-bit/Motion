"""FILM Season 1 bagian 3/7 (16:9): Agenda 4 Dia Balik (Ep 3-4). Narasi baru. Fiksi."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "_s1"))
from filmlib import sc, bab, putusan, film, ids, hud, COMMON
globals().update(COMMON)
META = dict(format="film S1", suara="Charon", bagian=3)
compute = hud("HARI KE-3", "s1e03", "s1e04")
SCENES = ids([
    bab(4, "DIA BALIK", "Hari ke-3 dan ke-4", "malam", "Agenda nomor empat. *Dia balik*."),
    putusan("Parit keliling DAN menara panah", "penonton nggak mau milih salah satu", "siang", "Sebelum dia balik, kami harus bangun pertahanan. Kalian nggak mau milih salah satu. Jadi desa kami *dibelah dua*."),
    sc("s1e03", "B3_BANGUN", "Kelompok pertama gali *parit keliling*. Kelompok kedua bangun *menara panah* di tiap sudut. Anak-anak pramuka belajar *memanah*. Tangan lecet, punggung pegal, tapi tiap meter parit bikin kami ngerasa *sedikit lebih aman*."),
    sc("s1e03", "B3_KENAPA", "Dan yang datang makin banyak. Desa ini satu-satunya yang *masih berpagar*. Jadi semua orang lari ke sini."),
    sc("s1e03", "B3_LUCU", "Paritnya jadi. Yang pertama ngetes? *Pak Kardi*. Jatuh ke parit *buatannya sendiri*.", sfx=[("Jatuh", "byur", .9)]),
    sc("s1e03", "B3_KETUK", "Tengah malam. *Tok. Tok. Tok.* Orang yang kabur ke hutan bambu... *balik*. Lengannya *dibalut kain*. Semua yang jaga di menara langsung diam. Nggak ada yang berani napas keras.", sfx=[("Tok", "ketuk", 1)]),
    sc("s1e04", "B4_HOOK", "Pemanah di menara udah narik busur. Kalian pilih *tembakan peringatan*, tiga puluh lima lawan satu. Panahnya nancap *sejengkal* dari kakinya.", sfx=[("nancap", "tancap", 1)]),
    sc("s1e04", "B4_TIARAP", "Kami suruh dia *tiarap*, tangan di belakang. Pemanah tetap siaga."),
    sc("s1e04", "B4_PERBAN", "Bu Yati buka perbannya pelan-pelan. Semua nahan napas. Bukan gigitan... cuma *cakaran*. Bu Yati bilang, kalau tadi kami panik dan nembak dia, kami bakal *ngebunuh orang yang nggak salah*."),
    sc("s1e04", "B4_WARGA", "Hari itu warga baru datang lagi. Ada yang ngaku tentara, ada anak PMR, ada pemanah. Desa ini makin rame, dan makin *susah dijaga*."),
    sc("s1e04", "B4_LUCU", "Pak Kardi nembak peringatan kedua. Panahnya nancap... di *sandalnya sendiri*."),
    sc("s1e04", "B4_KABAR", "Tapi orang itu bawa kabar. *Gerombolan dari utara*. Ratusan. *Dua malam lagi*. Dua malam. Cuma itu *waktu yang kami punya*."),
])
TEMPO = 0.94   # film: narasi sedikit lebih pelan (dramatis) + durasi >= 15 mnt
END_PAD = 0.3
