# Laporan Ujian dan Pembetulan — 30 November 2026

App: `notamesyuarat@0.3.1` · Persekitaran: macOS 26.6.2, Chrome 158, MacBookPro16,1 (Intel)

## 1. Ringkasan

Ujian hujung-ke-hujung dijalankan pada sampel mesyuarat Bahasa Melayu (audio sintetik, 9:39 dan 1:34) untuk mengukur kualiti transkripsi Whisper on-device, kestabilan UI, dan aliran penjanaan minit. Empat isu utama ditemui dan dibetulkan:

| # | Isu | Pembetulan | Kesan |
|---|---|---|---|
| 1 | Kandungan transkrip hilang (~44% panjang) | `return_timestamps: true` dalam `whisper.js` | WER penuh **59.4% → 28.9%** |
| 2 | UI beku / "Page Unresponsive" untuk audio panjang | Inferens dipindahkan ke Web Worker (`asr.worker.js`) | UI lag **berminit → 3–10 ms** |
| 3 | Tiada maklum balas kemajuan transkripsi | Segmen 120 s + laporan peratus dalam worker | Kemajuan 0→20→…→100% |
| 4 | Teks antara muka hanya Bahasa Melayu | i18n BM/EN (`src/lib/i18n.jsx`) + suis | UI dwibahasa penuh |

## 2. Metodologi

- **Ground truth**: transkrip ber-timestamp dijana daripada skrip mesyuarat (`test-samples/transkrip/`).
- **Metrik**: WER (Levenshtein perkataan), nisbah panjang hipotesis/rujukan, recall 3-gram, dan UI lag (masa respons thread utama semasa inferens).
- **Aliran ujian**: app sebenar dimuatkan dalam Chrome, audio dimuat naik, model `base` dipilih, transkripsi dijalankan, hasil dibandingkan secara automatik.
- **Harness**: `test-samples/regression/run-e2e.mjs` (Playwright) + `wer.mjs`.

## 3. Keputusan

### 3.1 Sebelum pembetulan

| Sampel | Model | Masa | WER | Panjang | Recall 3-gram |
|---|---|---|---|---|---|
| Keratan 1:34 | base | 68 s | 51.8% | 67% | 28.3% |
| Penuh 9:39 | base | 433 s | 59.4% | 56% | 25.6% |
| Keratan 1:34 | small | 189 s | 41.1% | 69% | 42.4% |

Fakta kritikal hilang sepenuhnya: tarikh UAT, 500 pengguna, 99.5% uptime, 40 GB, SSO, RBAC.

### 3.2 Selepas pembetulan

| Sampel | Model | Masa | WER | Panjang | Recall 3-gram | UI lag |
|---|---|---|---|---|---|---|
| Keratan 1:34 | base | 80 s | 28.4% | 94.4% | 45.6% | 2–8 ms |
| Penuh 9:39 | base | 405 s | 29.9% | 97.5% | 46.9% | 3–10 ms |

Eksperimen kawalan (pipeline sama, tetapan berbeza) mengesahkan punca:

| Tetapan | WER | Panjang |
|---|---|---|
| `return_timestamps: false` | 50.3% | 68% |
| `return_timestamps: true` | 27.4% | 97% |

### 3.3 Kos kompromi progress

Segmen 60 s memberi WER 31.5%; segmen 120 s memberi 29.9%. Segmen 120 s dipilih untuk mengimbangi ketepatan dan kekerapan kemajuan.

## 4. Perubahan kod

| Fail | Perubahan |
|---|---|
| `src/lib/whisper.js` | `asrOptions()`; PCM 16 kHz dihantar terus; klien worker; segmen 120 s |
| `src/lib/asr.worker.js` | Inferens Whisper dalam Web Worker + kemajuan peratus |
| `src/lib/gateway.js` | Transkripsi melalui gateway sendiri (`/v1/audio/transcriptions`), senarai model, auto-pilih model audio |
| `src/lib/i18n.jsx` | Kamus BM→EN, `t()` dengan interpolasi, locale, provider |
| `src/App.jsx` | Suis BM/EN, status kemajuan, amaran `beforeunload`, UI gateway |
| `src/components/ZikirPanel.jsx` | Tajuk dan makna dwibahasa |
| `src/lib/*.test.js` | Ujian unit untuk Whisper, gateway, i18n |
| `test-samples/` | Sampel audio, transkrip, jangkaan, harness regresi |

## 5. Pengesahan

- `npm test` — **41 ujian lulus** (6 fail ujian).
- `npm run build` — lulus.
- Regresi E2E — lulus untuk keratan dan penuh.
- Pakej tester disahkan: unzip → `npm ci` → `npm run dev` → HTTP 200.

## 6. Had

- Sampel ialah audio **TTS** (sebutan terlalu jelas); skor ini siling, bukan prestasi rakaman manusia.
- WER tidak menormalkan nombor (rujukan mengeja "tiga", hipotesis menulis "3").
- Model `base` masih menghasilkan ~29% WER; untuk minit rasmi, laluan OpenCode/gateway disyorkan.
- Dokumen yang dijana kekal dalam Bahasa Melayu walaupun UI ditukar ke English.

## 7. Cara mengulang ujian

```bash
npm test                     # ujian unit
npm run test:regression      # E2E keratan (~1–2 min)
npm run test:regression:full # E2E penuh (~6–7 min)
```

Butiran: `test-samples/regression/README.md`.
