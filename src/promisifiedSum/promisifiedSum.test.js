// promisify.test.js
import { describe, it, expect, vi } from 'vitest';
import { promisifiedSum, promisify } from './promisifiedSum';

describe('promisify', () => {
  it('резолвится с результатом колбэка', async () => {
    const fn = (a, b, cb) => cb(null, a + b);

    await expect(promisify(fn)(2, 3)).resolves.toBe(5);
  });

  it('режектится с ошибкой из колбэка', async () => {
    const error = new Error('boom');
    const fn = (cb) => cb(error);

    await expect(promisify(fn)()).rejects.toThrow('boom');
  });

  it('передаёт все аргументы и добавляет колбэк последним', async () => {
    const fn = vi.fn((a, b, c, cb) => cb(null, a + b + c));

    await promisify(fn)(1, 2, 3);

    expect(fn).toHaveBeenCalledWith(1, 2, 3, expect.any(Function));
  });

  it('работает с асинхронным колбэком', async () => {
    const fn = (cb) => setTimeout(() => cb(null, 'done'), 10);

    await expect(promisify(fn)()).resolves.toBe('done');
  });

  it('сохраняет контекст this', async () => {
    const obj = {
      multiplier: 3,
      calc(value, cb) {
        cb(null, value * this.multiplier);
      },
    };
    // метод с промисифицированной обёрткой должен видеть this.multiplier
    obj.calc = promisify(obj.calc);

    await expect(obj.calc(5)).resolves.toBe(15);
  });

  it('режектится, если fn выбрасывает синхронно', async () => {
    const fn = () => {
      throw new Error('sync throw');
    };

    await expect(promisify(fn)()).rejects.toThrow('sync throw');
  });
});

describe('promisifiedSum', () => {
  it('складывает аргументы', async () => {
    await expect(promisifiedSum(2, 3)).resolves.toBe(5);
  });
});
