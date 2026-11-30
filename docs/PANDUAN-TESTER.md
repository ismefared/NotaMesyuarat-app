# Panduan Tester — NotaMesyuarat

App: `notamesyuarat@0.3.1`

Panduan ini untuk tester yang menjalankan app dari sumber pada mesin sendiri.

---

## 1. Keperluan

| Item | Keperluan |
|---|---|
| Node.js | **20 LTS** atau lebih baharu — https://nodejs.org |
| Pelayar | **Chrome** atau **Edge** (disyorkan) |
| Ruang cakera | ~700 MB (dependensi + model dalam cache pelayar) |
| Internet | Untuk `npm install` dan muat turun model Whisper kali pertama |
| Mikrofon | Hanya untuk mod rakaman |

Semak: `node -v` (perlu `v20.x` atau lebih baru).

---

## 2. Pemasangan dan menjalankan

**macOS / Linux (Terminal):**
```bash
cd NotaMesyuarat-app
npm install
npm run dev
```

**Windows (PowerShell):**
```powershell
cd NotaMesyuarat-app
npm install
npm run dev
```

Buka **http://localhost:5173**. Hentikan dengan `Ctrl+C`.

Jika port 5173 digunakan: `npm run dev -- --port 5174`.

---

## 3. Larian pertama

1. Pergi ke langkah **Transkrip** → **On-device**.
2. Model lalai **Base (~80 MB)** dimuat turun pada transkripsi pertama.
3. Status menunjukkan peratus muat turun, kemudian peratus transkripsi.
4. Larian seterusnya menggunakan cache pelayar.

Audio 9:39 dengan Base mengambil ~5–7 minit pada CPU. UI sepatutnya kekal responsif.

---

## 4. Senario ujian

### T1 — Keratan (~1–2 min)
1. **Muat naik fail** → `test-samples/audio/02-keratan-ujian.m4a`
2. **Transkrip** → On-device → Base → **Jana transkrip**
3. Bandingkan dengan `test-samples/transkrip/02-transkrip-keratan.md`
4. **Teruskan ke nota** → **Jana nota**
5. Bandingkan dengan `test-samples/jangkaan/01-minit-dijangka.md`

### T2 — Mesyuarat penuh (~5–7 min)
Sama seperti T1 dengan `01-mesyuarat-penuh.m4a` dan jangkaan penuh.

### T3 — Antara muka dwibahasa
1. Klik **EN** di penjuru kanan atas.
2. Semua label dan mesej bertukar ke English.
3. Klik **BM** untuk kembali.
4. Dokumen yang dijana kekal dalam Bahasa Melayu.

### T4 — Audio panjang
Semasa transkripsi penuh, bar kemajuan menunjukkan 0 → 20 → 40 … dan tab tidak beku.

### T5 — Mod lain (pilihan)
- **OpenCode**: perlu API key; audio dihantar ke pelayan luar.
- **Gateway sendiri**: URL gateway + kunci `sk-...`, **Muat senarai model**, pilih model audio.
- **Rakaman**: benarkan mikrofon, rakam 10–20 saat, transkripsi.

---

## 5. Jangkaan

| Perkara | Jangkaan |
|---|---|
| WER (sampel TTS, Base) | ~28–30% |
| Panjang transkrip | ≥ 90% berbanding rujukan |
| Keputusan | 8/8 dapat dikesan |
| Tindakan | 6/6 dengan pemilik dan tarikh |
| Masa | Keratan ~1–2 min; penuh ~5–7 min |

Angka ini daripada audio sintetik; rakaman manusia lebih sukar.

---

## 6. Penyelesaian masalah

| Masalah | Penyelesaian |
|---|---|
| `EADDRINUSE` | `npm run dev -- --port 5174` |
| `npm install` gagal | Pastikan Node 20+; `npm cache clean --force`; cuba lagi |
| `command not found: npm` | Node belum dipasang / buka semula terminal |
| Model tidak dimuat turun | Perlu akses `huggingface.co` dan `cdn.jsdelivr.net` |
| "Page Unresponsive" | Tunggu atau klik **Wait**; laporkan jika berulang |
| Mikrofon gagal | Benarkan kebenaran mikrofon; guna `localhost` |
| Hasil pelik | `Ctrl+Shift+R` atau kosongkan cache pelayar |

---

## 7. Apa yang perlu dilaporkan

1. OS + versi pelayar, `node -v`.
2. Sampel & model; mod transkripsi.
3. Masa transkripsi dan mesej ralat.
4. Tangkapan skrin isu UI.
5. Ralat konsol: `F12` → Console.

---

## 8. Privasi

- **On-device**: audio tidak dihantar keluar.
- **OpenCode / gateway**: audio dihantar ke pelayan luar yang dipilih.

---

## English quick guide

1. Install **Node.js 20 LTS**; open a terminal in the project folder.
2. Run `npm install`, then `npm run dev`; open **http://localhost:5173**.
3. Upload `test-samples/audio/02-keratan-ujian.m4a`; use **On-device / Base**.
4. Compare with `test-samples/transkrip/` and `test-samples/jangkaan/`.
5. Switch **BM/EN** in the top-right; generated documents remain Malay.
6. Report OS, browser, sample, model, duration, and console errors.

Expected: ~28–30% WER on the synthetic sample; ~1–2 min for the clip and ~5–7 min for the full recording on CPU.
