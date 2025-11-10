let arr = [1, 2, 3, 4, 5, 6, 7, 8];
let search = Number(prompt("Nhập vào số cần tìm: "));
// Cách 1
// let hasNumber = false;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] === search) {
//     hasNumber = true;
//   }
// }
// if (hasNumber) {
//   alert("Bingo");
// } else {
//   alert("Chúc bạn may mắn lần sau");
// }
//Cách 2
// if (arr.includes(search)) {
//   alert("Bingo");
// } else {
//   alert("Chúc bạn may mắn lần sau");
// }
// Cách 3
if (arr.indexOf(search) !== -1) {
  alert("Bingo");
} else {
  alert("Chúc bạn may mắn lần sau");
}
