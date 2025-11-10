let numbers = [];
let odd_sum = 0;
let even_sum = 0;
for (let i = 0; i < 10; i++) {
  numbers.push(Math.floor(Math.random() * 20));
}
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    even_sum += numbers[i];
  } else {
    odd_sum += numbers[i];
  }
}
console.log(numbers);
console.log(`Tổng số chẵn: ${even_sum}`);
console.log(`Tổng số lẻ: ${odd_sum}`);
