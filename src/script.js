import { forceConstructor } from './ForceConstructor/forceConstructor';
import { greet } from './geet/greet';
import { myBind } from './myBind/myBind';
import { user } from './User/user';
// import { user } from './User/User';

Function.prototype.myBind = myBind;
// greet.myBind = myBind;

const person = { name: 'Алиса' };
const greetAlice = greet.myBind(person, 'Привет');

const label_result_function = document.querySelector('#result-function');
const run_button = document.querySelector('#run-button');

const label_result_function_user = document.querySelector('#result-function-user');
const run_button_user = document.querySelector('#run-button-user');

const label_result_function_force = document.querySelector('#result-function-force');
const run_button_force = document.querySelector('#run-button-force');

run_button.addEventListener('click', (event) => {
  event.preventDefault();
  label_result_function.textContent = greetAlice('!');
});

run_button_user.addEventListener('click', (event) => {
  event.preventDefault();
  const u = new user();

  u.askName().askAge().showAgeInConsole().showNameInAlert();

  label_result_function_user.textContent = `Имя = "${u.name}" Возраст = "${u.age}"`;
});

run_button_force.addEventListener('click', (event) => {
  event.preventDefault();

  const s = new forceConstructor('Сергей', 33);
  const k = new forceConstructor('Коля', 23);

  label_result_function_force.textContent = `Имя = "${s.name}" Возраст = "${s.age}", Имя = "${k.name}" Возраст = "${k.age}"`;
});
