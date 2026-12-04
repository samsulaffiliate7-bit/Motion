"""FILM Season 1 bagian 5/7 (16:9): Agenda 7 Kades Kembali (Ep 8) + Agenda 8 Baliho (Ep 9). Narasi baru. Fiksi."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "_s1"))
from filmlib import sc, bab, putusan, film, ids, hud, COMMON
globals().update(COMMON)
META = dict(format="film S1", suara="Charon", bagian=5)
compute = hud("HARI KE-7", "s1e08", "s1e09")
SCENES = ids([
    bab(7, "KADES KEMBALI", "Hari ke-7", "malam", "Agenda nomor tujuh. *Kades kembali*."),
    sc("s1e08", "E8_RADIO", "Kalian milih jawab radionya. Dan suara di seberang ternyata... *Pak Kades*. Yang kabur pakai motor dinas di hari pertama. Gue nggak tahu harus lega... atau kesel."),
    sc("s1e08", "E8_SPANDUK", "Katanya dia balik bawa *bantuan dari kota*. Pas sampai gerbang, bantuannya cuma *spanduk*: *tetap semangat, warga*."),
    sc("s1e08", "E8_KLAKSON", "Terus dia *klakson* minta dibukain. Tiga kali. Dan ratusan zombie di sawah... *nengok*.", sfx=[("Tiga", "ketuk", .8)]),
    sc("s1e08", "E8_PERANG", "Pagar timur *jebol*. Bu Yati maju pakai *bambu runcing*. Pemanah di menara nembak *api*. Pak Kardi lempar obor... ke *jerami sendiri*. Ini perang pertama kami. Dan kami *nggak siap*.", sfx=[("jebol", "tancap", 1), ("api", "wus", .8)]),
    sc("s1e08", "E8_API", "Tapi jeraminya kebakar *pas di lubang pagar*. Zombienya *mundur semua*. Pak Kardi langsung bilang: *itu strategi*.", sfx=[("mundur", "wus", .7)]),
    putusan("Biarin Pak Kades di luar", "22 lawan 3", "malam", "Pak Kades minta masuk. Kalian jawab: *biarin di luar*. Dua puluh dua lawan tiga."),
    bab(8, "BALIHO", "Hari ke-8", "malam", "Agenda nomor delapan. *Baliho*."),
    sc("s1e09", "E9_TIDUR", "Malam itu Pak Kades tidur di luar pagar. Di atas *motor dinasnya*. Dia ngomel sendiri sampai tengah malam, soal *jasa-jasanya* buat desa."),
    sc("s1e09", "E9_BALIHO", "Tapi bukannya sembunyi, dia malah pasang *baliho*: *Pilih Lagi Pak Kades*. Yang baca... cuma *zombie*."),
    sc("s1e09", "E9_SERBU", "Lampu balihonya bikin ratusan zombie *ngumpul*. Terus mereka *nyerbu* lubang pagar timur yang belum ditambal. Warga nahan pakai *bambu runcing* sampai subuh. Tangan gue sampai *gemetar* megang bambu.", sfx=[("nyerbu", "tancap", 1)]),
    sc("s1e09", "E9_HILANG", "Pas matahari naik, zombienya mundur. Tapi Pak Kades *udah nggak ada*. Yang ketinggalan cuma motor dinas... sama *peta gudang beras kota*. Kami nggak tahu dia kabur lagi... atau sesuatu yang *lebih buruk*."),
    sc("s1e09", "E9_TOKOH", "Pagi itu kami rapat lagi di depan balai. Bu Yati ngitung stok obat. Pak Kardi ngitung stok beras: tinggal *tiga hari*. Sinta buka peta yang ditinggal Pak Kades. Ada satu titik yang dilingkari: *gudang beras kota*."),
    putusan("Berangkat ke gudang kota", "19 lawan 2", "senja", "Kalian milih *ke gudang kota*. Beras kami tinggal sedikit."),
])
TEMPO = 0.94   # film: narasi sedikit lebih pelan (dramatis) + durasi >= 15 mnt
END_PAD = 0.3
