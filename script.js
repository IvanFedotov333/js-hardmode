const num = 266219;
const numbers = num.toString().split("");

let count = 1;
for (let i = 0; i < numbers.length; i++) {
  count *= parseInt(numbers[i]);
}
console.log(count);

const cubedCount = count ** 3;

console.log(cubedCount.toString().substring(0, 2));
