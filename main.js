function runEventLoopTasks() {
  const button = document.querySelector('#main__bth'); // кнопочка
  const text = document.querySelector('#main__text'); // текст в p

  // эмулирую первую макрозадачу через setTimeout
  setTimeout(() => {
    text.textContent = 'МАКРО задача 1: старт (изменение стиля)';

    // Микрозадача Promise
    Promise.resolve().then(() => {
      text.textContent = 'Микро задача 1: выполнена (воу)';
      console.log('Микро задача 1.1: выполнена обновление текста');
    });

    // Рендер: изменение стиля кнопки
    button.style.backgroundColor = 'yellow';
    button.style.color = 'black';

    console.log('МАКРО задача 1: запущена');
  }, 2000); // СетТаймаут на 2 секунды

  // тут вторая макрозадача
  setTimeout(() => {
    text.textContent = 'МАКРО задача 2: старт (две микрозадачи)';

    Promise.resolve().then(() => {
      text.textContent = 'Микро задача 2.1: первая в цепочке';
      console.log('Микро задача 2.1: выполнена');

      Promise.resolve().then(() => {
        text.textContent = 'Микро задача 2.2: вторая в цепочке';
        console.log('Микро задача 2.2: выполнена');
      });
    });

    console.log('МАКРО задача 2: запущена');
  }, 2500);

  // тут третья макрозадача
  setTimeout(() => {
    text.textContent = 'МАКРО задача 3: старт (изменение текста кнопки)';

    Promise.resolve().then(() => {
      text.textContent = 'Микро задача 3: выполнена (см. Console в devtools)';
      console.log('Микро задача 3.1: выполнена');
    });

    // Рендер: изменение текста и стиля кнопки
    button.textContent = 'Готово!';
    button.style.backgroundColor = 'blue';
    button.style.color = 'white';


    console.log('МАКРО задача 3: запущена');
  }, 3500);

  // Начальный текст пусть будет таким
  text.textContent = 'СТАРТУЕМ: Запуск МАКРО-задач...';
}

// Обработчик клика // Клик - это у нас МАКРО задача по сути. Вешаю слушатель
document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('#main__bth');
  button.addEventListener('click', () => {
    button.style.opacity = '0.7';
    runEventLoopTasks();
  });
});

