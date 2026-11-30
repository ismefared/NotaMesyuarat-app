/**
 * Transkripsi melalui gateway sendiri (OpenAI-compatible).
 *
 * Guna endpoint `POST {base}/v1/audio/transcriptions` (multipart):
 * lebih kecil daripada audio base64 dan direka khusus untuk transkripsi.
 *
 * Tetapan disimpan dalam localStorage pelayar sahaja. Audio hanya dihantar
 * apabila pengguna memilih mod ini secara eksplisit.
 */

import { t } from './i18n';

const CONFIG_STORAGE = 'notamesyuarat:gateway';
export const DEFAULT_GATEWAY_BASE = 'https://llm.netbytesec.com';

// Urutan keutamaan model audio pada gateway. Yang pertama ditemui dipilih.
const PRIORITI_MODEL = [
  'gpt-4o-transcribe',
  'gpt-4o-mini-transcribe',
  'whisper-1',
  'whisper-large-v3',
  'whisper-large-v3-turbo',
  'whisper-medium',
  'whisper-small',
];

const PETUNJUK_AUDIO = [/whisper/i, /transcrib/i, /speech-to-text/i, /audio.*(asr|stt)/i];

export function getGatewayConfig() {
  const lalai = { enabled: false, baseUrl: DEFAULT_GATEWAY_BASE, model: '' };
  try {
    return { ...lalai, ...JSON.parse(localStorage.getItem(CONFIG_STORAGE) || '{}') };
  } catch {
    return lalai;
  }
}

export function setGatewayConfig(cfg) {
  try {
    localStorage.setItem(CONFIG_STORAGE, JSON.stringify(cfg));
  } catch {
    /* storan tidak tersedia (mod peribadi) — tetapan hilang selepas muat semula */
  }
}

/** Buang slash di hujung dan `/v1`; tolak URL UI seperti /ui/mcp-servers/. */
export function normalizeBase(url) {
  const base = String(url || '').trim().replace(/\/+$/, '').replace(/\/v1$/, '');
  if (!base) throw new Error(t('URL gateway belum diisi.'));
  if (/\/ui(\/|$)/.test(base)) {
    throw new Error(t('URL itu halaman UI. Masukkan akar API, cth. https://llm.netbytesec.com'));
  }
  if (!/^https?:\/\//i.test(base)) {
    throw new Error(t('URL gateway mesti bermula dengan https://'));
  }
  return base;
}

export function isAudioModel(id) {
  return PETUNJUK_AUDIO.some((re) => re.test(id));
}

/** Pilih model audio terbaik daripada senarai gateway. */
export function pickBestAudioModel(models) {
  for (const calon of PRIORITI_MODEL) {
    const tepat = models.find((id) => id.toLowerCase() === calon);
    if (tepat) return tepat;
  }
  const separa = PRIORITI_MODEL.find((calon) =>
    models.some((id) => id.toLowerCase().includes(calon))
  );
  if (separa) {
    return models.find((id) => id.toLowerCase().includes(separa));
  }
  return models.find(isAudioModel) || '';
}

export async function listGatewayModels(baseUrl, apiKey) {
  const res = await fetch(`${normalizeBase(baseUrl)}/v1/models`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!res.ok) throw new Error(await mesejRalat(res));
  const data = await res.json();
  return (data.data || []).map((m) => m.id).filter(Boolean).sort();
}

export async function transcribeWithGateway(
  blob,
  { apiKey, baseUrl, model, language = 'auto', prompt } = {}
) {
  if (!apiKey) throw new Error(t('Kunci API gateway belum diisi.'));
  if (!model) throw new Error(t('Pilih model audio gateway dahulu.'));

  const form = new FormData();
  form.append('file', blob, namaFail(blob));
  form.append('model', model);
  form.append('response_format', 'json');
  if (language && language !== 'auto') form.append('language', language);
  if (prompt) form.append('prompt', prompt);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15 * 60 * 1000);
  try {
    const res = await fetch(`${normalizeBase(baseUrl)}/v1/audio/transcriptions`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}` },
      body: form,
      signal: controller.signal,
    });
    if (!res.ok) {
      const mesej = await mesejRalat(res);
      throw new Error(
        res.status === 404 || res.status === 400
          ? t('{msg} — model mungkin tidak menyokong audio; pilih model lain.', { msg: mesej })
          : mesej
      );
    }
    const data = await res.json();
    if (!data.text) throw new Error(t('Gateway tidak memulangkan teks transkrip.'));
    return String(data.text).trim();
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error(t('Gateway mengambil masa melebihi 15 minit.'));
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

function namaFail(blob) {
  const jenis = (blob.type || '').split('/')[1] || 'webm';
  const peta = { mpeg: 'mp3', 'x-m4a': 'm4a', mp4: 'mp4', wav: 'wav', webm: 'webm', ogg: 'ogg' };
  return `mesyuarat.${peta[jenis] || jenis}`;
}

async function mesejRalat(res) {
  try {
    const data = await res.json();
    return data.error?.message || data.message || `HTTP ${res.status}`;
  } catch {
    return `HTTP ${res.status}`;
  }
}
