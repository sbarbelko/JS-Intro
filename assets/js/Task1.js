const productPrice = Number(prompt("Введіть ціну товару: "));
const productAmount = Number(prompt("Введіть кількість товару: "));

const price = productPrice * productAmount;

console.log(price);
alert("Загальна вартість: " + price);
