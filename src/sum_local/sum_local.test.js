import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { sum_local } from './sum_local';

describe('Тест sum_local', () => {
  beforeEach(() => {
    vi.useFakeTimers(); // не ждём реальные 100 мс
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks(); // возвращаем Math.random на место
  });

  it('вызывает колбэк с суммой при успехе (random < 0.5)', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.1); // < 0.5 → успех

    const cb = vi.fn();
    sum_local(2, 3, cb);

    vi.runAllTimers(); // прокручиваем setTimeout вперёд

    expect(cb).toHaveBeenCalledTimes(1);
    expect(cb).toHaveBeenCalledWith(null, 5);
  });

  it('вызывает колбэк с ошибкой при неудаче (random >= 0.5)', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.9); // >= 0.5 → ошибка

    const cb = vi.fn();
    sum_local(2, 3, cb);

    vi.runAllTimers();

    expect(cb).toHaveBeenCalledTimes(1);
    expect(cb).toHaveBeenCalledWith('Ошибка');
  });

  it('ничего не вызывает до истечения таймера', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.1);

    const cb = vi.fn();
    sum_local(1, 1, cb);

    vi.advanceTimersByTime(99); // ещё не наступило 100 мс
    expect(cb).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1); // ровно 100 мс
    expect(cb).toHaveBeenCalledTimes(1);
  });
});
