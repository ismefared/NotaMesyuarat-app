# Transkrip Mesyuarat Keperluan SiPAA (penuh)

**Durasi**: 09:38.64

**[00:00.00 – 00:16.76] Azlan:** Baik, tuan-tuan dan puan-puan, kita mulakan mesyuarat. Terima kasih kerana hadir pada pagi ini. Tujuan mesyuarat ialah untuk memuktamadkan skop keperluan bagi Sistem Pengurusan Aduan Awam, atau SiPAA, sebelum kita masuk ke fasa pembangunan.

**[00:17.96 – 00:22.56] Azlan:** Saya minta Cik Farah catat minit. Farah, boleh sahkan kuorum?

**[00:23.11 – 00:26.90] Farah:** Ya, tuan. Lapan orang hadir, kuorum cukup.

**[00:27.45 – 00:45.02] Azlan:** Baik. Agenda kita ada empat. Pertama, skop sistem. Kedua, keperluan fungsional dan integrasi. Ketiga, keperluan bukan fungsional. Keempat, jadual pelaksanaan dan tindakan. Ada tambahan? Tiada. Kita mulakan dengan skop.

**[00:46.22 – 01:06.59] Nurul:** Terima kasih, tuan pengerusi. Dari Jabatan Perkhidmatan Bandar, kami terima lebih kurang seribu dua ratus aduan sebulan. Sekarang semuanya melalui WhatsApp dan buku log. Banyak aduan tercicir dan tiada rekod tindakan. Kami perlukan satu sistem yang boleh diterima oleh orang awam, dan juga oleh pegawai di lapangan.

**[01:07.14 – 01:20.91] Faizal:** Saya tambah sedikit. Sistem mesti ada nombor rujukan automatik, dan status aduan boleh disemak oleh pengadu. Sekarang pengadu telefon semula tiga kali seminggu semata-mata nak tahu status.

**[01:21.46 – 01:34.91] Mei Ling:** Dari pihak kami, Syarikat Teknologi Nusa, terima kasih atas peluang ini. Kami sudah baca kertas cadangan awal. Persoalan pertama, adakah skop termasuk aplikasi mudah alih, atau hanya laman web responsif?

**[01:35.46 – 01:47.18] Azlan:** Untuk fasa pertama, laman web responsif sahaja. Aplikasi mudah alih khusus kita pertimbangkan dalam fasa kedua. Itu keputusan awal, tolong catat, Farah.

**[01:48.38 – 01:49.54] Farah:** Baik, tuan.

**[01:50.09 – 02:05.56] Ravi:** Maaf, saya wakil penduduk. Ramai warga emas di kawasan kami tidak biasa guna laman web. Kalau boleh, WhatsApp itu yang mereka tahu. Boleh tak sistem ini hantar notifikasi melalui WhatsApp?

**[02:06.11 – 02:15.43] Faizal:** Notifikasi WhatsApp boleh, tetapi perlukan WhatsApp Business API dan kos bulanan. Saya belum ada peruntukan untuk itu tahun ini.

**[02:15.98 – 02:31.33] Azlan:** Baik. Jadi notifikasi WhatsApp kita letak sebagai fasa kedua. Untuk fasa satu, notifikasi melalui SMS dan emel sahaja. Ravi, kami dengar pandangan tuan, tetapi kekangan peruntukan perlu dihormati.

**[02:32.53 – 02:36.72] Ravi:** Boleh terima, asalkan ada notifikasi SMS.

**[02:37.27 – 02:52.27] Nurul:** Satu lagi perkara. Aduan ada dua jenis, aduan awam biasa dan aduan kecemasan, contohnya pokok tumbang atau lampu jalan rosak di waktu malam. Aduan kecemasan mesti dihantar kepada pegawai bertugas dalam masa tiga puluh minit.

**[02:53.47 – 03:07.74] Danial:** Kalau begitu kita perlukan peraturan eskalasi. Contohnya, jika aduan kecemasan tidak diambil tindakan dalam tiga puluh minit, sistem naikkan kepada penyelia, dan selepas satu jam kepada ketua jabatan. Betul?

**[03:08.29 – 03:14.13] Nurul:** Betul. Dan mesti ada rekod siapa yang terima tugas, pukul berapa, dan bila selesai.

