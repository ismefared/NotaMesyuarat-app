/**
 * Dwibahasa antara muka: Bahasa Melayu (lalai) dan English.
 *
 * Teks Melayu digunakan sebagai kunci. Terjemahan yang tiada akan kekal
 * dalam Bahasa Melayu — UI tidak akan pecah jika ada rentetan tertinggal.
 * Kandungan dokumen (minit/skop) kekal dalam Bahasa Melayu.
 */
import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE = 'notamesyuarat:ui-lang';

export const UI_LANGS = [
  { id: 'ms', label: 'BM' },
  { id: 'en', label: 'EN' },
];

const EN = {
  // header & tema
  'Rakaman, transkrip dan minit mesyuarat — semuanya dalam satu ruang kerja.':
    'Recording, transcripts and meeting minutes — all in one workspace.',
  'Tetapan awan': 'Cloud settings',
  Tema: 'Theme',
  Sistem: 'System',
  Cerah: 'Light',
  Gelap: 'Dark',
  'Bahasa antara muka': 'Interface language',

  // langkah
  Audio: 'Audio',
  'Rakam atau muat naik audio': 'Record or upload audio',
  Transkrip: 'Transcript',
  'Tukar audio kepada teks': 'Audio to text',
  Nota: 'Notes',
  'Jana minit mesyuarat': 'Make minutes',
  'Inspirasi Rohani': 'Spiritual Inspiration',
  'Aku memohon keampunan Allah': 'I seek Allah’s forgiveness',
  'Maha Suci Allah': 'Glory be to Allah',
  'Segala puji bagi Allah': 'All praise is due to Allah',
  'Allah Maha Besar': 'Allah is the Greatest',
  'Tiada tuhan selain Allah': 'There is no god but Allah',
  'Maha Suci Allah dan segala puji bagi-Nya': 'Glory be to Allah and praise be to Him',
  'Tiada daya kekuatan melainkan dengan Allah': 'There is no power or strength except with Allah',
  'Langkah kerja': 'Work steps',

  // butiran
  'Butiran mesyuarat': 'Meeting details',
  'Lengkapkan maklumat asas mesyuarat (pilihan)': 'Fill in basic meeting details (optional)',
  'Tajuk mesyuarat': 'Meeting title',
  'Contoh: Mesyuarat Pengurusan Mingguan': 'e.g. Weekly Management Meeting',
  Tarikh: 'Date',
  Bahasa: 'Language',
  Lokasi: 'Location',
  'Contoh: Bilik Mesyuarat A / Zoom': 'e.g. Meeting Room A / Zoom',
  Organisasi: 'Organisation',
  'Contoh: Jabatan IT': 'e.g. IT Department',
  'Ahli mesyuarat': 'Meeting attendees',
  'Satu nama setiap baris, atau pisahkan dengan koma': 'One name per line, or separate with commas',

  // input
  'Kaedah input': 'Input method',
  Rakam: 'Record',
  'Rakam terus dari mikrofon': 'Record from microphone',
  'Muat naik fail': 'Upload file',
  'Audio atau video fail': 'Audio or video file',
  'Import awan': 'Cloud import',
  'Google Drive, WebDAV': 'Google Drive, WebDAV',
  'Mikrofon lalai': 'Default microphone',
  'Pilih mikrofon': 'Choose microphone',
  'Mula rakaman': 'Start recording',
  'Henti rakaman': 'Stop recording',
  'Rakaman selesai.': 'Recording complete.',
  'Sedang merakam...': 'Recording...',
  'Sedia untuk merakam?': 'Ready to record?',
  'Tekan butang untuk berhenti.': 'Press the button to stop.',
  'Pastikan mikrofon anda aktif.': 'Make sure your microphone is active.',
  'Mikrofon sedia': 'Microphone ready',
  'Mikrofon tidak dijumpai': 'Microphone not found',
  'Mikrofon belum diaktifkan': 'Microphone not enabled yet',
  'Seret & lepas fail audio di sini': 'Drag & drop an audio file here',
  Pilih: 'Select',
  'mp3, m4a, wav, webm, ogg, mov, mp4. Termasuk rakaman Zoom, Meet, atau video iPhone.':
    'mp3, m4a, wav, webm, ogg, mov, mp4. Includes Zoom, Meet recordings, or iPhone video.',
  'Format fail tidak disokong. Sila guna fail audio (mp3, m4a, wav, webm, ogg).':
    'Unsupported file format. Use an audio file (mp3, m4a, wav, webm, ogg).',
  'Tidak dapat mengakses mikrofon. Sila benarkan kebenaran mic.':
    'Cannot access the microphone. Please allow microphone permission.',
  'Fail "{name}" sedia untuk ditranskripsi.': 'File "{name}" is ready to transcribe.',

  // awan
  'Buka Tetapan Awan': 'Open Cloud Settings',
  'Segar semula': 'Refresh',
  'Buka folder awan': 'Open cloud folder',
  Tetapan: 'Settings',
  'Melakukan operasi awan...': 'Performing cloud operation...',
  'Tiada fail audio dalam folder awan ini.': 'No audio files in this cloud folder.',
  'Gagal senarai fail: {msg}': 'Could not list files: {msg}',
  'Memuat turun {name}... {percent}%': 'Downloading {name}... {percent}%',
  'Muat turun gagal: {msg}': 'Download failed: {msg}',
  'Gagal membuka folder: {msg}': 'Could not open folder: {msg}',
  'Sambungan berjaya dan tetapan disimpan.': 'Connection successful and settings saved.',
  'Tetapan awan disimpan': 'Cloud settings saved',
  'Sambungan gagal: {msg}': 'Connection failed: {msg}',
  '"{name}" dimuat naik ke awan': '"{name}" uploaded to the cloud',
  'Auto-upload awan gagal: {msg}': 'Cloud auto-upload failed: {msg}',
  Folder: 'Folder',
  'Tetapan Awan': 'Cloud Settings',
  'Jenis awan': 'Cloud type',
  'Google OAuth Client ID': 'Google OAuth Client ID',
  'URL pelayan WebDAV': 'WebDAV server URL',
  'Nama pengguna': 'Username',
  'Kata laluan': 'Password',
  'Auto-upload audio ke awan selepas rakam atau muat naik':
    'Auto-upload audio to the cloud after recording or uploading',
  'Cari keseluruhan Drive (termasuk fail di luar folder app)':
    'Search the whole Drive (including files outside the app folder)',
  'Fail disimpan dalam folder "notamesyuarat" di Google Drive anda.':
    'Files are stored in the "notamesyuarat" folder in your Google Drive.',
  'Kredensial disimpan dalam pelayar anda sahaja. Sesuai dengan Nextcloud, ownCloud, atau mana-mana pelayan WebDAV.':
    'Credentials are stored only in your browser. Works with Nextcloud, ownCloud, or any WebDAV server.',
  'Menguji...': 'Testing...',
  'Uji sambungan & simpan': 'Test connection & save',
  Tutup: 'Close',
  'Cipta di Google Cloud Console: aktifkan Google Drive API, cipta OAuth Client ID (Web application), dan tambah origin ini ({origin}) pada Authorized JavaScript origins.':
    'Create it in Google Cloud Console: enable the Google Drive API, create an OAuth Client ID (Web application), and add this origin ({origin}) to Authorized JavaScript origins.',

  // transkripsi
  'Enjin transkripsi': 'Transcription engine',
  'On-device': 'On-device',
  'Berjalan dalam pelayar': 'Runs in your browser',
  OpenCode: 'OpenCode',
  'Ketepatan tinggi (Gemini)': 'High accuracy (Gemini)',
  Model: 'Model',
  'Tiny — paling pantas (~50MB), ketepatan asas': 'Tiny — fastest (~50MB), basic accuracy',
  'Base — seimbang (~80MB), disyorkan': 'Base — balanced (~80MB), recommended',
  'Small — paling tepat (~250MB), lebih lambat': 'Small — most accurate (~250MB), slower',
  'Auto — kesan automatik': 'Auto — detect',
  'Bahasa Melayu': 'Malay',
  English: 'English',
  'Bahasa Indonesia': 'Indonesian',
  'Audio tidak dihantar ke mana-mana. Bahasa dipilih dalam Butiran mesyuarat.':
    'Audio is never uploaded. Language is chosen in Meeting details.',
  'OpenCode API key': 'OpenCode API key',
  'Tampal API key anda di sini': 'Paste your API key here',
  'Kenal pasti pembicara (Pembicara 1, Pembicara 2, ...)':
    'Identify speakers (Speaker 1, Speaker 2, ...)',
  'Kunci disimpan dalam pelayar anda sahaja. Transkripsi melalui Gemini Flash Lite.':
    'The key is stored only in your browser. Transcription uses Gemini Flash Lite.',
  'Guna gateway sendiri (/v1/audio/transcriptions)': 'Use my own gateway (/v1/audio/transcriptions)',
  'URL gateway': 'Gateway URL',
  'Model audio': 'Audio model',
  'Muat senarai model': 'Load model list',
  'Memuat...': 'Loading...',
  '{n} model ditemui — dipilih: {model}.': '{n} models found — selected: {model}.',
  '{n} model ditemui (tiada model audio dikesan).': '{n} models found (no audio model detected).',
  'Tiada model ditemui.': 'No models found.',
  'Audio dihantar ke gateway ini. Model audio diperlukan — model teks seperti DeepSeek/GLM tidak boleh transkripsi. Label pembicara tidak disokong.':
    'Audio is sent to this gateway. An audio model is required — text models such as DeepSeek/GLM cannot transcribe. Speaker labels are not supported.',
  'Memuat turun model (sekali sahaja)...': 'Downloading model (one time)...',
  'Memuatkan model transkripsi...': 'Loading transcription model...',
  'Memuat model...': 'Loading model...',
  'Mentranskripsi...': 'Transcribing...',
  'Mentranskripsi... {percent}%': 'Transcribing... {percent}%',
  'Mentranskripsi melalui OpenCode (Gemini)...': 'Transcribing via OpenCode (Gemini)...',
  'Mentranskripsi melalui gateway...': 'Transcribing via gateway...',
  'Menambah baik audio...': 'Enhancing audio...',
  'Mentranskripsi bahagian {part}/{total}...': 'Transcribing part {part}/{total}...',
  'Mentranskripsi rakaman... (audio panjang, mungkin mengambil beberapa minit)':
    'Transcribing recording... (long audio, this may take several minutes)',
  'Mentranskripsi rakaman...': 'Transcribing recording...',
  'Menyediakan audio...': 'Preparing audio...',
  'Sila masukkan OpenCode API key terlebih dahulu.': 'Please enter your OpenCode API key first.',
  'Transkrip siap.': 'Transcript ready.',
  'Tiada suara dikesan dalam rakaman.': 'No speech detected in the recording.',
  'Transkripsi gagal: {msg}': 'Transcription failed: {msg}',
  'Transkripsi gagal. Sila cuba lagi.': 'Transcription failed. Please try again.',
  'Audio panjang ({min} min) — transkripsi akan dipecahkan kepada {parts} bahagian secara automatik untuk mengurangkan penggunaan memori.':
    'Long audio ({min} min) — transcription will be split into {parts} parts automatically to reduce memory use.',
  'Audio disimpan bersama mesyuarat ini — buka langkah Transkrip untuk main semula.':
    'Audio is saved with this meeting — open the Transcript step to play it.',
  'Jana transkrip': 'Generate transcript',
  'Eksport transkrip': 'Export transcript',
  'Transkrip akan muncul di sini. Anda boleh edit terus.':
    'The transcript will appear here. You can edit it directly.',
  'Teruskan ke nota': 'Continue to notes',
  'Transkrip dimuat turun': 'Transcript downloaded',
  'Buka transkrip': 'Open transcript',

  // nota
  'Jenis nota': 'Note type',
  'Minit mesyuarat': 'Meeting minutes',
  'Rumasan, keputusan, tindakan': 'Summary, decisions, actions',
  'Skop keperluan': 'Requirements scope',
  'Draf keperluan projek': 'Project requirements draft',
  'Jana dengan AI OpenCode': 'Generate with OpenCode AI',
  'Model AI': 'AI model',
  'GLM 5.3 Flash — PERCUMA (disyorkan)': 'GLM 5.3 Flash — FREE (recommended)',
  'DeepSeek V4.1 Flash — PERCUMA': 'DeepSeek V4.1 Flash — FREE',
  'Gemini 3.5 Flash Lite — murah': 'Gemini 3.5 Flash Lite — low cost',
  'GPT 5.4 Nano — murah': 'GPT 5.4 Nano — low cost',
  'Menjana nota...': 'Generating notes...',
  'Jana nota': 'Generate notes',
  'Nota akan dijana di sini berdasarkan transkrip.':
    'Notes will be generated here from the transcript.',
  'Menjana nota melalui OpenCode ({model})...': 'Generating notes via OpenCode ({model})...',
  'AI OpenCode gagal: {msg}. Guna kaedah pantas.': 'OpenCode AI failed: {msg}. Using the fast method.',
  'API key OpenCode tiada, guna kaedah pantas.': 'OpenCode API key missing; using the fast method.',
  Simpan: 'Save',
  PDF: 'PDF',
  Word: 'Word',
  Markdown: 'Markdown',
  Salin: 'Copy',
  'Nota disalin': 'Notes copied',
  'Nota disimpan, tetapi audio gagal disimpan (storan penuh?).':
    'Notes saved, but audio could not be saved (storage full?).',
  'Mesyuarat disimpan': 'Meeting saved',
  'Mesyuarat dikemas kini': 'Meeting updated',
  'Gagal menyimpan: {msg}': 'Save failed: {msg}',
  'ruang storan tidak mencukupi': 'not enough storage space',
  'PDF dimuat turun': 'PDF downloaded',
  'Fail Word dimuat turun': 'Word file downloaded',
  'Fail Markdown dimuat turun': 'Markdown file downloaded',
  'Mesyuarat dipadam': 'Meeting deleted',
  'Dibuka daripada simpanan.': 'Opened from saved meetings.',

  // senarai mesyuarat
  'Mesyuarat terkini': 'Recent meetings',
  'Belum ada mesyuarat disimpan. Jana nota, kemudian tekan Simpan untuk melihatnya di sini.':
    'No saved meetings yet. Generate notes, then press Save to see them here.',
  'Tanpa tajuk': 'Untitled',
  'Tindakan mesyuarat': 'Meeting actions',
  Buka: 'Open',
  Padam: 'Delete',
  Draf: 'Draft',
  Selesai: 'Done',

  // kualiti audio & butiran
  'Butiran ini akan disertakan dalam minit mesyuarat atau nota yang dijana. Kosongkan jika tidak perlu.':
    'These details will be included in the generated minutes or notes. Leave blank if not needed.',
  'Pilih fail': 'Choose file',
  'Teruskan ke transkrip': 'Continue to transcript',
  'Awan Google Drive belum dikonfigurasi. Buka Tetapan Awan untuk tampal OAuth Client ID anda.':
    'Google Drive is not configured. Open Cloud Settings to paste your OAuth Client ID.',
  'Awan belum dikonfigurasi. Buka Tetapan Awan untuk masukkan URL pelayan WebDAV anda (contoh: Nextcloud).':
    'Cloud is not configured. Open Cloud Settings to enter your WebDAV server URL (e.g. Nextcloud).',
  Baik: 'Good',
  Sederhana: 'Fair',
  Lemah: 'Poor',
  'Kualiti audio:': 'Audio quality:',
  'SNR ~{snr} dB · aras {rms} dBFS · senyap {silence}%':
    'SNR ~{snr} dB · level {rms} dBFS · silence {silence}%',
  'Tingkatkan audio sebelum transkripsi (tapisan bising ringan + normalisasi)':
    'Enhance audio before transcription (light noise filter + normalisation)',
  'Volume rendah — dekatkan mikrofon atau aktifkan "Tingkatkan audio".':
    'Low volume — move closer to the microphone or enable "Enhance audio".',
  'Bunyi latar tinggi berbanding suara — cuba mikrofon lebih dekat atau model Small.':
    'High background noise — try a closer microphone or the Small model.',
  'Audio terpotong (clipping) — kurangkan gain semasa merakam.':
    'Audio is clipping — lower the gain while recording.',
  'Banyak bahagian senyap — pastikan mikrofon menangkap suara.':
    'Many silent sections — make sure the microphone picks up speech.',
  'Kualiti audio baik untuk transkripsi.': 'Audio quality is good for transcription.',
  'Audio terlalu pendek untuk dinilai.': 'Audio is too short to assess.',

  // ralat gateway
  'URL gateway belum diisi.': 'Gateway URL is missing.',
  'URL itu halaman UI. Masukkan akar API, cth. https://llm.netbytesec.com':
    'That is a UI page. Enter the API root instead, e.g. https://llm.netbytesec.com',
  'URL gateway mesti bermula dengan https://': 'Gateway URL must start with https://',
  'Kunci API gateway belum diisi.': 'Gateway API key is missing.',
  'Pilih model audio gateway dahulu.': 'Choose a gateway audio model first.',
  'Gateway tidak memulangkan teks transkrip.': 'Gateway did not return transcript text.',
  'Gateway mengambil masa melebihi 15 minit.': 'Gateway took longer than 15 minutes.',
  '{msg} — model mungkin tidak menyokong audio; pilih model lain.':
    '{msg} — the model may not support audio; choose another model.',

  // proses
  'Model/Audio': 'Model/Audio',
  Transkripsi: 'Transcription',
  Siap: 'Done',
  'Baca transkrip': 'Read transcript',
  'Menjana nota': 'Generating notes',
};

let currentLang = 'ms';

export function getStoredUiLang() {
  try {
    return localStorage.getItem(STORAGE) === 'en' ? 'en' : 'ms';
  } catch {
    return 'ms';
  }
}

export function setCurrentLang(lang) {
  currentLang = lang === 'en' ? 'en' : 'ms';
}

export function getUiLang() {
  return currentLang;
}

export function uiLocale() {
  return currentLang === 'en' ? 'en-GB' : 'ms-MY';
}

/** Terjemah teks Melayu; sokong pengganti {nama}. */
export function t(text, vars) {
  let out = currentLang === 'en' ? EN[text] || text : text;
  if (vars) {
    out = out.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? `{${k}}`));
  }
  return out;
}

const Ctx = createContext({ lang: 'ms', setLang: () => {} });

export function UiLangProvider({ children }) {
  const [lang, setLang] = useState(getStoredUiLang);
  setCurrentLang(lang);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE, lang);
    } catch {
      /* storan tidak tersedia */
    }
  }, [lang]);

  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export function useUiLang() {
  return useContext(Ctx);
}
