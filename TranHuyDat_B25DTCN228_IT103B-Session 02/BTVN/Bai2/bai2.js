let quantity = Number(prompt(`Nhập số lượng sách trong thư viện`));

if (quantity < 10) document.write(`Thư viện có ít sách`);
else if (quantity <= 20) document.write(`THuw viện có số lượng sách vừa đủ`);
else document.write(`Thư viện có nhiều sách`);
