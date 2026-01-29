let bookName = prompt(`Nhập tên sách`);
let status = prompt(`Tình trạng sách`);
bookStatus = status.toLowerCase();
let card = prompt(`Đã có thẻ thư viện chưa`);
cardStatus = card.toLowerCase();
let time = Number(prompt(`Số ngày mượn`));

if (bookStatus === "có sẵn") {
  if (cardStatus === "có")
    document.write(`Chúc mừng, bạn có thể mượn sách này`);
  else if (cardStatus === "không") document.write(`troll`);
  else document.write(`Thông tin ko hợp lệ`);
} else if (bookStatus === "đã mượn" && time <= 30) {
  if (cardStatus === "có")
    document.write(`Sách đang được mượn, vui lòng đợi đến khi trả lại`);
  else if (cardStatus === "không")
    document.write(`Bạn không thể mượn sách nếu không có thẻ thư viện`);
  else document.write(`Thông tin ko hợp lệ`);
} else document.write(`Thông tin ko hợp lệ`);
