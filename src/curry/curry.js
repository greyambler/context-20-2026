export function curry(fn) {
  return function next(...args) {
    if (args.length >= fn.length) {
      const sum = fn(...args);

      return sum;
    }
    return (...xs) => next(...args, ...xs);
  };
}
