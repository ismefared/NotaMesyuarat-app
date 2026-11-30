#!/usr/bin/env node
/**
 * Ujian regresi hujung-ke-hujung: buka app sebenar dalam Chrome,
 * muat naik sampel audio, jalankan Whisper on-device, kemudian kira WER
 * terhadap transkrip rujukan.
 *
 *   node test-samples/regression/run-e2e.mjs                      # keratan, base
 *   node test-samples/regression/run-e2e.mjs --sample full
 *   node test-samples/regression/run-e2e.mjs --model small --headed
 *
 * Prasyarat: Google Chrome dipasang; model dimuat turun sekali pada larian pertama.
 * Keluar dengan kod 1 jika metrik melebihi ambang dalam config.json.
 */
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { metrics } from './wer.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const samplesDir = path.resolve(here, '..');
const root = path.resolve(samplesDir, '..');
const cfg = JSON.parse(fs.readFileSync(path.join(here, 'config.json'), 'utf8'));

const arg = (name, fallback) => {
  // Terima kedua-dua bentuk: --sample=full dan --sample full.
  const eq = process.argv.find((a) => a.startsWith(`--${name}=`));
  if (eq) return eq.slice(name.length + 3);
  const i = process.argv.indexOf(`--${name}`);
  if (i !== -1 && process.argv[i + 1] && !process.argv[i + 1].startsWith('--')) {
    return process.argv[i + 1];
  }
  return fallback;
};
const flag = (name) => process.argv.includes(`--${name}`);

const sampleKey = arg('sample', 'clip');
const model = arg('model', 'base');
const port = Number(arg('port', cfg.port));
const headed = flag('headed');
const keepServer = flag('keep-server');

const sample = cfg.samples[sampleKey];
if (!sample) fail(`Sampel "${sampleKey}" tiada dalam config.json (pilihan: ${Object.keys(cfg.samples).join(', ')})`);
const audioPath = path.join(samplesDir, sample.audio);
const truthPath = path.join(samplesDir, sample.truth);
if (!fs.existsSync(audioPath)) fail(`Audio tidak dijumpai: ${audioPath}`);

const hasilDir = path.join(here, 'hasil');
fs.mkdirSync(hasilDir, { recursive: true });
const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const baseName = `${sampleKey}-${model}-${stamp}`;

const t0 = Date.now();
const log = (msg) => console.log(`[${((Date.now() - t0) / 1000).toFixed(0)}s] ${msg}`);

let server;
let browser;

try {
  await main();
} catch (err) {
  console.error(`\nGAGAL: ${err.message}`);
  process.exitCode = 2;
} finally {
  if (browser) await browser.close().catch(() => {});
  if (server && !keepServer) server.kill('SIGTERM');
}

async function main() {
  await startVite();
  const url = `http://127.0.0.1:${port}/`;

  browser = await launchBrowser();
  const page = browser.pages()[0] || (await browser.newPage());
  page.setDefaultTimeout(90000);
  // Ujian ini menggunakan label BM; tetapkan bahasa UI secara deterministik.
  await page.addInitScript(() => localStorage.setItem('notamesyuarat:ui-lang', 'ms'));

  const pageErrors = [];
  page.on('pageerror', (e) => pageErrors.push(String(e)));
  page.on('console', (m) => {
    if (m.type() === 'error') pageErrors.push(m.text());
  });

  log(`buka ${url}`);
  await page.goto(url, { waitUntil: 'domcontentloaded' });

  await page.getByRole('tab', { name: /Muat naik fail/ }).click();
  await page.setInputFiles('input[type=file]', audioPath);
  await page.waitForSelector('audio', { timeout: 60000 });
  log(`audio dimuat naik: ${path.basename(audioPath)}`);

  await page.locator('nav.stepper-card button', { hasText: 'Transkrip' }).click();
  await page.getByRole('tab', { name: /On-device/ }).click();
  await page.selectOption('#model-select', model);
  log(`sampel=${sampleKey} model=${model} bahasa=ms`);

  await page.getByRole('button', { name: 'Jana transkrip' }).click();
  log('transkripsi bermula');

  const { text, maxLagMs, progress } = await waitForTranscript(page, cfg.timeoutMin[sampleKey] * 60 * 1000);
  log(`UI lag maksimum: ${maxLagMs}ms · kemajuan dilihat: ${progress.join(' → ') || 'tiada'}`);
  if (!text.trim()) {
    await page.screenshot({ path: path.join(hasilDir, `${baseName}-kosong.png`) }).catch(() => {});
    throw new Error('transkrip kosong' + (pageErrors.length ? `: ${pageErrors[0]}` : ''));
  }

  fs.writeFileSync(path.join(hasilDir, `${baseName}.txt`), text);
  const m = metrics(truthPath, text);
  const th = cfg.thresholds[model] || cfg.thresholds.default;
  const checks = [
    ['WER', m.wer, th.maxWer, 'max', 'pct'],
    ['Panjang', m.lengthRatio, th.minLengthRatio, 'min', 'pct'],
    ['Recall 3-gram', m.recall3, th.minRecall3, 'min', 'pct'],
    ['UI lag', maxLagMs, cfg.maxUiLagMs, 'max', 'ms'],
  ].map(([label, value, limit, dir, unit]) => ({
    label,
    value,
    limit,
    dir,
    unit,
    lulus: dir === 'max' ? value <= limit : value >= limit,
  }));

  const result = {
    sample: sampleKey,
    model,
    audio: sample.audio,
    truth: sample.truth,
    masaSaat: Math.round((Date.now() - t0) / 1000),
    metrik: m,
    uiLagMs: maxLagMs,
    kemajuan: progress,
    ambang: th,
    lulus: checks.every((c) => c.lulus),
    checks,
    transkrip: `${baseName}.txt`,
  };
  fs.writeFileSync(path.join(hasilDir, `${baseName}.json`), JSON.stringify(result, null, 2));
  fs.writeFileSync(path.join(hasilDir, `terkini-${sampleKey}-${model}.md`), render(result));
  console.log('\n' + render(result));

  if (!result.lulus) process.exitCode = 1;
}

