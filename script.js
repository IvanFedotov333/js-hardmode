"use strict";

let arr = [
  "23",
  "4356",
  "2909",
  "3742134",
  "22233423",
  "1223142",
  "9933598",
  "4909024",
  "2",
];
let firstNum = arr.filter(function (num) {
  return num[0] === "2" || num[0] === "4";
});
console.log(firstNum);

for (let n = 2; n <= 100; n++) {
  let simpleNum = true;
  for (let o = 2; o < n; o++) {
    if (n % o === 0) {
      simpleNum = false;
      break;
    }
  }
  if (simpleNum) {
    console.log(`Делители этого числа: 1 и ${n}`);
  }
}
