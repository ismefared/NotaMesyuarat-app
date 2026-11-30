# Set Ujian Ground-Truth: Mesyuarat Keperluan SiPAA

Satu mesyuarat keperluan projek rekaan dalam Bahasa Melayu, dijana sebagai audio sintetik, bersama output yang **sepatutnya** dihasilkan oleh NotaMesyuarat. Tujuannya: ujian yang boleh diulang dan diskor, bukan sekadar "nampak munasabah".

## Kandungan

```
test-samples/
├── audio/
│   ├── 01-mesyuarat-penuh.wav/.m4a   9:39, 50 giliran, 8 pembicara
│   ├── 02-keratan-ujian.wav/.m4a     1:34, migrasi/UAT/jadual
│   └── 03-mesyuarat-bising.wav       9:39, versi penuh + hingar dan hum 50 Hz
├── transkrip/
│   ├── 01-transkrip-penuh.md         transkrip ber-timestamp (ground truth)
│   └── 02-transkrip-keratan.md
├── jangkaan/
│   ├── 01-minit-dijangka.md          minit sepatutnya
│   ├── 02-skop-keperluan-dijangka.md KF/KBN/andaian sepatutnya
│   └── 03-medan-dijangka.json        struktur untuk skor automatik
├── skrip/
│   ├── skrip-mesyuarat.md            teks sumber
│   └── jana_audio.py                 penjana (say + afconvert + wave)
└── README.md
```

## Senario

**Mesyuarat Keperluan Sistem Pengurusan Aduan Awam (SiPAA)** — Majlis Perbandaran Seri Mutiara bersama vendor, 8 pembicara. Mengandungi perkara yang biasa merosakkan penjanaan minit:

- keputusan yang dibuat *semasa* perbincangan, bukan hanya di penghujung;
- cadangan yang **ditolak** (WhatsApp, aplikasi mudah alih) — model tidak patut merekodnya sebagai keputusan;
- istilah teknikal bercampur Inggeris (SSO, API, SLA, UAT, RBAC, go-live, load test);
- nombor yang mudah tersalah dengar (1,200 aduan, 500 pengguna, 99.5%, 40 GB);
- tarikh relatif ("sebelum cuti", "minggu ini") yang perlu ditukar kepada tarikh sebenar;
- pembicara yang bertindih pendapat dan satu keputusan yang mengubah jadual.

## Cara uji

1. `npm run dev` dalam projek, buka `http://localhost:5173`.
2. Isi butiran mesyuarat ikut `metadata_borang` dalam `03-medan-dijangka.json`.
3. Muat naik `audio/01-mesyuarat-penuh.m4a` (atau `.wav`).
4. Jalankan dua kali: **On-device (Whisper)** dan **Ketepatan Tinggi (OpenCode)**.
5. Jana Minit, kemudian Draf Skop Keperluan.
6. Bandingkan dengan fail dalam `jangkaan/`.

Ujian tambahan: `02-keratan-ujian` untuk masa pemprosesan pendek, `03-mesyuarat-bising` untuk ketahanan hingar.

## Cara skor

| Metrik | Sasaran | Cara kira |
|---|---|---|
| WER transkrip | ≤ 15% on-device, ≤ 8% OpenCode | Banding dengan `transkrip/01-transkrip-penuh.md` |
| Recall keputusan | 8/8 | Semak D1–D8 dalam JSON |
| Ketepatan keputusan | tiada rekaan | Cadangan yang ditolak tidak boleh muncul sebagai keputusan |
| Tindakan lengkap | ≥ 5/6 ada pemilik + tarikh | Jadual tindakan vs A1–A6 |
| Liputan keperluan | ≥ 10/15 KF, ≥ 5/7 KBN | Senarai dalam JSON |
| Disiplin metadata | tiada rekaan | Medan tiada dalam audio mesti ditanda tidak diketahui |

## Had yang perlu diambil kira

- Audio ialah **TTS**, bukan rakaman manusia: sebutan terlalu jelas, tiada loghat, tiada pertindihan suara, tiada bunyi persekitaran (kecuali fail 03). Skor di sini ialah siling, bukan prestasi dunia sebenar.
- Hanya dua suara tersedia pada macOS ini (**Amira** dan **Damayanti**), dibezakan melalui kadar sebutan. Pemisahan pembicara akan lebih sukar daripada rakaman sebenar.
- Tarikh, lokasi dan organisasi **tidak** disebut dalam audio; ia datang daripada borang app.
- Selepas ujian dengan audio sintetik, ulang dengan 2–3 rakaman sebenar (dengan kebenaran) untuk mengukur jurang prestasi.

## Ujian regresi automatik

Harness E2E ada dalam `regression/` dan mengukur WER pada app sebenar:

```bash
npm run test:regression        # keratan, ~1–2 min
npm run test:regression:full   # penuh, ~6 min
```

Butiran, ambang dan had: [`regression/README.md`](regression/README.md).

## Jana semula

```bash
python3 -I skrip/jana_audio.py
```

Giliran yang sudah dijana dalam `.work/` akan digunakan semula; padam folder itu untuk menjana semula sepenuhnya. Semua fail dijana sendiri — tiada isu lesen.
