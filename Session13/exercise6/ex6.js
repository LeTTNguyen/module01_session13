let numbers = [];

for (let i = 0; i < 10; i++) {
  numbers.push(Math.floor(Math.random() * 10));
}

console.log(numbers);

let k = Number(prompt("Nhập vào một số nguyên: "));
let count = 0;
if (numbers.includes(k) === false) {
  console.log("Số bạn nhập vào không có trong mảng");
}

for (let j = 0; j < numbers.length; j++) {
  if (numbers[j] === k) {
    count++;
  }
}
console.log("Số bạn nhập vào xuất hiện " + count + " lần trong mảng");
