const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
input.shift()

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a * b) / gcd(a, b);

const answer = input.map(v=>{
    const [num1, num2] = v.split(' ').map(Number)
    return lcm(num1, num2)
})

console.log(answer.join('\n'))