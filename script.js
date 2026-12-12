/*
    switch - (конструкція вибору) - за допомогою якої можливо відслідити зміну в одній змінній
* */

let dayNumber = Math.floor(Math.random() * 7);  // 0 - 6
console.log("Number of day: ", dayNumber);

if(dayNumber == 0) {
    console.log("Пн")
} else if(dayNumber == 1) {
    console.log("Вт")
} else if(dayNumber == 6) {
    console.log("Нд")
}

switch (dayNumber) {

    case 0: {
        console.log("Пн");
        break;
    }
    case 1: {
        console.log("Вт");
        break;
    }
    case 2: {
        console.log("Ср");
        break;
    }
    case 3: {
        console.log("Чт");
        break;
    }
    case 4: {
        console.log("Пт");
        break;
    }
    case 5: {
        console.log("Сб");
        break;
    }
    case 6: {
        console.log("Нд");
        break;
    }
}

/*
 1. Відомий номер місяца. Вказати пору року.
 */

let montNumber = Math.floor(Math.random() * 12);
console.log("Number of month: ", montNumber);
switch (montNumber) {
    case 11:
    case 0:
    case 1: {
        console.log("Зима");
        break;
    }
    case 2:
    case 3:
    case 4: {
        console.log("Весна");
        break;
    }
    case 5:
    case 6:
    case 7: {
        console.log("Літо");
        break;
    }
    case 8:
    case 9:
    case 10: {
        console.log("Осінь");
        break;
    }
}


// 6, 7, 8, 9, 10, 11, 12, 13, 14
// 3, 0   suit
// Пики (♠)
// Трефы (♣)
// Бубны (♦)
// Червы (♥)

let cardNumber = Math.floor(Math.random() * 9) + 6;
let suit = Math.floor(Math.random() * 4);
console.log("Number of card: ", cardNumber);

switch (cardNumber) {
    case 6:
        console.log("6");
        break;
    case 7:
        console.log("7");
        break;
    case 8:
        console.log("8");
        break;
    case 9:
        console.log("9");
        break;
    case 10: {
        console.log("10");
        break;
    }
    case 11: {
        console.log("Валет");
        break;
    }
    case 12: {
        console.log("Дама");
        break;
    }
    case 13: {
        console.log("Король");
        break;
    }
    case 14: {
        console.log("Туз");
        break;
    }
}

switch (suit) {
    case 0:
        console.log("♠");
        break;
    case 1:
        console.log("♣");
        break;
    case 2:
        console.log("♦");
        break;
    case 3:
        console.log("♥");
        break;
}
//
//
let year = 1984 + Math.floor(Math.random() * (2176-1984));
console.log(year)
let elapsedYeas = year - 1984;
switch (elapsedYeas % 12) {
    case 0: {
        console.log("Крисак");
        break;
    }
    case 1: {
        console.log("Бик");
        break;
    }
    case 2: {
        console.log("Тигр");
        break;
    }
    case 3: {
        console.log("Заэць");
        break;
    }
    case 4: {
        console.log("Дракон");
        break;
    }
    case 5: {
        console.log("Змія");
        break;
    }
    case 6: {
        console.log("Кінь");
        break;
    }
    case 7: {
        console.log("Баран");
        break;
    }
    case 8: {
        console.log("Мавпа");
        break;
    }
    case 9: {
        console.log("Півень");
        break;
    }
    case 10: {
        console.log("Собака");
        break;
    }
    case 11: {
        console.log("Свиня");
        break;
    }
}

switch (elapsedYeas % 10) {
    case 0:
    case 1: {
        console.log("Зелений");
        break;
    }
    case 2:
    case 3: {
        console.log("Червоний");
        break;
    }
    case 4:
    case 5: {
        console.log("Жовтий");
        break;
    }
    case 6:
    case 7: {
        console.log("Білий");
        break;
    }
    case 8:
    case 9: {
        console.log("Чорний");
        break;
    }
}
//
//

let gradeNumber = Math.floor(Math.random() * 5) + 1;
console.log("", gradeNumber);
switch (gradeNumber) {
    case 5:
        console.log("Відмінно")
        break;

    case 4:
        console.log("Добре")
    break;

    case 3:
        console.log("Задовільно")
        break;

    case 2:
        console.log("Незадовільно");
        break;

    case 1:
        console.log("Дуже погано");
        break;
}
//
//
let colorNumber = Math.floor(Math.random() * 3);
switch (colorNumber) {
    case 0:
        console.log("red");
        console.log("Стій!");
        break;


    case 1:
        console.log("yellow")
        console.log("Приготуйся!")
        break;

    case 2:
        console.log("green")
        console.log("Можна Йти")
        break;

}
//
//
let chatbotNumber = Math.floor(Math.random() * 5);
switch (chatbotNumber) {
    case 0:
        console.log("hello")
        console.log("Привіт!")
        break;

    case 1:
        console.log("how are you")
        console.log("У мене все добре!")
        break;

    case 2:
        console.log("bye")
        console.log("До побачення!")
        break;

    case 3:
        console.log("thanks")
        console.log("Будь ласка!")
        break;

    case 4:
        console.log("невідоме повідомлення")
        console.log("Я не розумію")
        break;
}
let transportNumber = Math.floor(Math.random() * 3);
switch (transportNumber) {
    case 0:
        console.log("car")
        console.log("bus")
        console.log("truck")
        console.log("Наземний транспорт")
        break;

    case 1:
        console.log("plane")
        console.log("helicopter")
        console.log("Повітряний транспорт")
        break;

    case 2:
        console.log("ship")
        console.log("boat")
        console.log("Водний транспорт")
         break;

}

let month = Math.floor(Math.random() * 12) + 1; // числа от 1 до 12
let year1 = 2024;

switch (month) {
    case 2: // февраль — 2-й месяц
        console.log("Лютий")
        if (year1 % 4 === 0) {
            console.log("29 днів");
        } else {
            console.log("28 днів");
        }
        break;

    case 1:
        console.log("Січень")
        console.log("31 днів")
        break;

    case 3:
        console.log("Березень")
        console.log("31 днів")
        break;

    case 4:
        console.log("Квітень")
        console.log("30 днів")
        break;

    case 5:
        console.log("Травень")
        console.log("31 днів")
        break;

    case 6:
        console.log("Червень")
        console.log("30 днів")
        break;

    case 7:
        console.log("Липень")
        console.log("31 днів")
        break;

    case 8:
        console.log("Серпень")
        console.log("31 днів")
        break;

    case 9:
        console.log("Вересень")
        console.log("30 днів")
        break;

    case 10:
        console.log("Жовтень")
        console.log("31 днів")
        break;

    case 11:
        console.log("Листопад")
        console.log("30 днів")
        break;

    case 12:
        console.log("Грудень")
        console.log("31 днів")
        break;
}

let amountNumber = 10;
let currency = "USD";
switch (currency) {
    case "USD":
        console.log(amountNumber * 42 + "грн,");
        break;

    case "EUR":
        console.log(amountNumber * 49 + "грн,");
        break;

    case "PLN":
        console.log(amountNumber * 11 + "грн,")
        break;
        default:
            console.log("Невідома валюта");
}
let dish = Math.floor(Math.random() * 6); // числа от 1 до 12
switch (dish) {
    case 0:
        console.log("pizza")
        console.log("200 грн")
        break;

    case 1:
        console.log("burger")
        console.log("150 грн")
        break;

    case 2:
        console.log("sushi")
        console.log("300 грн")
        break;

    case 3:
        console.log("pasta")
        console.log("180 грн")
        break;

    case 4:
        console.log("salad")
        console.log("120 грн")
        break;
}