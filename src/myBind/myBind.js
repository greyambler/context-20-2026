export function myBind(context) {
  const fn = this;
  const args = Array.prototype.slice.call(arguments, 1);
  return function () {
    const arg = args.concat(arguments[0]);
    return fn.apply(context, arg);
  };
}
