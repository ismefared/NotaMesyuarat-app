# Ujian Regresi Transkripsi

Menjalankan app sebenar dalam Chrome, memuat naik sampel audio, mentranskripsi dengan Whisper on-device, kemudian mengira WER terhadap transkrip rujukan. Gagal (kod keluar 1) jika metrik melebihi ambang.

## Jalankan

```bash
npm run test:regression        # keratan 1:34, model base (~1–2 min)
npm run test:regression:full   # mesyuarat penuh 9:39 (~6 min)
node test-samples/regression/run-e2e.mjs --model small --headed
```

Pilihan: `--sample=clip|full`, `--model=tiny|base|small`, `--headed`, `--keep-server`, `--port=N`.

## Prasyarat

- **Google Chrome** dipasang (skrip guna `channel: 'chrome'`; fallback kepada Chromium Playwright jika ada).
- Larian pertama memuat turun model (base ~80 MB, small ~250 MB) ke `.profile/`. Larian seterusnya menggunakan cache.
- Skrip memulakan Vite sendiri pada port 5175 dan menutupnya selepas selesai.

## Metrik dan ambang

Nilai ambang dalam `config.json`:

| Metrik | Maksud | Ambang lalai |
|---|---|---|
| WER | kadar ralat perkataan (Levenshtein) | ≤ 35% |
| Panjang | perkataan hipotesis / rujukan | ≥ 85% |
| Recall 3-gram | peratus frasa 3-perkataan rujukan yang muncul | ≥ 40% |
| UI lag | masa respons thread utama semasa inferens | ≤ 5000 ms |

Metrik panjang dan recall mengesan **kandungan yang hilang** — masalah sebenar yang ditemui sebelum pembetulan `return_timestamps` (panjang 56%, recall 25%), walaupun WER kelihatan sederhana.

Metrik UI lag mengesan regresi "Page Unresponsive": inferens mesti berjalan dalam worker (`src/lib/asr.worker.js`). Jika transkripsi kembali ke main thread, lag akan naik kepada minit dan ujian gagal.

Ambang boleh diubah per model dalam `config.json` (`thresholds.tiny`, dsb.).

## Output

- `hasil/<sampel>-<model>-<masa>.json` — metrik penuh (termasuk kemajuan % yang dilihat)
- `hasil/<sampel>-<model>-<masa>.txt` — transkrip mentah
- `hasil/terkini-<sampel>-<model>.md` — laporan ringkas
- `hasil/*-kosong.png` — tangkapan skrin jika transkrip gagal

`.profile/` dan `hasil/` diabaikan oleh git.

## Had

- Audio sampel ialah **TTS** (Amira/Damayanti). Skor ini siling, bukan prestasi rakaman manusia.
- WER tidak menormalkan nombor: rujukan mengeja "tiga", hipotesis menulis "3" — ini dikira sebagai ralat.
- Ujian bergantung pada Chrome dan WASM; kelajuan berubah mengikut mesin.
- Ujian ini menguji **pipeline on-device** sahaja, bukan laluan OpenCode.

## Ujian unit pantas

`src/lib/whisper.test.js` (dijalankan oleh `npm test`) mengunci tetapan kritikal `return_timestamps: true`, `chunk_length_s` dan `stride_length_s` tanpa memerlukan pelayar. Jalankan ini dahulu; ujian E2E hanya bila mengubah transkripsi.
