import { debounce } from './debounce/debounce';
import { fetchRetry } from './fetchRetry/fetchRetry';
import { Parallel } from './Parallel/Parallel';
import { prog_my } from './prog_my/prog_my';
import { promisifiedSum } from './promisifiedSum/promisifiedSum';
import { serialProcess } from './serialProcess/serialProcess';

const label_result_function = document.querySelector('.result-function');
const run_button = document.querySelector('#run-button');

const label_result_function_2 = document.querySelector('#result-function_2');
const run_button_2 = document.querySelector('#run-button_2');

const label_result_function_3 = document.querySelector('#result-function_3');
const run_button_3 = document.querySelector('#run-button_3');

const inputElement = document.querySelector('#input_4');

const label_result_function_5 = document.querySelector('#result-function_5');
const run_button_5 = document.querySelector('#run-button_5');

const label_result_function_My = document.querySelector('#result-function_My');
const run_button_My = document.querySelector('#run-button_My');

let num = 0;
run_button.addEventListener('click', (event) => {
  event.preventDefault();
  label_result_function.innerHTML = `Старт`;

  promisifiedSum(2, 3)
    .then((result) => {
      console.log(result);
      label_result_function.innerHTML = `попытка ${num} = ${result}`;
    })
    .catch((err) => {
      console.log(err);
      label_result_function.innerHTML = `попытка ${num} = ${err}`;
    });
  num++;
});

run_button_2.addEventListener('click', (event) => {
  event.preventDefault();
  label_result_function_2.innerHTML = `Старт`;
  const runner = new Parallel(2);

  runner
    .job((done) => setTimeout(() => done('A'), 1000)) // старт: 0 мс, готово: 1000
    .job((done) => setTimeout(() => done('B'), 5000)) // старт: 0 мс, готово: 500
    .job((done) => setTimeout(() => done('C'), 300)) // старт: 500 (слот от B), готово: 800
    .job((done) => setTimeout(() => done('D'), 300)) // старт: 500 (слот от B), готово: 800
    .done((results) => {
      console.log(results); // ['A', 'B', 'C'] на ~1000 мс
    });

  label_result_function_2.innerHTML = `${runner.running}`;
});

run_button_3.addEventListener('click', (event) => {
  event.preventDefault();
  label_result_function_3.innerHTML = `Старт`;
  fetchRetry('https://dummyjson.com/products', 3, 1000)
    .then((response) => {
      response.json();
    })
    .then((data) => {
      console.log('then((data))', data);
      if (data) {
        let mstr = data.map((item) => {
          return item.title;
        });
        const str = mstr.join(',');
        label_result_function_3.innerHTML = `${str}`;
      } else {
        label_result_function_3.innerHTML = `Нет данных`;
      }
    })
    .catch((error) => {
      console.error('Ошибка после всех попыток:', error);
      label_result_function_3.innerHTML = `Ошибка после всех попыток: ${error}`;
    });
});

function onInput(event) {
  console.log('Запрос к серверу:', event.target.value);
}

const debouncedOnInput = debounce(onInput, 500);
inputElement.addEventListener('input', debouncedOnInput);

run_button_5.addEventListener('click', (event) => {
  event.preventDefault();
  label_result_function_5.innerHTML = `Старт`;

  serialProcess([1, 2, 3, 4, 5], (el, index, list, done) => {
    console.log(`${el} start`);
    setTimeout(() => {
      console.log(`${el} end`);
      done(el * el);
    }, el * 100);
    label_result_function_5.innerHTML = `${el} end`;
  }).then((list) => {
    console.log(list);
    label_result_function_5.innerHTML = list;
  }); // [1, 4, 9, 16, 25]
});

/*************** */
run_button_My.addEventListener('click', async (event) => {
  event.preventDefault();
  label_result_function_My.innerHTML = `Старт`;

  label_result_function_My.innerHTML = await prog_my();
});
