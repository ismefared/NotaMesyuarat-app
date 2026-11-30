// Metrik transkripsi: WER, panjang relatif dan recall n-gram.
import fs from 'node:fs';

const TS = /^\*\*\[[^\]]+\]\s*[^*]+:\*\*\s*/;

/** Baca transkrip rujukan ber-timestamp, buang penanda giliran. */
export function loadTruth(path) {
  return fs
    .readFileSync(path, 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#') && !line.startsWith('**Durasi'))
    .map((line) => line.replace(TS, ''))
    .join(' ');
}

/** Huruf kecil, buang tanda baca, pecah kepada perkataan. */
export function normalize(text) {
  const clean = text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s']/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return clean ? clean.split(' ') : [];
}

/** Jarak edit perkataan (Levenshtein). */
export function wer(ref, hyp) {
  let prev = Array.from({ length: hyp.length + 1 }, (_, j) => j);
  for (let i = 1; i <= ref.length; i++) {
    const cur = [i];
    for (let j = 1; j <= hyp.length; j++) {
      cur[j] = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + (ref[i - 1] === hyp[j - 1] ? 0 : 1)
      );
    }
    prev = cur;
  }
  return prev[hyp.length];
}

/** Peratus n-gram rujukan yang muncul dalam hipotesis. */
export function ngramRecall(ref, hyp, n = 3) {
  if (ref.length < n) return 0;
  const key = (arr, i) => arr.slice(i, i + n).join(' ');
  const have = new Set();
  for (let i = 0; i <= hyp.length - n; i++) have.add(key(hyp, i));
  let hit = 0;
  const total = ref.length - n + 1;
  for (let i = 0; i < total; i++) if (have.has(key(ref, i))) hit++;
  return hit / total;
}

export function metrics(truthPath, hypothesis) {
  const ref = normalize(loadTruth(truthPath));
  const hyp = normalize(hypothesis);
  const edits = wer(ref, hyp);
  return {
    refWords: ref.length,
    hypWords: hyp.length,
    edits,
    wer: ref.length ? edits / ref.length : 1,
    lengthRatio: ref.length ? hyp.length / ref.length : 0,
    recall3: ngramRecall(ref, hyp, 3),
  };
}
