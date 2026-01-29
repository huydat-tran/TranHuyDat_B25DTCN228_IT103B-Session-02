let bookName = prompt(`Nhập tên sách`);
let customer = prompt(`Tên người mượn`);
let rate = Number(prompt(`Mức độ yêu thích 1-5`));

if (rate <= 2) document.write(`Sách này bạn có thể cân nhắc mượn lại sau`);
else if (rate === 3) document.write(`Sách này khá ổn, có thể mượn`);
else document.write(`Đây là cuốn sách yêu thích bạn hãy chọn`);
