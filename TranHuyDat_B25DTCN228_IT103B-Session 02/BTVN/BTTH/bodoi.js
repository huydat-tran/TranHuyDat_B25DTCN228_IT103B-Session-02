let userName = prompt("Nhập tên người dùng:");
let role = prompt("Nhập vai trò (admin / student / guest):");
role = role.toLowerCase();
let balance = Number(prompt("Nhập số dư tài khoản thẻ:"));

let cardStatus = prompt("Nhập trạng thái thẻ (true nếu hoạt động):");
cardStatus = cardStatus === "true";
let overdueDays = Number(prompt("Nhập số ngày quá hạn trả sách:"));

switch (role) {
  case "admin":
    console.log(`Chào admin`);
    break;
  case "student":
    console.log(`Chào cháu`);
    break;
  case "guest":
    console.log(`Chỉ có thể đọc tại chỗ`);
    break;
  default:
    console.log(`Lỗi`);
    break;
}

let canBorrow = true;

if (!cardStatus) canBorrow = false;
else if (balance <= 0) canBorrow = false;
else if (!userName) canBorrow = false;
else if (!(role === "admin" || role === "student")) canBorrow = false;

let result = ``;
if (canBorrow) {
  result = "Đủ điều kiện mượn sách";
} else {
  result = `Không đủ điều kiện mượn sách`;
}
let price = 0;
let returnStatus = "";
if (overdueDays === 0) returnStatus = "Cảm ơn bạn đã trả sách đúng thời hạn";
else if (overdueDays <= 5) {
  price = overdueDays * 5000;
  returnStatus = `Quá hạn ${overdueDays} ngày`;
} else if (overdueDays <= 10) {
  price = overdueDays * 10000;
  returnStatus = `Quá hạn ${overdueDays} ngày`;
} else {
  price = 200000;
  returnStatus = `TÀI KHOẢN BỊ KHÓA`;
}
console.log(`---- Hệ thống mượn trả sách ----`);
console.log(`Người dùng: ${userName}`);
console.log(`Quyền hạn: Chào cháu, bạn có thể mượn sách`);
console.log(`Kết quả mượn: ${result}`);
console.log(`Tinhf trạng trả sách:  ${returnStatus}`);
console.log(`Tiền phạt: ${price}`);
