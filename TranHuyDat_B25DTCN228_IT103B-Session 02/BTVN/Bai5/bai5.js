let bookName = prompt(`Nhập tên sách`);
let status = prompt(`Tình trạng sách`);
bookStatus = status.toLowerCase();

let publishYear = Number(prompt(`Nhập năm xuất bản`));
let currentYear = new Date().getFullYear();
let year = currentYear - publishYear;

if (status === "có sẵn" && year <= 5) document.write(`Sách này mới và có sẵn`);
else if (status === "có sẵn" && year >= 5)
  document.write(`Sách này có sẵn nhưng đã lâu năm`);
else if (status === "đã mượn" && year <= 10)
  document.write(`Sách này đã mượn nhưng khá mới, có thể mượn lại sau`);
else if (status === "đã mượn" && year >= 10)
  document.write(`Sách này đã mượn và khá cũ`);
