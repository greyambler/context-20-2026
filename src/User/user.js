export class user {
  constructor() {
    this.name = '';
    this.age = null;
  }

  askName() {
    this.name = prompt('Как вас зовут?');
    return this;
  }

  askAge() {
    this.age = prompt('Сколько вам лет?');
    return this;
  }

  showAgeInConsole() {
    console.log(`Возраст: ${this.age}`);
    return this;
  }

  showNameInAlert() {
    alert(`Ваше имя: ${this.name}`);
    return this;
  }
}
