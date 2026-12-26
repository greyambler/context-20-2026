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
    expect(spy).toHaveBeenCalledWith('c');

    vi.useRealTimers();
  });
});
