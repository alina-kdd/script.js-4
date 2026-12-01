 задание №1
 
 for (let i = 1; i <= 50; i++) {
  console.log(i);
}
console.log("Цикл завершён");

задание №2

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(${i} - Чётное);
  } else {
    console.log(${i} - Нечётное);
  }
}

задание №3

let sum = 0;
let i = 1;

while (i <= 100) {
  sum += i;
  i++;
}

console.log(Сумма чисел от 1 до 100: ${sum});

задание №4

let number = 7;

for (let i = 1; i <= 10; i++) {
  console.log(${number} x ${i} = ${number * i});
}

задание №5

et count = 10;

do {
  console.log(count);
  count--;
} while (count >= 1);

console.log("Старт!");

задание №6

for (let i = 1; i <= 30; i++) {
  if (i % 5 === 0 && i !== 30) {
    continue;
  }
  console.log(i);
}

задание №7

for (let i = 1; i <= 100; i++) {
  if (i === 35) {
    break;
  }
  console.log(i);
}

задание №8

let totalStudents = 10;
let present = 0;
let absent = 0;

for (let i = 1; i <= totalStudents; i++) {
  if (i === 3 || i === 6 || i === 9) {
    console.log(Студент №${i} - отсутствует);
    absent++;
  } else {
    console.log(Студент №${i} - присутствует);
    present++;
  }
}

console.log("");
console.log(Всего студентов: ${totalStudents});
console.log(Присутствуют: ${present});
console.log(Отсутствуют: ${absent});

задание №9

for (let row = 0; row < 4; row++) {
  let line = "";
  for (let col = 0; col < 6; col++) {
    line += "*";
  }
  console.log(line);
}

задание №10

let points = 0;
let completedTasks = 0;

while (points < 100) {
  completedTasks++;
  points += 10;
  console.log(Задание ${completedTasks} - ${points} баллов);
}

console.log(Всего выполнено заданий: ${completedTasks});
console.log(Итоговый балл: ${points});