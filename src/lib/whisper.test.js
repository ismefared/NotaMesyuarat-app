import { describe, it, expect, vi, beforeEach } from 'vitest';

const mocks = vi.hoisted(() => ({ asr: vi.fn() }));

vi.mock('@huggingface/transformers', () => ({
  env: {},
  pipeline: vi.fn(async () => mocks.asr),
}));

import { transcribe, asrOptions } from './whisper';

const PCM = new Float32Array(1600);

beforeEach(() => {
  mocks.asr.mockReset();
  mocks.asr.mockResolvedValue({ text: '  terima kasih [Inaudible] semua  ' });
});

describe('asrOptions', () => {
  it('menetapkan return_timestamps untuk penyelarasan chunk', () => {
    const options = asrOptions('ms');
    expect(options.return_timestamps).toBe(true);
    expect(options.chunk_length_s).toBe(30);
    expect(options.stride_length_s).toBe(5);
  });

  it('memaksa bahasa dan prompt apabila dipilih', () => {
    const options = asrOptions('ms');
    expect(options.language).toBe('ms');
    expect(options.prompt).toMatch(/mesyuarat/i);
  });

  it('membiarkan Whisper mengesan bahasa untuk mod auto', () => {
    const options = asrOptions('auto');
    expect(options.language).toBeUndefined();
    expect(options.prompt).toBeUndefined();
  });
});

describe('transcribe (Whisper on-device)', () => {
  it('menghantar PCM terus kepada pipeline tanpa memecah thread utama', async () => {
    await transcribe(PCM, 'base', 'ms');
    expect(mocks.asr).toHaveBeenCalledTimes(1);
    expect(mocks.asr.mock.calls[0][0]).toBe(PCM);
    expect(mocks.asr.mock.calls[0][1].return_timestamps).toBe(true);
  });

  it('membuang penanda artifak daripada hasil', async () => {
    const out = await transcribe(PCM, 'base', 'ms');
    expect(out).toBe('terima kasih semua');
  });
});