function render(r) {
  const fmt = (v, unit) => (unit === 'ms' ? `${Math.round(v)}ms` : `${(v * 100).toFixed(1)}%`);
  const rows = r.checks
    .map((c) => `| ${c.label} | ${fmt(c.value, c.unit)} | ${c.dir === 'max' ? '≤' : '≥'} ${fmt(c.limit, c.unit)} | ${c.lulus ? 'LULUS' : 'GAGAL'} |`)
    .join('\n');
  return [
    `# Regresi transkripsi — ${r.sample} / ${r.model}`,
    '',
    `Masa: ${r.masaSaat}s · UI lag maks: ${r.uiLagMs}ms · Perkataan: ${r.metrik.refWords} rujukan, ${r.metrik.hypWords} hipotesis · Edit: ${r.metrik.edits}`,
    `Kemajuan dilihat: ${r.kemajuan?.length ? r.kemajuan.map((v) => `${v}%`).join(' → ') : 'tiada'}`,
    '',
    '| Metrik | Nilai | Ambang | Status |',
    '|---|---|---|---|',
    rows,
    '',
    `Keputusan keseluruhan: **${r.lulus ? 'LULUS' : 'GAGAL'}**`,
    `Transkrip: \`${r.transkrip}\``,
  ].join('\n');
}

async function startVite() {
  const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
  server = spawn(
    process.execPath,
    [viteBin, '--port', String(port), '--strictPort', '--host', '127.0.0.1'],
    { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] }
  );
  let err = '';
  server.stderr.on('data', (d) => (err += d.toString()));
  const deadline = Date.now() + 60000;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) throw new Error(`Vite berhenti: ${err.trim().slice(-400)}`);
    try {
      const res = await fetch(`http://127.0.0.1:${port}/`, { signal: AbortSignal.timeout(2000) });
      if (res.ok) return log('Vite sedia');
    } catch {
      /* belum sedia */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Vite tidak sedia pada port ${port}: ${err.trim().slice(-400)}`);
}

async function launchBrowser() {
  const opts = { headless: !headed, viewport: { width: 1280, height: 900 } };
  const profile = path.join(here, '.profile');
  try {
    return await chromium.launchPersistentContext(profile, { ...opts, channel: 'chrome' });
  } catch (e) {
    console.warn(`Chrome sistem tidak dapat digunakan (${e.message.split('\n')[0]}); cuba Chromium Playwright.`);
    try {
      return await chromium.launchPersistentContext(profile, opts);
    } catch {
      throw new Error('Tiada pelayar. Pasang Google Chrome, atau jalankan `npx playwright install chromium`.');
    }
  }
}

async function waitForTranscript(page, limitMs) {
  const ta = page.locator('textarea.transcript');
  const t = Date.now();
  let last = '';
  let stable = 0;
  let maxLagMs = 0;
  const progressSeen = new Set();

  async function read() {
    if ((await ta.count()) && (await ta.isVisible().catch(() => false))) {
      return ta.inputValue().catch(() => '');
    }
    // App melompat ke langkah 3 selepas berjaya; kembali sebentar untuk membaca.
    const nav = page.locator('nav.stepper-card button', { hasText: 'Transkrip' });
    if ((await nav.count()) && (await nav.isEnabled().catch(() => false))) {
      await nav.click().catch(() => {});
      await page.waitForTimeout(800);
      if ((await ta.count()) && (await ta.isVisible().catch(() => false))) {
        return ta.inputValue().catch(() => '');
      }
    }
    return '';
  }

  while (Date.now() - t < limitMs) {
    await page.waitForTimeout(4000);
    // Ukur sama ada thread utama responsif semasa inferens berjalan.
    const probe = Date.now();
    await page.evaluate(() => 1).catch(() => {});
    maxLagMs = Math.max(maxLagMs, Date.now() - probe);
    const text = await read();
    if (text.length > 20 && text === last) stable++;
    else stable = 0;
    last = text;

    const body = await page.locator('body').innerText().catch(() => '');
    const pct = body.match(/Mentranskripsi\.\.\.\s*(\d+)%/);
    if (pct) progressSeen.add(Number(pct[1]));
    const status =
      body
        .split('\n')
        .map((s) => s.trim())
        .reverse()
        .find((s) => /Memuatkan|Mentranskripsi|Menyediakan|Transkrip siap|gagal|Tiada suara|bahagian/i.test(s)) || '';
    log(`aksara=${text.length} lag=${maxLagMs}ms status="${status.slice(0, 60)}"`);

    const progress = [...progressSeen].sort((a, b) => a - b);
    if (stable >= 3) return { text, maxLagMs, progress };
    if (/Transkrip siap|Tiada suara|gagal/i.test(status)) return { text, maxLagMs, progress };
  }
  throw new Error(`tamat masa ${Math.round(limitMs / 60000)} minit tanpa transkrip lengkap`);
}

function fail(message) {
  console.error(message);
  process.exit(2);
}
