/**
 * Transkripsi suara-ke-teks secara on-device menggunakan Whisper
 * (transformers.js / ONNX Runtime Web). Model dimuat turun sekali
 * dan disimpan dalam cache pelayar.
 *
 * Pilihan bahasa: 'auto' (deteksi) atau kod ISO ('ms', 'en', dll).
 * Untuk Bahasa Melayu, paksaan 'ms' + prompt anti-hallucination
 * membantu mengelakkan gelung pengulangan (loop) pada model kecil.
 */
import { pipeline, env } from '@huggingface/transformers';
import { decodeMono, enhanceSamples, splitSamples } from './audioTools';

env.allowLocalModels = false;

export const MODELS = {
  tiny: {
    id: 'onnx-community/whisper-tiny',
    label: 'Tiny — paling pantas (~50MB), ketepatan asas',
  },
  base: {
    id: 'onnx-community/whisper-base',
    label: 'Base — seimbang (~80MB), disyorkan',
  },
  small: {
    id: 'onnx-community/whisper-small',
    label: 'Small — paling tepat (~250MB), lebih lambat',
  },
};

export const LANGUAGES = [
  { id: 'auto', label: 'Auto — kesan automatik' },
  { id: 'ms', label: 'Bahasa Melayu' },
  { id: 'en', label: 'English' },
  { id: 'id', label: 'Bahasa Indonesia' },
  { id: 'zh', label: '中文 Mandarin' },
  { id: 'ta', label: 'தமிழ் Tamil' },
];

const DEFAULT_MODEL = 'base';

// Prompt pemula untuk memandu dekoder — menyatakan konteks
// dan mengelakkan hasil seperti "[Speaking in foreign language]".
const INITIAL_PROMPTS = {
  ms: 'Ini adalah mesyuarat dalam Bahasa Melayu. Sila transkrip dengan tepat tanpa mengulang ayat.',
  en: 'This is a meeting in English. Transcribe accurately without repeating sentences.',
  id: 'Ini adalah rapat dalam Bahasa Indonesia. Transkrip dengan tepat tanpa mengulang kalimat.',
  zh: 'This is a meeting in Mandarin Chinese. Transcribe accurately.',
  ta: 'This is a meeting in Tamil. Transcribe accurately.',
};

let asrCache = { key: null, promise: null };

function getASR(modelKey, onProgress) {
  const modelId = MODELS[modelKey]?.id || MODELS[DEFAULT_MODEL].id;
  if (asrCache.key !== modelId) {
    asrCache = {
      key: modelId,
      promise: pipeline('automatic-speech-recognition', modelId, {
        dtype: 'q8',
        progress_callback: (info) => {
          if (info.status === 'progress' && info.file?.includes('.onnx')) {
            onProgress?.({
              file: info.file,
              percent: Math.round(info.progress || 0),
            });
          }
        },
      }),
    };
  }
  return asrCache.promise;
}

function modelIdOf(modelKey) {
  return MODELS[modelKey]?.id || MODELS[DEFAULT_MODEL].id;
}

/** Pilihan ASR dikongsi oleh main thread dan worker. */
export function asrOptions(language) {
  const options = {
    task: 'transcribe',
    chunk_length_s: 30,
    stride_length_s: 5,
    // Wajib true bersama chunking: tanpanya penyahkod tidak dapat
    // menyelaraskan semula selepas setiap tetingkap dan menggabungkan
    // ~25 saat pertuturan, menjatuhkan kandungan transkrip.
    return_timestamps: true,
  };
  // 'auto' — biarkan Whisper mengesan bahasa. Selain itu, paksa kod.
  if (language && language !== 'auto') {
    options.language = language;
    const prompt = INITIAL_PROMPTS[language];
    if (prompt) options.prompt = prompt;
  }
  return options;
}

// ---- Klien worker -------------------------------------------------------
// Inferens dijalankan dalam worker supaya thread UI tidak tersekat.
let worker = null;
let workerReady = false;
let seq = 0;
const pending = new Map();

function workerSupported() {
  return typeof Worker !== 'undefined';
}

function getWorker() {
  if (worker) return worker;
  worker = new Worker(new URL('./asr.worker.js', import.meta.url), { type: 'module' });
  worker.onmessage = (event) => {
    const { id, type } = event.data;
    const job = pending.get(id);
    if (!job) return;
    if (type === 'progress') {
      job.onProgress?.({ percent: event.data.percent, phase: event.data.phase });
      return;
    }
    pending.delete(id);
    if (type === 'ready') {
      workerReady = true;
      job.resolve();
    } else if (type === 'result') {
      job.resolve(event.data.text || '');
    } else if (type === 'error') {
      job.reject(new Error(event.data.message || 'ransangan worker gagal'));
    }
  };
  worker.onerror = (err) => {
    for (const job of pending.values()) {
      job.reject(new Error(err.message || 'worker transkripsi gagal dimuatkan'));
    }
    pending.clear();
    worker?.terminate();
    worker = null;
    workerReady = false;
  };
  return worker;
}

