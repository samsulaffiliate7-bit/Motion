"""FILM Season 1 bagian 4/7 (16:9): Agenda 5 Lampu Mati (Ep 5-6) + Agenda 6 Radio (Ep 7). Narasi baru. Fiksi."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "_s1"))
from filmlib import sc, bab, putusan, film, ids, hud, COMMON
globals().update(COMMON)
META = dict(format="film S1", suara="Charon", bagian=4)
compute = hud("HARI KE-5", "s1e05", "s1e06", "s1e07")
SCENES = ids([
    bab(5, "LAMPU MATI", "Hari ke-5", "malam", "Agenda nomor lima. *Lampu mati*."),
    sc("s1e05", "B5_HOOK", "Bayangin kalian tinggal di *desa terakhir* yang belum dimakan zombie. Dan besok malam, *ratusan zombie* turun dari bukit. Kalian bakal ngapain?"),
    sc("s1e05", "B5_TUTUP", "Kalian milih *tutup semua gerbang*. Tiga puluh enam lawan tiga. Nggak ada yang keluar, nggak ada yang masuk."),
    sc("s1e05", "B5_BENTENG", "Pagar kami *dobel*. *Ranjau bambu* dipasang di luar parit. Busur panah dibikin sebanyak mungkin. Semua orang kerja, dari subuh sampai lewat magrib."),
    sc("s1e05", "B5_LUCU", "Pak Kardi ngetes ranjaunya sendiri. Katanya *aman*... sampai celananya *nyangkut*."),
    sc("s1e05", "B5_OBOR", "Malamnya, di bukit utara ada *cahaya obor*. Padahal zombie nggak bawa obor. Berarti... *ada manusia* di antara mereka. Siapa yang berani jalan bareng zombie? Dan *kenapa*?"),
    putusan("Matikan semua lampu", "32 lawan 4", "malam", "Kalian milih *matiin semua lampu*. Desa kami jadi *gelap total*."),
    sc("s1e06", "B6_HOOK", "Ratusan zombie lewat di luar pagar. Kalau kami bersuara sedikit aja... *selesai*."),
    sc("s1e06", "B6_OBOR", "Yang jalan paling depan *bawa obor*, pakai jaket. Dia *manusia*. Dan dia jalan *bareng mereka*."),
    sc("s1e06", "B6_RANSEL", "Tiba-tiba dia *ngelempar ransel* ke depan gerbang kami, terus hilang ke semak. Ratusan kepala langsung *noleh*. Ranselnya cuma *lima langkah* dari gerbang."),
    sc("s1e06", "B6_LUCU", "Semua nahan napas. Pak Kardi nutup mulutnya... terus *bersin*. Untungnya, bersinnya kalah sama suara angin. Zombie-zombie itu lewat. Tapi ranselnya *masih di sana*."),
    bab(6, "RADIO", "Hari ke-6", "malam", "Agenda nomor enam. *Radio*."),
    sc("s1e07", "P1_PANAH", "Ranselnya harus diambil. Kalian milih *hujan panah api* buat nutupin satu orang yang larinya paling cepat.", sfx=[("hujan", "wus", .8)]),
    sc("s1e07", "P1_LARI", "Lima langkah. Panah api lewat di atas kepala. Zombie paling depan tinggal *tiga meter*... gerbang *dibanting*.", sfx=[("dibanting", "tancap", 1)]),
    sc("s1e07", "P1_RANSEL", "Isi ranselnya: *peta desa kami*, dicoret merah. Dan satu *radio*."),
    sc("s1e07", "P1_RADIO", "Radionya bunyi. *Desa Terakhir... kami tahu kalian di situ.* Pak Kardi langsung jawab: *ini siapa ya?* Radio itu terus bunyi sepanjang malam. Kami nggak tahu itu *kawan*... atau *lawan*."),
])
SPLIT_SHIFT = {13: -1}
TEMPO = 0.94   # film: narasi sedikit lebih pelan (dramatis) + durasi >= 15 mnt
END_PAD = 0.3
