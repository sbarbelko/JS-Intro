// const name = prompt("Введіть ім'я");
// const surname = prompt("Введіть прізвище");
// const profession = prompt("Введіть спеціальність");
// const course = Number(prompt("Введіть курс"));
// const average = Number(prompt("Введіть середній бал"));

// alert("ПІБ: " + name + " " + surname);
// alert("Спеціальність: " + profession);
// alert("Курс: " + course);
// alert("Середній бал: " + average);

// console.log(
//   "Тип name:",
//   typeof name,
//   ", тип surname:",
//   typeof surname,
//   ", тип profession:",
//   typeof profession,
//   ", тип course:",
//   typeof course,
//   ", тип average:",
//   typeof average,
// );

const isStudent = true;
const hasPaid = true;
const isMentor = false;

if ((isStudent && hasPaid) || (isMentor && hasPaid)) {
  alert("Вітаємо, Ви маєте доступ до курсу!");
} else {
  console.log("Доступ відхилено((");
}
