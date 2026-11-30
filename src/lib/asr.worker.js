/**
 * Worker transkripsi Whisper.
 *
 * Inferens WASM boleh menyekat thread selama beberapa minit. Menjalankannya
 * di sini memastikan UI kekal responsif dan Chrome tidak memaparkan
 * "Page Unresponsive" untuk rakaman panjang.
 */
import { pipeline, env } from '@huggingface/transformers';

env.allowLocalModels = false;

let cache = { key: null, promise: null };

function getASR(modelId, onProgress) {
  if (cache.key !== modelId) {
    cache = {
      key: modelId,
      promise: pipeline('automatic-speech-recognition', modelId, {
        dtype: 'q8',
        progress_callback: (info) => {
          if (info.status === 'progress' && info.file?.includes('.onnx')) {
            onProgress?.(Math.round(info.progress || 0));
          }
        },
      }),
    };
  }
  return cache.promise;
}

// Transformers.js tidak mendedahkan kemajuan per-chunk, jadi audio dipecah
// kepada segmen tetap dan kemajuan dilaporkan selepas setiap segmen.
const SEGMENT_SEC = 120;
const SAMPLE_RATE = 16000;

function splitForProgress(samples, seconds) {
  const len = Math.max(1, Math.round(seconds * SAMPLE_RATE));
  if (samples.length <= len) return [samples];
  const parts = [];
  for (let i = 0; i < samples.length; i += len) {
    parts.push(samples.subarray(i, Math.min(i + len, samples.length)));
  }
  return parts;
}

self.onmessage = async (event) => {
  const { id, type, modelId, samples, options } = event.data;
  try {
    const asr = await getASR(modelId, (percent) =>
      self.postMessage({ id, type: 'progress', phase: 'download', percent })
    );
    if (type === 'load') {
      self.postMessage({ id, type: 'ready' });
      return;
    }

    const parts = splitForProgress(samples, SEGMENT_SEC);
    const texts = [];
    for (let i = 0; i < parts.length; i++) {
      const out = await asr(parts[i], options);
      if (out.text) texts.push(out.text);
      self.postMessage({
        id,
        type: 'progress',
        phase: 'transcribe',
        percent: Math.round(((i + 1) / parts.length) * 100),
      });
    }
    self.postMessage({ id, type: 'result', text: texts.join(' ') });
  } catch (err) {
    self.postMessage({ id, type: 'error', message: String(err?.message || err) });
  }
};
