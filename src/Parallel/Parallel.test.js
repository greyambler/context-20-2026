// Parallel.test.js
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Parallel } from './Parallel';

// микро-пауза, чтобы промисы и setTimeout успели отработать
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('Parallel', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  describe('конструктор', () => {
    it('бросает ошибку при limit = 0', () => {
      expect(() => new Parallel(0)).toThrow('Лимит должен быть целым числом >= 1');
    });

    it('бросает ошибку при отрицательном limit', () => {
      expect(() => new Parallel(-3)).toThrow();
    });

    it('бросает ошибку при дробном limit', () => {
      expect(() => new Parallel(1.5)).toThrow();
    });

    it('принимает целые limit >= 1', () => {
      expect(() => new Parallel(1)).not.toThrow();
      expect(() => new Parallel(10)).not.toThrow();
    });

    it('принимает Infinity по умолчанию и явно', () => {
      expect(() => new Parallel()).not.toThrow();
      expect(() => new Parallel(Infinity)).not.toThrow();
    });
  });

  describe('job и done', () => {
    it('job возвращает this — chaining работает', () => {
      const p = new Parallel();

      expect(p.job(() => {})).toBe(p);
    });

    it('done возвращает this — chaining работает', () => {
      const p = new Parallel();

      expect(p.done(() => {})).toBe(p);
    });

    it('выполняет все job и собирает результаты по порядку', async () => {
      const p = new Parallel();

      p.job((cb) => cb(10))
        .job((cb) => cb(20))
        .job((cb) => cb(30));

      const results = await new Promise((resolve) => p.done(resolve));

      expect(results).toEqual([10, 20, 30]);
    });

    it('сохраняет порядок результатов, даже если задачи завершаются вразнобой', async () => {
      const p = new Parallel();
      const resolvers = [];

      // каждая задача ждёт своего разрешения
      for (let i = 0; i < 3; i++) {
        p.job((cb) => {
          new Promise((resolve) => resolvers.push(resolve)).then(() => cb(`r${i}`));
        });
      }

      const promise = new Promise((resolve) => p.done(resolve));
      await flush();

      // завершаем в обратном порядке: последняя, средняя, первая
      resolvers[2]();
      await flush();
      resolvers[1]();
      await flush();
      resolvers[0]();
      await flush();

      expect(await promise).toEqual(['r0', 'r1', 'r2']);
    });

    it('результаты ассоциируются с задачами, а не со временем завершения', async () => {
      const p = new Parallel(Infinity);

      // «медленная» первая задача завершится позже «быстрой» второй
      p.job((cb) => setTimeout(() => cb('медленная'), 30));
      p.job((cb) => setTimeout(() => cb('быстрая'), 5));

      const results = await new Promise((resolve) => p.done(resolve));

      expect(results).toEqual(['медленная', 'быстрая']);
    });
  });

  describe('ограничение параллелизма', () => {
    it('запускает не больше limit задач одновременно', async () => {
      const limit = 2;
      const p = new Parallel(limit);

      let running = 0;
      let maxRunning = 0;

      for (let i = 0; i < 6; i++) {
        p.job((cb) => {
          running++;
          maxRunning = Math.max(maxRunning, running);
          setTimeout(() => {
            running--;
            cb(i);
          }, 10);
        });
      }

      await new Promise((resolve) => p.done(resolve));

      expect(maxRunning).toBeLessThanOrEqual(limit);
      expect(maxRunning).toBe(limit); // очередь реально использовала весь лимит
    });

    it('с limit = Infinity запускает всё сразу', async () => {
      const p = new Parallel();
      let running = 0;
      let maxRunning = 0;

      for (let i = 0; i < 5; i++) {
        p.job((cb) => {
          running++;
          maxRunning = Math.max(maxRunning, running);
          setTimeout(() => {
            running--;
            cb(i);
          }, 10);
        });
      }

      await new Promise((resolve) => p.done(resolve));

      expect(maxRunning).toBe(5);
    });

    it('после завершения задачи запускает следующую из очереди', async () => {
      const p = new Parallel(1); // строго по одной
      const started = [];

      for (let i = 0; i < 3; i++) {
        p.job((cb) => {
          started.push(i);
          setTimeout(() => cb(i), 5);
        });
      }

      await new Promise((resolve) => p.done(resolve));

      // все стартовали, но по одному — вторая не могла начаться до завершения первой
      expect(started).toEqual([0, 1, 2]);
    });
  });

  describe('done', () => {
    it('с пустым списком задач вызывает колбэк с пустым массивом асинхронно', async () => {
      const p = new Parallel();
      let called = false;

      p.done((results) => {
        called = true;
        expect(results).toEqual([]);
      });

      // колбэк ещё не вызван синхронно
      expect(called).toBe(false);

      await flush();
      expect(called).toBe(true);
    });
  });
});