**[03:14.68 – 03:26.77] Azlan:** Jadi kita tetapkan SLA. Aduan kecemasan tiga puluh minit untuk tindakan pertama, dua puluh empat jam untuk penyelesaian. Aduan biasa, tiga hari bekerja. Setuju semua?

**[03:27.97 – 03:40.40] Siti Aminah:** Setuju, tetapi Jabatan Kewangan perlukan laporan bulanan yang menunjukkan bilangan aduan mengikut kategori dan kos tindakan. Kos ini nanti kita belanjakan untuk pembaikan.

**[03:40.95 – 03:53.79] Faizal:** Laporan itu boleh. Data kos pula kita ambil daripada sistem kewangan melalui API. Tetapi API itu perlu didaftarkan dengan Unit IT kami, dan prosesnya ambil masa dua minggu.

**[03:54.34 – 04:02.18] Siti Aminah:** Dua minggu boleh. Saya akan hantar spesifikasi medan data yang diperlukan oleh Jabatan Kewangan sebelum cuti.

**[04:02.73 – 04:10.47] Azlan:** Baik. Seterusnya, keselamatan dan data peribadi. Encik Faizal, boleh terangkan keperluan bukan fungsional?

**[04:11.67 – 04:35.55] Faizal:** Kami perlukan single sign-on untuk pegawai, menggunakan akaun rasmi sedia ada. Untuk orang awam, daftar dengan nombor telefon dan pengesahan OTP. Sistem mesti ada role-based access control, jadi pegawai biasa tidak boleh melihat data aduan kawasan lain. Semua akses mesti direkod dalam audit trail yang tidak boleh dipadam.

**[04:36.10 – 04:53.18] Faizal:** Dari segi prestasi, halaman mesti dimuatkan dalam masa dua saat pada sambungan biasa, dan sistem mesti menyokong lima ratus pengguna serentak semasa waktu puncak. Uptime kita sasarkan sembilan puluh sembilan perpuluhan lima peratus sebulan.

**[04:53.73 – 05:04.81] Danial:** Untuk lima ratus pengguna serentak, kami cadangkan pelayan dua unit dengan penyeimbang beban. Itu termasuk dalam harga asal, cuma perlu tambah satu unit untuk sandaran.

**[05:05.36 – 05:11.20] Mei Ling:** Dan kami cadangkan load test dijalankan dua minggu sebelum go-live, menggunakan data sebenar tiga tahun.

**[05:11.75 – 05:22.80] Azlan:** Setuju. Migrasi data tiga tahun, termasuk aduan yang masih terbuka. Fail lampiran lama, seperti gambar, mesti ikut sekali. Ada isu saiz?

**[05:24.00 – 05:36.61] Faizal:** Saiz keseluruhan lebih kurang empat puluh gigabait. Kami boleh sediakan ruang dalam pusat data sedia ada, tetapi perlu semakan keselamatan oleh pihak kami sebelum data dipindahkan.

**[05:37.16 – 05:42.23] Mei Ling:** Baik. Kami akan hantar pelan migrasi dan senarai semak keselamatan dalam masa seminggu.

**[05:42.78 – 05:46.89] Nurul:** Saya nak tanya tentang UAT. Pegawai di kaunter terlibat atau tidak?

**[05:48.09 – 06:01.11] Mei Ling:** Ya, kami cadangkan UAT dua minggu, melibatkan sepuluh pegawai daripada Jabatan Perkhidmatan Bandar dan tiga daripada Jabatan Kewangan. Kami sediakan senario ujian, tetapi pegawai perlu mengesahkan keputusan ujian.

**[06:01.66 – 06:08.93] Nurul:** Boleh. Tetapi minggu pertama Disember kami sibuk dengan program kebersihan. Boleh UAT selepas lima belas Disember?

**[06:09.48 – 06:19.36] Mei Ling:** Boleh, tetapi itu akan mengubah jadual. Asalnya kami sasarkan go-live awal Januari. Jika UAT bermula lima belas Disember, go-live menjadi awal Februari.

