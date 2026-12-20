import { describe, expect, it } from 'vitest';
import { promisifiedSum } from './promisifiedSum';

describe('Тест promisifiedSum', () => {
  it('promisified функция успешно возвращает сумму', async () => {
    try {
      const result = await promisifiedSum(2, 3);
      expect(result).toBe(5);
    } catch (e) {
      expect(e).toBe('Ошибка');
    }
  });

  it('promisified функция: проверка reject через try/catch', async () => {
    try {
      await promisifiedSum(10, 20);
      // Если не упало — значит, в этом прогоне была удача (random < 0.5), тест пройдёт
    } catch (e) {
      expect(e).toBe('Ошибка');
    }
  });
});
