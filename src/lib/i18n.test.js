import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { t, setCurrentLang, uiLocale } from './i18n';

beforeEach(() => setCurrentLang('ms'));
afterEach(() => setCurrentLang('ms'));

describe('t (dwibahasa UI)', () => {
  it('kekal Bahasa Melayu secara lalai', () => {
    expect(t('Jana nota')).toBe('Jana nota');
    expect(uiLocale()).toBe('ms-MY');
  });

  it('menterjemah ke English apabila dipilih', () => {
    setCurrentLang('en');
    expect(t('Jana nota')).toBe('Generate notes');
    expect(t('Mesyuarat terkini')).toBe('Recent meetings');
    expect(uiLocale()).toBe('en-GB');
  });

  it('kembali ke Melayu untuk teks yang tiada terjemahan', () => {
    setCurrentLang('en');
    expect(t('teks yang tidak diterjemah')).toBe('teks yang tidak diterjemah');
  });

  it('menggantikan pemboleh ubah', () => {
    setCurrentLang('en');
    expect(t('Mentranskripsi... {percent}%', { percent: 40 })).toBe('Transcribing... 40%');
    expect(t('Gagal menyimpan: {msg}', { msg: 'penuh' })).toBe('Save failed: penuh');
  });

  it('mengekalkan pemboleh ubah yang tidak diberi', () => {
    setCurrentLang('en');
    expect(t('Mentranskripsi... {percent}%')).toBe('Transcribing... {percent}%');
  });
});
