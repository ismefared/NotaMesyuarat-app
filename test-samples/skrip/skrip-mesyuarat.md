# Skrip Mesyuarat Keperluan SiPAA

Sumber teks untuk audio `audio/01-mesyuarat-penuh.wav`. Dijana oleh `skrip/jana_audio.py`.


---

**01. Azlan:** Baik, tuan-tuan dan puan-puan, kita mulakan mesyuarat. Terima kasih kerana hadir pada pagi ini. Tujuan mesyuarat ialah untuk memuktamadkan skop keperluan bagi Sistem Pengurusan Aduan Awam, atau SiPAA, sebelum kita masuk ke fasa pembangunan.
**02. Azlan:** Saya minta Cik Farah catat minit. Farah, boleh sahkan kuorum?
**03. Farah:** Ya, tuan. Lapan orang hadir, kuorum cukup.

---

**04. Azlan:** Baik. Agenda kita ada empat. Pertama, skop sistem. Kedua, keperluan fungsional dan integrasi. Ketiga, keperluan bukan fungsional. Keempat, jadual pelaksanaan dan tindakan. Ada tambahan? Tiada. Kita mulakan dengan skop.
**05. Nurul:** Terima kasih, tuan pengerusi. Dari Jabatan Perkhidmatan Bandar, kami terima lebih kurang seribu dua ratus aduan sebulan. Sekarang semuanya melalui WhatsApp dan buku log. Banyak aduan tercicir dan tiada rekod tindakan. Kami perlukan satu sistem yang boleh diterima oleh orang awam, dan juga oleh pegawai di lapangan.
**06. Faizal:** Saya tambah sedikit. Sistem mesti ada nombor rujukan automatik, dan status aduan boleh disemak oleh pengadu. Sekarang pengadu telefon semula tiga kali seminggu semata-mata nak tahu status.
**07. Mei Ling:** Dari pihak kami, Syarikat Teknologi Nusa, terima kasih atas peluang ini. Kami sudah baca kertas cadangan awal. Persoalan pertama, adakah skop termasuk aplikasi mudah alih, atau hanya laman web responsif?

---

**08. Azlan:** Untuk fasa pertama, laman web responsif sahaja. Aplikasi mudah alih khusus kita pertimbangkan dalam fasa kedua. Itu keputusan awal, tolong catat, Farah.
**09. Farah:** Baik, tuan.
**10. Ravi:** Maaf, saya wakil penduduk. Ramai warga emas di kawasan kami tidak biasa guna laman web. Kalau boleh, WhatsApp itu yang mereka tahu. Boleh tak sistem ini hantar notifikasi melalui WhatsApp?
**11. Faizal:** Notifikasi WhatsApp boleh, tetapi perlukan WhatsApp Business API dan kos bulanan. Saya belum ada peruntukan untuk itu tahun ini.

---

**12. Azlan:** Baik. Jadi notifikasi WhatsApp kita letak sebagai fasa kedua. Untuk fasa satu, notifikasi melalui SMS dan emel sahaja. Ravi, kami dengar pandangan tuan, tetapi kekangan peruntukan perlu dihormati.
**13. Ravi:** Boleh terima, asalkan ada notifikasi SMS.

---

**14. Nurul:** Satu lagi perkara. Aduan ada dua jenis, aduan awam biasa dan aduan kecemasan, contohnya pokok tumbang atau lampu jalan rosak di waktu malam. Aduan kecemasan mesti dihantar kepada pegawai bertugas dalam masa tiga puluh minit.
**15. Danial:** Kalau begitu kita perlukan peraturan eskalasi. Contohnya, jika aduan kecemasan tidak diambil tindakan dalam tiga puluh minit, sistem naikkan kepada penyelia, dan selepas satu jam kepada ketua jabatan. Betul?
**16. Nurul:** Betul. Dan mesti ada rekod siapa yang terima tugas, pukul berapa, dan bila selesai.

---

**17. Azlan:** Jadi kita tetapkan SLA. Aduan kecemasan tiga puluh minit untuk tindakan pertama, dua puluh empat jam untuk penyelesaian. Aduan biasa, tiga hari bekerja. Setuju semua?
**18. Siti Aminah:** Setuju, tetapi Jabatan Kewangan perlukan laporan bulanan yang menunjukkan bilangan aduan mengikut kategori dan kos tindakan. Kos ini nanti kita belanjakan untuk pembaikan.
**19. Faizal:** Laporan itu boleh. Data kos pula kita ambil daripada sistem kewangan melalui API. Tetapi API itu perlu didaftarkan dengan Unit IT kami, dan prosesnya ambil masa dua minggu.
**20. Siti Aminah:** Dua minggu boleh. Saya akan hantar spesifikasi medan data yang diperlukan oleh Jabatan Kewangan sebelum cuti.

---

**21. Azlan:** Baik. Seterusnya, keselamatan dan data peribadi. Encik Faizal, boleh terangkan keperluan bukan fungsional?
**22. Faizal:** Kami perlukan single sign-on untuk pegawai, menggunakan akaun rasmi sedia ada. Untuk orang awam, daftar dengan nombor telefon dan pengesahan OTP. Sistem mesti ada role-based access control, jadi pegawai biasa tidak boleh melihat data aduan kawasan lain. Semua akses mesti direkod dalam audit trail yang tidak boleh dipadam.
**23. Faizal:** Dari segi prestasi, halaman mesti dimuatkan dalam masa dua saat pada sambungan biasa, dan sistem mesti menyokong lima ratus pengguna serentak semasa waktu puncak. Uptime kita sasarkan sembilan puluh sembilan perpuluhan lima peratus sebulan.
**24. Danial:** Untuk lima ratus pengguna serentak, kami cadangkan pelayan dua unit dengan penyeimbang beban. Itu termasuk dalam harga asal, cuma perlu tambah satu unit untuk sandaran.
**25. Mei Ling:** Dan kami cadangkan load test dijalankan dua minggu sebelum go-live, menggunakan data sebenar tiga tahun.

