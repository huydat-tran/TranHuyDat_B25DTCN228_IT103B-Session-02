let currentYear = new Date().getFullYear();
let authorName = prompt(`Nhập tên tác giả`);
let publishYear = Number(prompt(`Nhập năm xuất bản của sách`));
let yearDate = currentYear - publishYear;

if (publishYear === currentYear) {
  document.write(`Đây là sách mới`);
} else if (yearDate <= 5) {
  document.write(`Sách khá mới`);
} else {
  document.write(`Đây là sách cũ`);
}
