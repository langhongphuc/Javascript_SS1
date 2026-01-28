let nameBook = prompt("Nhập tên sách: ");
let numericalOrder = Number(prompt("Nhập số thứ tự: "));
let standardizationBook = nameBook.trim().toUpperCase();
let bookCode = "LIB - " + standardizationBook + " - " + numericalOrder;

console.log("Tên sách gốc: ", nameBook);
console.log("Mã sách sau chuẩn hóa: ", bookCode);