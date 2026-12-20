import { describe, it, expect, vi } from 'vitest';
import { debounce } from './debounce';

describe('debounce', () => {
  it('вызывает функцию один раз после паузы', () => {
    vi.useFakeTimers();
    const spy = vi.fn();
    const debounced = debounce(spy, 500);

    debounced('a');
    debounced('b');
    debounced('c');

    vi.advanceTimersByTime(499);
    expect(spy).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith('c'); // аргументы последнего вызова

    vi.useRealTimers();
  });

  // it('сохраняет контекст this', () => {
  //   vi.useFakeTimers();
  //   const ctx = { name: 'input' };
  //   let capturedThis;

  //   const debounced = debounce(function (this) {
  //     capturedThis = this;
  //   }, 500);

  //   debounced.call(ctx);
  //   vi.advanceTimersByTime(500);

  //   expect(capturedThis).toBe(ctx);
  //   vi.useRealTimers();
  // });
});
