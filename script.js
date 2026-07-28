
let score = 0;
let scoreElement = document.querySelector('.discovered-button');

// Знаходимо всі картки тварин
let cards = document.querySelectorAll('.species-card');

// Додаємо реакцію на клік кожній картці
cards.forEach(function(card) {
    card.onclick = function() {
        // Збільшуємо лічильник на 1
        score = score + 1;

        // Оновлюємо текст лічильника на сторінці
        scoreElement.innerHTML = 'Discovered species: ' + score;

        // Виділяємо картку рамкою та змінюємо фон
        card.style.border = '3px solid #00CED1';
        card.style.backgroundColor = '#E0F7FA';

        // Перевіряємо в консолі, що все спрацювало
        console.log('Відкрито тварин: ' + score);
    };
});

// Перемикання табів "Глибини океану"
let depthButtons = document.querySelectorAll('.depths-button');
let depthPanels = document.querySelectorAll('.depths-description');

depthButtons.forEach(function(button, index) {
    button.onclick = function() {
        // Знімаємо активний стан з усіх кнопок і панелей
        depthButtons.forEach(function(btn) {
            btn.classList.remove('active-button');
        });
        depthPanels.forEach(function(panel) {
            panel.classList.remove('active-tab');
        });

        // Активуємо кнопку та панель, що відповідають одна одній за індексом
        button.classList.add('active-button');
        depthPanels[index].classList.add('active-tab');
    };
});
