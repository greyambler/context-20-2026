// await-friendly окружение
export async function prog_my() {
  let response = await fetch('https://jsonplaceholder.typicode.com/users');

  let jsonData = await response.json();
  console.log(jsonData);
  let mstr = jsonData.map((item: any) => {
    return item.name;
  });
  const str = mstr.join(',');
  return str;
}
