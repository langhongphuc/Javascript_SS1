// Khai báo các biến cần thiết
let bookName = "Lập trình web với Javascript"; // Tên sách
let authorName = "Nguyễn Văn A"; // Tên tác giả
let publish = 2022; // Năm xuất bản
let price = 100000; // Giá
let quantity = 100; // Số lượng trong kho

// Chuẩn hóa dữ liệu
// Tên sách: Loại bỏ khoảng trắng thừa ở 2 đầu (trim) và chuyển tất cả thành chữ in hoa
bookName.trim(); // Loại bỏ khoảng trắng ở đầu và cuối
bookName.toUpperCase();
console.log("Chuỗi sau khi loại bỏ khoảng trắng và chuyển thành in hoa: ", bookName.trim().toUpperCase(),);

// Tên tác giả: Chuyển thành chữ in hoa
console.log("Tên tác giả sau khi chuyển thành chuỗi in hoa: ", authorName.toUpperCase(),);

// Tạo mã định danh
console.log("3 ký tự đầu tên tác gải: ", authorName.slice(0, 3));
console.log("Năm xuất bản: ", publish);
console.log("Số ngẫu nhiên từ 1 đến 1000: ", Math.ceil(Math.random() * 1000));

let bookCode = `${authorName.slice(0, 3)}${publish}-${Math.ceil(Math.random() * 1000)}`;

console.log("Mã sách: ", bookCode);

// Tính toán số liệu
console.log("Thời gian hiện tại: ", new Date());
// Lấy ra năm
let year = new Date().getFullYear();
let month = new Date().getMonth();
let day = new Date().getDate();
let hour = new Date().getHours();
let minute = new Date().getMinutes();
let second = new Date().getSeconds();

console.log("Năm hiện tại: ", year);
console.log("Tháng hiện tại: ", month);

// Tính tuổi sách
let bookAge = year - publish;
console.log("Tuổi của sách: ", bookAge);

// Tính tổng giá trị
let totalPrice = price * quantity;
console.log("Tổng giá trị của kho sách: ", totalPrice);

// In ra phiếu nhập kho
console.log(`
    --- PHIẾU NHẬP KHO ---
        Mã sách: ${bookCode}
        Tên sách: ${bookName.trim().toUpperCase()}
        Tác giả: ${authorName.toUpperCase()}
        Năm xuất bản: ${publish}
        Tuổi sách: ${bookAge}
        Tổng giá trị: ${totalPrice} VND
        Ngăn kệ gợi ý: Kệ số ${Math.ceil(Math.random() * 10)} (Số ngẫu nhiên từ 1-10 tạo ra bằng Math Object)
`)