export function debounce(fn, delay) {
  let timeoutId = null;

  return function (...args) {
    // каждый новый вызов отменяет предыдущий таймер
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      timeoutId = null;
      fn.apply(this, args); // сохраняем контекст вызова
    }, delay);
  };
}