function callWorker(message, onProgress) {
  return new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, { resolve, reject, onProgress });
    getWorker().postMessage({ id, ...message });
  });
}

export function loadASR(onProgress, modelKey = DEFAULT_MODEL) {
  if (workerSupported()) {
    return callWorker({ type: 'load', modelId: modelIdOf(modelKey) }, (p) =>
      onProgress?.({ percent: p.percent })
    );
  }
  return getASR(modelKey, onProgress);
}

export function isModelReady() {
  return workerReady || asrCache.promise !== null;
}

/**
 * Bersihkan hasil transkrip daripada artefak hallucination Whisper:
 * - Pengulangan frasa berturutan ("that's, that's, that's, ...")
 * - Penanda seperti "[Speaking in foreign language]", "[Inaudible]"
 * - Baris duplikasi penuh
 */
function cleanTranscript(text) {
  let out = text;

  // Buang penanda artefak umum Whisper (dengan atau tanpa ruang dalam kurungan)
  out = out.replace(/\s*\[[^\]]*\]\s*/gi, ' ');

  // Buang pengulangan frasa 3+ kali berturutan, dengan pemisah koma/ruang.
  // Ulang sehingga stabil untuk menangkap rantaian panjang.
  const repetisi = /([^,.!?\n]{2,60}?)([,\s]+)\1(\2\1)+/gi;
  let sebelum;
  do {
    sebelum = out;
    out = out.replace(repetisi, '$1');
  } while (out !== sebelum);

  // Buang baris yang sama berturut-turut
  const lines = out.split('\n');
  const deduped = [];
  for (const line of lines) {
    const prev = deduped[deduped.length - 1];
    if (!prev || prev.trim() !== line.trim()) deduped.push(line);
  }
  out = deduped.join('\n');

  // Rapatkan koma/ruang berkembar dan koma sebelum titik
  out = out.replace(/([,\s])\1+/g, '$1').replace(/,+\s*\./g, '.').trim();
  return out;
}

/**
 * Transkripsi pintar:
 * - Audio panjang (> thresholdSec) dipecah automatik kepada segmen dan
 *   ditranskripsi berurutan — mengurangkan beban memori dan masa per larian.
 * - `enhance` mengaktifkan tapisan bising ringan + normalisasi sebelum ASR.
 * - onProgress({ phase, part, total }) untuk status UI.
 */
export async function transcribeFlexible(
  blob,
  modelKey = DEFAULT_MODEL,
  language = 'auto',
  { enhance = false, thresholdSec = 900, segmentSec = 600, onProgress } = {}
) {
  const { samples, sampleRate, duration } = await decodeMono(blob);
  let data = samples;
  if (enhance) {
    onProgress?.({ phase: 'enhance' });
    data = enhanceSamples(samples, sampleRate);
  }

  if (!Number.isFinite(duration) || duration <= thresholdSec) {
    return transcribe(data, modelKey, language, ({ percent }) =>
      onProgress?.({ phase: 'percent', percent })
    );
  }

  const parts = splitSamples(data, sampleRate, segmentSec);
  const results = [];
  for (let i = 0; i < parts.length; i++) {
    onProgress?.({ phase: 'segment', part: i + 1, total: parts.length });
    // Beri peluang UI dikemas kini antara segmen.
    await new Promise((resolve) => setTimeout(resolve, 0));
    const text = await transcribe(parts[i], modelKey, language, ({ percent }) => {
      const keseluruhan = ((i + percent / 100) / parts.length) * 100;
      onProgress?.({ phase: 'percent', percent: Math.round(keseluruhan) });
    });
    if (text) results.push(text);
  }
  return results.join('\n\n');
}

/**
 * Terima Blob (dinyahkod dahulu) atau PCM Float32 16 kHz sedia guna.
 * Inferens berjalan dalam worker apabila tersedia supaya UI tidak beku.
 */
export async function transcribe(audio, modelKey = DEFAULT_MODEL, language = 'auto', onProgress) {
  const samples = audio instanceof Float32Array ? audio : (await decodeMono(audio)).samples;
  const options = asrOptions(language);
  const raw = workerSupported()
    ? await callWorker(
        { type: 'transcribe', modelId: modelIdOf(modelKey), samples, options },
        onProgress
      )
    : await inlineTranscribe(samples, modelKey, options);
  return cleanTranscript((raw || '').trim());
}

async function inlineTranscribe(samples, modelKey, options) {
  const asr = await getASR(modelKey);
  const out = await asr(samples, options);
  return out.text || '';
}