**[06:19.91 – 06:31.80] Azlan:** Itu isu jadual. Kita perlu putuskan. Cadangan saya, UAT bermula lapan belas Disember, dan go-live pada dua Februari. Latihan pengguna pula seminggu sebelum go-live.

**[06:33.00 – 06:38.85] Mei Ling:** Lapan belas Disember boleh. Kami akan kemas kini jadual projek dan hantar versi baharu minggu ini.

**[06:39.40 – 06:47.90] Ravi:** Satu lagi, boleh tak orang awam lihat peta aduan di kawasan mereka? Contohnya, aduan yang masih terbuka.

**[06:49.10 – 07:01.65] Faizal:** Peta boleh, tetapi data lokasi aduan perlu disemak. Kita tak mahu mendedahkan alamat rumah individu. Cadangan saya, peta tunjuk jalan atau kawasan, bukan nombor rumah.

**[07:02.20 – 07:09.85] Azlan:** Setuju. Peta ikut kawasan, bukan alamat penuh. Itu masuk keperluan fungsional. Ada apa-apa lagi?

**[07:11.05 – 07:20.26] Siti Aminah:** Tentang bayaran. Ada aduan yang melibatkan bayaran, contohnya sewa dewan. Sistem ini perlu uruskan bayaran atau tidak?

**[07:20.81 – 07:28.39] Azlan:** Untuk fasa satu, tidak. Bayaran kekal dalam sistem kewangan sedia ada. Kita hanya pautkan nombor rujukan.

**[07:28.94 – 07:32.74] Siti Aminah:** Baik, itu lebih selamat dari sudut kawalan kewangan.

**[07:33.29 – 07:40.45] Danial:** Saya nak sahkan satu perkara. Adakah sistem perlu menyokong dua bahasa, Bahasa Melayu dan Bahasa Inggeris?

**[07:41.00 – 07:47.38] Nurul:** Antara muka orang awam perlu dua bahasa. Antara muka pegawai, Bahasa Melayu sahaja cukup.

**[07:47.93 – 07:54.34] Danial:** Baik, itu boleh. Kami akan gunakan fail terjemahan berasingan supaya mudah dikemas kini.

**[07:54.89 – 08:07.40] Azlan:** Baik. Kita dah bincang skop, keperluan, integrasi, keselamatan, migrasi, UAT dan jadual. Saya minta Cik Farah baca draf keputusan dan tindakan sebelum kita tutup.

**[08:08.60 – 08:31.18] Farah:** Keputusan pertama, fasa satu laman web responsif sahaja, aplikasi mudah alih dalam fasa dua. Kedua, notifikasi WhatsApp dalam fasa dua, SMS dan emel untuk fasa satu. Ketiga, SLA aduan kecemasan tiga puluh minit tindakan pertama dan dua puluh empat jam penyelesaian, aduan biasa tiga hari bekerja.

**[08:31.73 – 08:47.12] Farah:** Keempat, UAT bermula lapan belas Disember, latihan seminggu sebelum go-live, go-live dua Februari. Kelima, peta aduan ikut kawasan, bukan alamat penuh. Keenam, bayaran kekal dalam sistem kewangan sedia ada.

**[08:47.67 – 08:50.56] Azlan:** Terima kasih, Farah. Tindakan pula?

**[08:51.11 – 09:11.51] Farah:** Tindakan satu, Puan Siti Aminah hantar spesifikasi medan data kewangan sebelum sembilan Disember. Tindakan dua, Encik Faizal daftar API sistem kewangan dalam tempoh dua minggu, sebelum sembilan Disember. Tindakan tiga, pihak vendor hantar pelan migrasi dan senarai semak keselamatan sebelum dua Disember.

**[09:12.06 – 09:29.66] Farah:** Tindakan empat, pihak vendor kemas kini jadual projek sebelum dua Disember. Tindakan lima, Puan Nurul sahkan senarai sepuluh pegawai UAT sebelum sebelas Disember. Tindakan enam, Encik Faizal sediakan ruang pelayan dan semakan keselamatan sebelum lima belas Disember.

**[09:30.21 – 09:38.64] Azlan:** Baik. Semua tindakan ada pemilik dan tarikh. Mesyuarat ditangguhkan pada pukul sebelas empat puluh lima. Terima kasih semua.
