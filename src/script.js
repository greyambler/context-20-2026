import { greet } from './geet/greet';
import { myBind } from './myBind/myBind';

Function.prototype.myBind = myBind;
// greet.myBind = myBind;

const person = { name: 'Алиса' };
const greetAlice = greet.myBind(person, 'Привет');

const label_result_function = document.querySelector('.result-function');
const run_button = document.querySelector('#run-button');

run_button.addEventListener('click', (event) => {
  event.preventDefault();
  label_result_function.textContent = greetAlice('!');
});

console.log(greetAlice('!')); // Ожидаемый результат: "Привет, Алиса!"
