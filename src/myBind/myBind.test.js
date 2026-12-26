import { describe, expect, it } from 'vitest';

import { myBind } from './myBind';
import { greet } from '../geet/greet';

describe('greet', () => {
  it('Тест метода myBind', () => {
    greet.myBind = myBind;
    function User(name) {
      this.name = name;
    }
    User.prototype.greet = greet;
    const bob = new User('Bob');
    const greetAlice = greet.myBind(bob, 'Привет');

    expect(greetAlice('!')).toBe('Привет, Bob!');
  });
});
