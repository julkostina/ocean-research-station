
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
