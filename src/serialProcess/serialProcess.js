export function serialProcess(list, handler) {
  return new Promise((resolve) => {
    const results = new Array(list.length);

    function processAt(index) {
      // Все элементы обработаны — резолвим промис
      if (index === list.length) {
        return resolve(results);
      }

      handler(list[index], index, list, (result) => {
        results[index] = result;
        processAt(index + 1); // следующий элемент — только после done
      });
    }

    processAt(0);
  });
}
