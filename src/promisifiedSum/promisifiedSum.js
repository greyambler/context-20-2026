import { sum_local } from '../sum_local/sum_local';

export function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn.call(this, ...args, (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  };
}

// Преобразуем с помощью promisify
export const promisifiedSum = promisify(sum_local);
