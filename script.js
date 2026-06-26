const num = 266219;
const numbers = num.toString().split("");

let count = numbers.reduce((accumulator, currentNum) => {
  return accumulator * parseInt(currentNum);
}, 1);
console.log(count);

const cubedCount = count ** 3;
console.log(cubedCount.toString().substring(0, 2));
