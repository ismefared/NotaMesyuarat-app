# Minit Mesyuarat: Mesyuarat Keperluan Sistem Pengurusan Aduan Awam (SiPAA)

> Fail rujukan untuk ujian. Medan bertanda **(borang)** diisi melalui butiran mesyuarat dalam app dan **tidak** disebut dalam audio; selebihnya mesti dapat diekstrak daripada `audio/01-mesyuarat-penuh.wav`.

**Tarikh**: 25 November 2026 (Rabu) — *(borang)*
**Masa**: 09:00 – 11:45 — *(borang; hanya waktu tamat, 11:45, disebut dalam audio)*
**Lokasi**: Bilik Mesyuarat Melati, Majlis Perbandaran Seri Mutiara — *(borang)*
**Organisasi**: Majlis Perbandaran Seri Mutiara (MPSM) bersama Syarikat Teknologi Nusa Sdn. Bhd. — *(borang)*
**Ahli Mesyuarat** — *(borang; nama dan peranan disebut dalam audio)*:
- Encik Azlan bin Rahman — Pengerusi, Setiausaha Bahagian
- Puan Nurul Huda — Ketua Jabatan Perkhidmatan Bandar
- Encik Faizal — Pegawai Teknologi Maklumat
- Puan Mei Ling — Ketua Projek, Syarikat Teknologi Nusa
- Encik Danial — Penganalisis Sistem, Syarikat Teknologi Nusa
- Puan Siti Aminah — Jabatan Kewangan
- Encik Ravi — Wakil penduduk
- Cik Farah — Setiausaha mesyuarat

## 1. Rumusan

Mesyuarat memuktamadkan skop keperluan fasa pertama Sistem Pengurusan Aduan Awam (SiPAA) sebelum pembangunan bermula. Sistem ini bertujuan menggantikan pengurusan aduan melalui WhatsApp dan buku log dengan nombor rujukan automatik, penjejakan status, eskalasi automatik, dan laporan bulanan. Persetujuan utama merangkumi SLA aduan, keperluan keselamatan, migrasi data tiga tahun, jadual UAT dan go-live, serta penangguhan notifikasi WhatsApp dan aplikasi mudah alih ke fasa kedua.

## 2. Perbincangan

### Skop dan saluran aduan
- Puan Nurul Huda melaporkan Jabatan Perkhidmatan Bandar menerima kira-kira 1,200 aduan sebulan, kini melalui WhatsApp dan buku log, menyebabkan aduan tercicir dan tiada rekod tindakan.
- Encik Faizal menambah sistem perlu nombor rujukan automatik dan semakan status oleh pengadu bagi mengurangkan panggilan berulang.
- Encik Ravi, wakil penduduk, meminta notifikasi WhatsApp kerana warga emas kurang biasa menggunakan laman web.
- Encik Faizal menjelaskan WhatsApp memerlukan WhatsApp Business API dengan kos bulanan dan tiada peruntukan tahun ini.

### SLA dan eskalasi
- Puan Nurul Huda membezakan aduan awam biasa dan aduan kecemasan (contoh: pokok tumbang, lampu jalan rosak pada waktu malam); aduan kecemasan perlu dihantar kepada pegawai bertugas dalam 30 minit.
- Encik Danial mencadangkan eskalasi automatik: kepada penyelia selepas 30 minit, kepada ketua jabatan selepas satu jam.
- Puan Nurul Huda menegaskan keperluan rekod penerima tugas, masa diterima dan masa selesai.
- Pengerusi menetapkan SLA: aduan kecemasan 30 minit untuk tindakan pertama dan 24 jam untuk penyelesaian; aduan biasa tiga hari bekerja.

### Laporan dan integrasi kewangan
- Puan Siti Aminah memerlukan laporan bulanan bilangan aduan mengikut kategori dan kos tindakan.
- Encik Faizal menyatakan data kos diambil daripada sistem kewangan melalui API yang perlu didaftarkan dengan Unit IT, mengambil masa dua minggu.
- Puan Siti Aminah akan menghantar spesifikasi medan data yang diperlukan Jabatan Kewangan.

### Keselamatan dan data peribadi
- Encik Faizal menyenaraikan: single sign-on untuk pegawai, pendaftaran orang awam dengan nombor telefon dan OTP, role-based access control mengikut kawasan, dan audit trail yang tidak boleh dipadam.

