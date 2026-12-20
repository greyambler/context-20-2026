import { describe, it, expect, vi } from 'vitest';
import { serialProcess } from './serialProcess';

describe('serialProcess', () => {
  it('обрабатывает элементы строго по очереди и сохраняет порядок', async () => {
    vi.useFakeTimers();
    const log = [];

    const promise = serialProcess([1, 2, 3], (el, i, list, done) => {
      log.push(`${el} start`);
      setTimeout(() => {
        log.push(`${el} end`);
        done(el * 10);
      }, 100);
    });

    // до проматывания таймеров ничего не завершено
    await vi.advanceTimersByTimeAsync(150);
    expect(log).toEqual(['1 start', '1 end', '2 start']); // 2 стартовал только после 1
    await vi.advanceTimersByTimeAsync(200);

    await expect(promise).resolves.toEqual([10, 20, 30]);
    vi.useRealTimers();
  });

  it('резолвится с пустым массивом', async () => {
    await expect(serialProcess([], () => {})).resolves.toEqual([]);
  });
});
