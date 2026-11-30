import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  normalizeBase,
  pickBestAudioModel,
  isAudioModel,
  listGatewayModels,
  transcribeWithGateway,
} from './gateway';

describe('normalizeBase', () => {
  it('membuang slash hujung dan /v1', () => {
    expect(normalizeBase('https://llm.example.com/')).toBe('https://llm.example.com');
    expect(normalizeBase('https://llm.example.com/v1/')).toBe('https://llm.example.com');
  });

  it('menolak URL halaman UI', () => {
    expect(() => normalizeBase('https://llm.example.com/ui/mcp-servers/')).toThrow(/UI/);
  });

  it('menolak URL tanpa skema', () => {
    expect(() => normalizeBase('llm.example.com')).toThrow(/https/);
  });
});

describe('pickBestAudioModel', () => {
  it('mengutamakan model transkripsi khusus', () => {
    expect(pickBestAudioModel(['deepseek-v4.1-flash', 'whisper-1'])).toBe('whisper-1');
    expect(pickBestAudioModel(['whisper-1', 'gpt-4o-transcribe'])).toBe('gpt-4o-transcribe');
  });

  it('mengabaikan model teks sahaja', () => {
    expect(pickBestAudioModel(['deepseek-v4.1-flash', 'glm-5.3-flash'])).toBe('');
  });

  it('menerima varian whisper lain', () => {
    expect(pickBestAudioModel(['openai/whisper-large-v3'])).toBe('openai/whisper-large-v3');
  });
});

describe('isAudioModel', () => {
  it('mengenal model audio', () => {
    expect(isAudioModel('gpt-4o-transcribe')).toBe(true);
    expect(isAudioModel('deepseek-v4.1-flash')).toBe(false);
  });
});

describe('listGatewayModels', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({
        ok: true,
        json: async () => ({ data: [{ id: 'whisper-1' }, { id: 'deepseek-v4.1-flash' }] }),
      }))
    );
  });
  afterEach(() => vi.unstubAllGlobals());

  it('memulangkan senarai id yang disusun', async () => {
    const models = await listGatewayModels('https://llm.example.com/v1', 'kunci');
    expect(models).toEqual(['deepseek-v4.1-flash', 'whisper-1']);
    expect(fetch.mock.calls[0][0]).toBe('https://llm.example.com/v1/models');
  });
});

describe('transcribeWithGateway', () => {
  const blob = new Blob(['audio'], { type: 'audio/mpeg' });

  afterEach(() => vi.unstubAllGlobals());

  it('menghantar multipart ke /v1/audio/transcriptions', async () => {
    const fetchMock = vi.fn(async () => ({ ok: true, json: async () => ({ text: ' halo dunia ' }) }));
    vi.stubGlobal('fetch', fetchMock);

    const text = await transcribeWithGateway(blob, {
      apiKey: 'kunci',
      baseUrl: 'https://llm.example.com',
      model: 'whisper-1',
      language: 'ms',
    });

    const [url, opts] = fetchMock.mock.calls[0];
    expect(url).toBe('https://llm.example.com/v1/audio/transcriptions');
    expect(opts.method).toBe('POST');
    expect(opts.headers.Authorization).toBe('Bearer kunci');
    expect(opts.body.get('model')).toBe('whisper-1');
    expect(opts.body.get('language')).toBe('ms');
    expect(opts.body.get('response_format')).toBe('json');
    expect(text).toBe('halo dunia');
  });

  it('tidak menghantar bahasa untuk mod auto', async () => {
    const fetchMock = vi.fn(async () => ({ ok: true, json: async () => ({ text: 'ok' }) }));
    vi.stubGlobal('fetch', fetchMock);
    await transcribeWithGateway(blob, {
      apiKey: 'kunci',
      baseUrl: 'https://llm.example.com',
      model: 'whisper-1',
      language: 'auto',
    });
    expect(fetchMock.mock.calls[0][1].body.get('language')).toBeNull();
  });

  it('memberi petunjuk apabila model tidak menyokong audio', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({
        ok: false,
        status: 404,
        json: async () => ({ error: { message: 'model not found' } }),
      }))
    );
    await expect(
      transcribeWithGateway(blob, {
        apiKey: 'kunci',
        baseUrl: 'https://llm.example.com',
        model: 'deepseek-v4.1-flash',
      })
    ).rejects.toThrow(/tidak menyokong audio/);
  });

  it('memerlukan model dipilih', async () => {
    await expect(
      transcribeWithGateway(blob, { apiKey: 'kunci', baseUrl: 'https://llm.example.com' })
    ).rejects.toThrow(/Pilih model/);
  });
});
