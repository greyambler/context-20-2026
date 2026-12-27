// Пример функции на колбэках
export function sum_local(a, b, cb) {
  setTimeout(() => {
    if (Math.random() < 0.5) {
      cb(null, a + b); // успех
    } else {
      cb('Ошибка'); // ошибка
    }
  }, 100);
}
