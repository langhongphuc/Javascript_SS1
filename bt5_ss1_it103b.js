let nameBook = prompt("Nhập tên sách: ");
let publish = Number(prompt("Nhập năm xuất bản: "));
let now = Number(prompt("Nhập năm hiện tại: "));
let oldBook = now - publish;

console.log("Sách: ", nameBook);
console.log("Năm xuất bản: ", publish);
console.log("Tuổi của sách: ", oldBook);
