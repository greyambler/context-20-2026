export function forceConstructor(name, age) {
  if (!new.target) {
    return new forceConstructor(name, age);
  }

  this.name = name;
  this.age = age;
}
