// ForceConstructor.test.ts
import { describe, it, expect } from 'vitest';
import { forceConstructor } from './forceConstructor';

describe('ForceConstructor', () => {
  it('работает при вызове с new', () => {
    const u = new forceConstructor('Анна', 30);

    expect(u.name).toBe('Анна');
    expect(u.age).toBe(30);
  });

  it('работает при вызове без new', () => {
    const u = forceConstructor('Иван', 25);

    expect(u).toBeInstanceOf(Object);
    expect(u.name).toBe('Иван');
    expect(u.age).toBe(25);
  });

  it('оба способа вызова дают эквивалентные объекты', () => {
    const a = new forceConstructor('Анна', 30);
    const b = forceConstructor('Анна', 30);

    expect(a).toEqual(b);
    expect(a.constructor).toBe(forceConstructor);
    expect(b.constructor).toBe(forceConstructor);
  });

  it('instanceof работает для обоих вариантов', () => {
    expect(new forceConstructor('a', 1)).toBeInstanceOf(forceConstructor);
    expect(forceConstructor('b', 2)).toBeInstanceOf(forceConstructor);
  });

  it('создаёт независимые объекты, а не переиспользует один', () => {
    const a = forceConstructor('Анна', 30);
    const b = forceConstructor('Иван', 25);

    expect(a).not.toBe(b);
    expect(a.name).toBe('Анна');
    expect(b.name).toBe('Иван');
  });

  it('сохраняет undefined для не переданных параметров', () => {
    const u = forceConstructor('Только имя');

    expect(u.name).toBe('Только имя');
    expect(u.age).toBeUndefined();
  });
});
