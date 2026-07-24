const productPrice = Number(prompt("Введіть ціну товару: "));
const productAmount = Number(prompt("Введіть кількість товару: "));
const price = productPrice * productAmount;
let discount = 0;

alert("Загальна вартість: " + price);

if (price >= 800) {
  discount = 0.05;
} else if (price >= 500) {
  discount = 0.03;
}

const finalPrice = price - discount * price;

alert("Знижка = " + discount * 100 + "%");
alert("Загальна сума після знижки = " + finalPrice);
