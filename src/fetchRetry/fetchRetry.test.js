import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchRetry } from './fetchRetry';

describe('fetchRetry', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('возвращает успешный ответ с первой попытки', async () => {
    const response = new Response('{"ok":true}', { status: 200 });
    const fetchMock = vi.fn().mockResolvedValue(response);
    vi.stubGlobal('fetch', fetchMock);

    const result = await fetchRetry('https://example.com', 3, 1000);

    expect(result).toBe(response);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('ретраит сетевую ошибку и резолвит со второй попытки', async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new TypeError('Failed to fetch'))
      .mockResolvedValueOnce(new Response('ok', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    const promise = fetchRetry('https://example.com', 3, 1000);

    await vi.advanceTimersByTimeAsync(1000); // проматываем задержку перед 2-й попыткой

    await expect(promise).resolves.toBeInstanceOf(Response);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('считает некорректный HTTP-статус ошибкой и ретраит', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response('', { status: 500 }))
      .mockResolvedValueOnce(new Response('ok', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    const promise = fetchRetry('https://example.com', 3, 1000);

    await vi.advanceTimersByTimeAsync(1000);

    await expect(promise).resolves.toBeInstanceOf(Response);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
