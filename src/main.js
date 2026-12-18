import './style.css';

document.querySelector('#app').innerHTML = `
<div class="first">
      <header>
        <div class="container header-container">
          <h1>Task for 22</h1>
        </div>
      </header>

      <main class="container">
        <h2>Решить задачи на асинхронность</h2>
        <ul>
          <li>в репозитории прошлого задания сделать новую ветку</li>
          <li>решить предложенный набор задач (и покрыть их тестами от 50%)</li>
          <li>открыть PR с релеватными изменениямяи</li>
          <li>сделать ревью 1 PR другого студента</li>
        </ul>

        <script type="module" src="src/script.js"></script>
      </main>
      <footer>
        <div class="container">
          <p>№ - 30 17/12/2026</p>
          <p>
            Итоги по синтаксису JS. Что делать, если что-то не работает? Где искать документацию и
            помощь. Решение вопросов по текущим домашним заданиям
          </p>
        </div>
      </footer>
    </div>
</div>
`;
