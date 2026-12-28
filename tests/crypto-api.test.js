import { describe, it, expect, vi } from 'vitest';
import {
  generateEncryptionKey,
  encryptPayload,
  decryptPayload,
  securePost,
} from '../www/js/crypto-api.js';

describe('Web POST Payload Encryption', () => {
  it('encrypts and decrypts a payload losslessly', async () => {
    const key = await generateEncryptionKey();
    const payload = { template: 'Baby', day: 'Mon' };
    const envelope = await encryptPayload(payload, key);
    expect(envelope.ciphertext).not.toContain('Baby');
    expect(await decryptPayload(envelope, key)).toEqual(payload);
  });

  it('rejects non-HTTPS endpoints in securePost', async () => {
    const key = await generateEncryptionKey();
    await expect(securePost('http://example.com/save', {}, key)).rejects.toThrow(/https:\/\//);
  });

  it('sends an encrypted JSON envelope with AES-GCM-256 header', async () => {
    const key = await generateEncryptionKey();
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    await securePost('https://api.example.com/save', { ok: true }, key, fetchMock);
    const [, options] = fetchMock.mock.calls[0];
    expect(options.headers['X-Payload-Enc']).toBe('AES-GCM-256');
  });
});
