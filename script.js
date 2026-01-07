// 1. ЗАВАНТАЖЕННЯ: Беремо дані з localStorage або створюємо базу з нуля
let savedData = localStorage.getItem("project0_library");
let myLibrary;

if (savedData) {
    // Якщо в пам'яті браузера щось є — перетворюємо текст назад у об'єкт
    myLibrary = JSON.parse(savedData);
} else {
    // Якщо порожньо — створюємо твій початковий архів
    myLibrary = {
        games: ["Thief", "L.A. Noire", "S.T.A.L.K.E.R."],
        books: ["1984", "Відьмак"],
        movies: ["Матриця", "Інтерстеллар"]
    };
}

// 2. ФУНКЦІЯ ОНОВЛЕННЯ ТА ЗБЕРЕЖЕННЯ
function updateDisplay() {
    // Виводимо масиви у відповідні елементи на сторінці
    document.getElementById("games-list").innerHTML = "<b>Ігри:</b> " + myLibrary.games.join(", ");
    document.getElementById("books-list").innerHTML = "<b>Книги:</b> " + myLibrary.books.join(", ");
    document.getElementById("movies-list").innerHTML = "<b>Фільми:</b> " + myLibrary.movies.join(", ");

    // Важливо! Зберігаємо оновлений стан у localStorage
    // Ключ: "project0_library", Значення: текст JSON
    localStorage.setItem("project0_library", JSON.stringify(myLibrary));
}

// 3. ФУНКЦІЯ ДОДАВАННЯ
function addNewItem() {
    let input = document.getElementById("task-input");
    // Дізнаємося, яку категорію обрав користувач (games, books чи movies)
    let category = document.getElementById("category-select").value; 
    let newItem = input.value;
    
    if (newItem !== "") {
        // Додаємо новий елемент саме в той масив, який обрано в списку
        myLibrary[category].push(newItem);
        input.value = ""; // Очищуємо поле
        updateDisplay();  // Перемальовуємо списки та зберігаємо
    }
}

// 4. ФУНКЦІЯ ВИДАЛЕННЯ ОСТАННЬОГО
function removeLastItem() {
    let category = document.getElementById("category-select").value;
    myLibrary[category].pop(); // Видаляємо останній елемент з обраної категорії
    updateDisplay();
}

// 5. РАНДОМАЙЗЕР (Що обрати?)
function suggestAnything() {
    // Склеюємо всі три масиви в один великий список для випадкового вибору
    let allItems = myLibrary.games.concat(myLibrary.books, myLibrary.movies);
    
    if (allItems.length > 0) {
        let index = Math.floor(Math.random() * allItems.length);
        document.getElementById("task-status").innerText = "Твій випадковий вибір: " + allItems[index];
    } else {
        document.getElementById("task-status").innerText = "Твій архів порожній!";
    }
}

// 6. ПРИВ'ЯЗКА КНОПОК ДО ФУНКЦІЙ
document.getElementById("add-btn").onclick = addNewItem;
document.getElementById("remove-btn").onclick = removeLastItem;
document.getElementById("random-btn").onclick = suggestAnything;

// Викликаємо один раз при завантаженні, щоб прибрати напис "завантаження..."
updateDisplay();