---

**26. Azlan:** Setuju. Migrasi data tiga tahun, termasuk aduan yang masih terbuka. Fail lampiran lama, seperti gambar, mesti ikut sekali. Ada isu saiz?
**27. Faizal:** Saiz keseluruhan lebih kurang empat puluh gigabait. Kami boleh sediakan ruang dalam pusat data sedia ada, tetapi perlu semakan keselamatan oleh pihak kami sebelum data dipindahkan.
**28. Mei Ling:** Baik. Kami akan hantar pelan migrasi dan senarai semak keselamatan dalam masa seminggu.

---

**29. Nurul:** Saya nak tanya tentang UAT. Pegawai di kaunter terlibat atau tidak?
**30. Mei Ling:** Ya, kami cadangkan UAT dua minggu, melibatkan sepuluh pegawai daripada Jabatan Perkhidmatan Bandar dan tiga daripada Jabatan Kewangan. Kami sediakan senario ujian, tetapi pegawai perlu mengesahkan keputusan ujian.
**31. Nurul:** Boleh. Tetapi minggu pertama Disember kami sibuk dengan program kebersihan. Boleh UAT selepas lima belas Disember?
**32. Mei Ling:** Boleh, tetapi itu akan mengubah jadual. Asalnya kami sasarkan go-live awal Januari. Jika UAT bermula lima belas Disember, go-live menjadi awal Februari.

---

**33. Azlan:** Itu isu jadual. Kita perlu putuskan. Cadangan saya, UAT bermula lapan belas Disember, dan go-live pada dua Februari. Latihan pengguna pula seminggu sebelum go-live.
**34. Mei Ling:** Lapan belas Disember boleh. Kami akan kemas kini jadual projek dan hantar versi baharu minggu ini.

---

**35. Ravi:** Satu lagi, boleh tak orang awam lihat peta aduan di kawasan mereka? Contohnya, aduan yang masih terbuka.
**36. Faizal:** Peta boleh, tetapi data lokasi aduan perlu disemak. Kita tak mahu mendedahkan alamat rumah individu. Cadangan saya, peta tunjuk jalan atau kawasan, bukan nombor rumah.

---

**37. Azlan:** Setuju. Peta ikut kawasan, bukan alamat penuh. Itu masuk keperluan fungsional. Ada apa-apa lagi?
**38. Siti Aminah:** Tentang bayaran. Ada aduan yang melibatkan bayaran, contohnya sewa dewan. Sistem ini perlu uruskan bayaran atau tidak?
**39. Azlan:** Untuk fasa satu, tidak. Bayaran kekal dalam sistem kewangan sedia ada. Kita hanya pautkan nombor rujukan.
**40. Siti Aminah:** Baik, itu lebih selamat dari sudut kawalan kewangan.
**41. Danial:** Saya nak sahkan satu perkara. Adakah sistem perlu menyokong dua bahasa, Bahasa Melayu dan Bahasa Inggeris?
**42. Nurul:** Antara muka orang awam perlu dua bahasa. Antara muka pegawai, Bahasa Melayu sahaja cukup.
**43. Danial:** Baik, itu boleh. Kami akan gunakan fail terjemahan berasingan supaya mudah dikemas kini.

---

**44. Azlan:** Baik. Kita dah bincang skop, keperluan, integrasi, keselamatan, migrasi, UAT dan jadual. Saya minta Cik Farah baca draf keputusan dan tindakan sebelum kita tutup.
**45. Farah:** Keputusan pertama, fasa satu laman web responsif sahaja, aplikasi mudah alih dalam fasa dua. Kedua, notifikasi WhatsApp dalam fasa dua, SMS dan emel untuk fasa satu. Ketiga, SLA aduan kecemasan tiga puluh minit tindakan pertama dan dua puluh empat jam penyelesaian, aduan biasa tiga hari bekerja.
**46. Farah:** Keempat, UAT bermula lapan belas Disember, latihan seminggu sebelum go-live, go-live dua Februari. Kelima, peta aduan ikut kawasan, bukan alamat penuh. Keenam, bayaran kekal dalam sistem kewangan sedia ada.
**47. Azlan:** Terima kasih, Farah. Tindakan pula?
**48. Farah:** Tindakan satu, Puan Siti Aminah hantar spesifikasi medan data kewangan sebelum sembilan Disember. Tindakan dua, Encik Faizal daftar API sistem kewangan dalam tempoh dua minggu, sebelum sembilan Disember. Tindakan tiga, pihak vendor hantar pelan migrasi dan senarai semak keselamatan sebelum dua Disember.
**49. Farah:** Tindakan empat, pihak vendor kemas kini jadual projek sebelum dua Disember. Tindakan lima, Puan Nurul sahkan senarai sepuluh pegawai UAT sebelum sebelas Disember. Tindakan enam, Encik Faizal sediakan ruang pelayan dan semakan keselamatan sebelum lima belas Disember.

---

**50. Azlan:** Baik. Semua tindakan ada pemilik dan tarikh. Mesyuarat ditangguhkan pada pukul sebelas empat puluh lima. Terima kasih semua.
