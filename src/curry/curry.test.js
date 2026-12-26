// curry.test.js
import { describe, it, expect, vi } from 'vitest';
import { curry } from './curry';

describe('curry', () => {
  it('каррирует функцию двух аргументов', () => {
    const sum2 = (x, y) => x + y;

    expect(curry(sum2)(1)(2)).toBe(3);
  });

  it('каррирует функцию четырёх аргументов', () => {
    const sum4 = (a, b, c, d) => a + b + c + d;

    expect(curry(sum4)(2)(3)(4)(5)).toBe(14);
  });

  it('работает с функцией одного аргумента', () => {
    const double = (x) => x * 2;

    expect(curry(double)(5)).toBe(10);
  });

  it('вызывает исходную функцию ровно один раз', () => {
    const spy = vi.fn((a, b) => a + b);

    curry(spy)(1)(2);

    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith(1, 2);
  });

  it('допускает передачу нескольких аргументов за раз', () => {
    const sum4 = (a, b, c, d) => a + b + c + d;

    expect(curry(sum4)(2, 3)(4, 5)).toBe(14);
    expect(curry(sum4)(2, 3, 4)(5)).toBe(14);
    expect(curry(sum4)(2)(3, 4, 5)).toBe(14);
  });

  it('промежуточные вызовы возвращают функции', () => {
    const sum2 = (x, y) => x + y;
    const step1 = curry(sum2)(1);

    expect(typeof step1).toBe('function');
  });

  it('аргументы накапливаются в правильном порядке', () => {
    const concat = (a, b, c) => `${a}-${b}-${c}`;

    expect(curry(concat)('x')('y')('z')).toBe('x-y-z');
  });

  it('лишние аргументы передаются в исходную функцию', () => {
    const sum2 = (x, y) => x + y;

    // args.length >= fn.length срабатывает раньше, лишнее уходит в fn
    expect(curry(sum2)(1, 2, 3)).toBe(3);
  });

  it('каррирует функцию без аргументов', () => {
    const zero = () => 42;

    expect(curry(zero)()).toBe(42);
  });
});
