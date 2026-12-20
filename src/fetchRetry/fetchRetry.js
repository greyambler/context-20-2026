const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchRetry(url, retries = 3, delay = 1000) {
  let lastError;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status} ${response.statusText}`);
      }

      return response; // успех — результат как у обычного fetch
    } catch (error) {
      lastError = error;

      // после последней попытки ждать не нужно
      if (attempt < retries) {
        await sleep(delay);
      }
    }
  }

  throw lastError; // все попытки исчерпаны
}