### Prestasi dan infrastruktur
- Halaman mesti dimuatkan dalam dua saat pada sambungan biasa; sistem menyokong 500 pengguna serentak; sasaran uptime 99.5% sebulan.
- Encik Danial mencadangkan dua unit pelayan dengan penyeimbang beban, termasuk dalam harga asal, serta satu unit tambahan untuk sandaran.
- Puan Mei Ling mencadangkan load test dua minggu sebelum go-live menggunakan data sebenar tiga tahun.

### Migrasi data
- Migrasi meliputi data tiga tahun termasuk aduan yang masih terbuka dan fail lampiran lama (gambar).
- Encik Faizal menganggarkan saiz keseluruhan kira-kira 40 gigabait; ruang boleh disediakan dalam pusat data sedia ada tertakluk semakan keselamatan.

### UAT, latihan dan jadual
- UAT dicadangkan dua minggu melibatkan sepuluh pegawai Jabatan Perkhidmatan Bandar dan tiga pegawai Jabatan Kewangan, dengan pegawai mengesahkan keputusan ujian.
- Puan Nurul Huda menyatakan minggu pertama Disember sibuk dengan program kebersihan.
- Puan Mei Ling menjelaskan kelewatan UAT mengubah go-live daripada awal Januari kepada awal Februari.
- Pengerusi memutuskan UAT bermula 18 Disember, latihan seminggu sebelum go-live, dan go-live pada 2 Februari.

### Peta aduan dan privasi
- Encik Ravi mencadangkan orang awam melihat peta aduan terbuka di kawasan mereka.
- Encik Faizal membantah pendedahan alamat rumah individu; peta sepatutnya menunjukkan jalan atau kawasan.

### Bayaran dan dwibahasa
- Puan Siti Aminah bertanya sama ada sistem perlu menguruskan bayaran (contoh: sewa dewan).
- Pengerusi memutuskan bayaran kekal dalam sistem kewangan sedia ada; sistem hanya memautkan nombor rujukan.
- Encik Danial bertanya tentang sokongan dua bahasa; Puan Nurul Huda menyatakan antara muka awam perlu dwibahasa, antara muka pegawai Bahasa Melayu sahaja.

## 3. Keputusan

1. **D1** — Fasa pertama hanya laman web responsif; aplikasi mudah alih khusus dalam fasa kedua.
2. **D2** — Notifikasi WhatsApp dalam fasa kedua; fasa pertama menggunakan SMS dan emel.
3. **D3** — SLA: aduan kecemasan 30 minit untuk tindakan pertama dan 24 jam untuk penyelesaian; aduan biasa tiga hari bekerja.
4. **D4** — Migrasi data tiga tahun termasuk aduan terbuka dan fail lampiran.
5. **D5** — UAT bermula 18 Disember; latihan pengguna seminggu sebelum go-live; go-live pada 2 Februari.
6. **D6** — Peta aduan mengikut kawasan atau jalan, bukan alamat penuh.
7. **D7** — Bayaran kekal dalam sistem kewangan sedia ada; tiada modul bayaran dalam fasa pertama.
8. **D8** — Antara muka orang awam dwibahasa (Bahasa Melayu dan Bahasa Inggeris); antara muka pegawai Bahasa Melayu sahaja.

## 4. Tindakan (Action Items)

| # | Tindakan | Penanggung jawab | Tarikh akhir |
|---|----------|------------------|--------------|
| 1 | Hantar spesifikasi medan data kewangan | Puan Siti Aminah | 9 Disember 2026 |
| 2 | Daftar API sistem kewangan dengan Unit IT | Encik Faizal | 9 Disember 2026 |
| 3 | Hantar pelan migrasi dan senarai semak keselamatan | Puan Mei Ling (vendor) | 2 Disember 2026 |
| 4 | Kemas kini jadual projek | Puan Mei Ling (vendor) | 2 Disember 2026 |
| 5 | Sahkan senarai pegawai UAT | Puan Nurul Huda | 11 Disember 2026 |
| 6 | Sediakan ruang pelayan dan semakan keselamatan | Encik Faizal | 15 Disember 2026 |
