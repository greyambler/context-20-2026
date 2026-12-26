export function myBind(context) {
  const fn = this;
  const args = Array.prototype.slice.call(arguments, 1);

  return function () {
    // const arg = args.concat(arguments[0]);
    //'Зачем нужно ловить что-то еще если задача поставлена именно так?';
    // Сама функция конечно более универсальная.
    const arg = args.concat(Array.prototype.slice.call(arguments));

    return fn.apply(context, arg);
  };
}
