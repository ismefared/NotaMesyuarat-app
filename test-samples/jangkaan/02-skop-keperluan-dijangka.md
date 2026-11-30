# Draf Skop Keperluan: Sistem Pengurusan Aduan Awam (SiPAA) — Fasa 1

> Rujukan ujian untuk output "Draf Skop Keperluan". Semua item boleh dikesan daripada `audio/01-mesyuarat-penuh.wav` melainkan ditanda *(andaian)*.

## Keperluan Fungsional

- **KF-1** — Orang awam boleh mendaftar aduan dan menerima nombor rujukan automatik.
- **KF-2** — Pengadu boleh menyemak status aduan menggunakan nombor rujukan.
- **KF-3** — Aduan dikelaskan sebagai aduan awam biasa atau aduan kecemasan (contoh: pokok tumbang, lampu jalan rosak pada waktu malam).
- **KF-4** — Aduan kecemasan dihantar kepada pegawai bertugas dalam masa 30 minit.
- **KF-5** — Eskalasi automatik: kepada penyelia jika tiada tindakan dalam 30 minit, kepada ketua jabatan selepas satu jam (aduan kecemasan).
- **KF-6** — Sistem merekod pegawai yang menerima tugas, masa diterima dan masa selesai.
- **KF-7** — Papan pemuka dan laporan bulanan menunjukkan bilangan aduan mengikut kategori dan kos tindakan.
- **KF-8** — Integrasi dengan sistem kewangan melalui API untuk data kos.
- **KF-9** — Pegawai log masuk melalui single sign-on menggunakan akaun rasmi.
- **KF-10** — Orang awam mendaftar dengan nombor telefon dan pengesahan OTP.
- **KF-11** — Kawalan akses berasaskan peranan (RBAC): pegawai hanya melihat aduan kawasan atau jabatan sendiri.
- **KF-12** — Audit trail merekod semua akses dan tidak boleh dipadam.
- **KF-13** — Notifikasi status aduan melalui SMS dan emel.
- **KF-14** — Antara muka orang awam menyokong Bahasa Melayu dan Bahasa Inggeris; antara muka pegawai Bahasa Melayu.
- **KF-15** — Peta aduan terbuka dipaparkan mengikut kawasan atau jalan, bukan alamat penuh.

## Keperluan Bukan-Fungsional

- **KBN-1** — Halaman dimuatkan dalam masa 2 saat pada sambungan biasa.
- **KBN-2** — Sistem menyokong 500 pengguna serentak pada waktu puncak.
- **KBN-3** — Sasaran uptime 99.5% sebulan.
- **KBN-4** — Load test dijalankan 2 minggu sebelum go-live menggunakan data sebenar 3 tahun.
- **KBN-5** — Migrasi data 3 tahun, termasuk aduan terbuka dan fail lampiran, dengan anggaran saiz 40 GB.
- **KBN-6** — Pematuhan perlindungan data peribadi: alamat penuh individu tidak didedahkan kepada orang awam.
- **KBN-7** — Infrastruktur: dua unit pelayan dengan penyeimbang beban, serta satu unit sandaran.

## Andaian

- **A-1** — Notifikasi WhatsApp dan aplikasi mudah alih khusus ditangguhkan ke fasa kedua kerana kekangan peruntukan.
- **A-2** — WhatsApp Business API memerlukan kos bulanan yang belum diperuntukkan.
- **A-3** — Bayaran (contoh: sewa dewan) kekal dalam sistem kewangan sedia ada; SiPAA hanya memautkan nombor rujukan.
- **A-4** — Ruang pusat data sedia ada mencukupi untuk 40 GB, tertakluk semakan keselamatan Unit IT.
- **A-5** — UAT melibatkan 10 pegawai Jabatan Perkhidmatan Bandar dan 3 pegawai Jabatan Kewangan; pegawai mengesahkan keputusan ujian.
