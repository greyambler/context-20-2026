// prog_my.test.js
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { prog_my } from './prog_my';

const mockUsers = [
  { id: 1, name: 'Leanne Graham' },
  { id: 2, name: 'Ervin Howell' },
  { id: 3, name: 'Clementine Bauch' },
];

const makeResponse = (data) => ({
  ok: true,
  json: async () => data,
});

describe('prog_my', () => {
  let fetchMock;

  beforeEach(() => {
    fetchMock = vi.fn().mockResolvedValue(makeResponse(mockUsers));
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('возвращает имена через запятую', async () => {
    await expect(prog_my()).resolves.toBe('Leanne Graham,Ervin Howell,Clementine Bauch');
  });

  it('делает запрос на нужный URL', async () => {
    await prog_my();

    expect(fetchMock).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users');
  });

  it('работает с пустым списком пользователей', async () => {
    fetchMock.mockResolvedValueOnce(makeResponse([]));

    await expect(prog_my()).resolves.toBe('');
  });

  it('прокидывает ошибку, если fetch упал', async () => {
    fetchMock.mockRejectedValueOnce(new Error('network down'));

    await expect(prog_my()).rejects.toThrow('network down');
  });
});
