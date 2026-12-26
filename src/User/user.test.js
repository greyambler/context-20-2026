// User.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { user } from './User';

describe('User', () => {
  beforeEach(() => {
    // мокаем браузерные API, которых нет в node
    vi.stubGlobal('prompt', vi.fn());
    vi.stubGlobal('alert', vi.fn());
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  it('askName спрашивает имя и сохраняет его', () => {
    vi.mocked(prompt).mockReturnValue('Анна');

    const u = new user();
    u.askName();

    expect(prompt).toHaveBeenCalledWith('Как вас зовут?');
    expect(u.name).toBe('Анна');
  });

  it('askAge спрашивает возраст и сохраняет его', () => {
    vi.mocked(prompt).mockReturnValue('30');

    const u = new user();
    u.askAge();

    expect(prompt).toHaveBeenCalledWith('Сколько вам лет?');
    expect(u.age).toBe('30');
  });

  it('showAgeInConsole выводит возраст в консоль', () => {
    const logSpy = vi.spyOn(console, 'log');

    const u = new user();
    u.age = 42;
    u.showAgeInConsole();

    expect(logSpy).toHaveBeenCalledWith('Возраст: 42');
  });

  it('showNameInAlert показывает имя через alert', () => {
    const u = new user();
    u.name = 'Анна';
    u.showNameInAlert();

    expect(alert).toHaveBeenCalledWith('Ваше имя: Анна');
  });

  it('методы возвращают this — chaining работает', () => {
    vi.mocked(prompt).mockReturnValue('Анна');

    const u = new user();
    const result = u.askName().askAge().showAgeInConsole().showNameInAlert();

    expect(result).toBe(u);
  });
});
