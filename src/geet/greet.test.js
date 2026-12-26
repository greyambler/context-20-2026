import { describe, expect, it } from 'vitest';
import { greet } from './greet';

describe('greet', () => {
  it('Тест метода greet', () => {
    function User(name) {
      this.name = name;
    }
    User.prototype.greet = greet;
    const bob = new User('Bob');

    expect(bob.greet('test', '!')).toBe('test, Bob!');
  });
});
