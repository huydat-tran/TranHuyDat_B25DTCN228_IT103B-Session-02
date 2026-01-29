let isActive = true; //boolen
let isActivev2 = "true"; //string

console.log(typeof isActive);
console.log(typeof isActivev2);

let check = 5 == "5";
let checkv2 = 5 === "5";
let checkv3 = 5 != "5";

console.log(check);
console.log(checkv2);
console.log(checkv3);
// Câu điều kiện if else
let name = 20;
if (true) console.log(`Tôi đã đủ tuổi đi làm`);
else console.log(`Tôi đã đủ tuổi đi tù`);

// Toán tử logic

let diem = 9;
let tuoi = 20;

if (diem > 9 && tuoi > 18) console.log(`Đỗ đại học rồi`);
else console.log(`trượt`);

// switch case

let day = 10;

switch (day) {
  case 1:
    console.log(`Hôm nay là ngày 1`);
    break;
  case 2:
    console.log(`Hôm nay là ngày 2`);
    break;
  default:
    console.log(`Đẹp trai `);
    break;
}

// falsy
// null ,0,"", unidenfitife. false , null
