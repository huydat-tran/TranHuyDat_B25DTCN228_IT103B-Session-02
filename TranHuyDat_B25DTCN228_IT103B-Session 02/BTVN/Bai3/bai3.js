let bookName = prompt(`Nhập tên sách`);
let genreOfBook = prompt("Nhập thể loại sách");
let bookStatus = prompt(`Nhập tình trạng sách`);

let genre = genreOfBook.toLowerCase();
let status = bookStatus.toLowerCase();

if (genre === "khoa học" || genre === "lịch sử") {
  if (status === "có sẵn") document.write(`Sách có sẵn`);
  else document.write(`Sách không có sẵn`);
} else if (genre === "văn học" || genre === "truyện")
  document.write(`Sách này có thể đọc giải trí`);
else document.write(`Khê`);
