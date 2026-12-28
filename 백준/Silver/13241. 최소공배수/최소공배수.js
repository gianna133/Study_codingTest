const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
const [num1, num2] = input[0].split(' ').map(Number)
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a * b) / gcd(a, b);

console.log(lcm(num1, num2))            