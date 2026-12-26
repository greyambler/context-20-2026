import { greet } from './geet/greet';
import { myBind } from './myBind/myBind';
import { User } from './User/User';

Function.prototype.myBind = myBind;
// greet.myBind = myBind;

const person = { name: 'Алиса' };
const greetAlice = greet.myBind(person, 'Привет');

const label_result_function = document.querySelector('#result-function');
const run_button = document.querySelector('#run-button');

const label_result_function_user = document.querySelector('#result-function-user');
const run_button_user = document.querySelector('#run-button-user');

run_button.addEventListener('click', (event) => {
  event.preventDefault();
  label_result_function.textContent = greetAlice('!');
});

run_button_user.addEventListener('click', (event) => {
  event.preventDefault();
  const u = new User();

  u.askName().askAge().showAgeInConsole().showNameInAlert();

  label_result_function_user.textContent = `Имя = "${u.name}" Возраст = "${u.age}"`;
});
