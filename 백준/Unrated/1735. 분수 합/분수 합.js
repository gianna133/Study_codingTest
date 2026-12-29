const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
const [num1Top, num1Btm] = input[0].split(' ').map(Number)
const [num2Top, num2Btm] = input[1].split(' ').map(Number)
const gcd = (a, b)=> b === 0 ? a : gcd(b, a%b)
const lcm = (a, b)=> (a*b)/gcd(a,b);

let btmValue = lcm(num1Btm, num2Btm)
let topValue = num1Top * Math.floor(btmValue/num1Btm) + num2Top * Math.floor(btmValue/num2Btm)
let i = gcd(topValue, btmValue)
while (i !== 1){
    btmValue = Math.floor(btmValue / i)
    topValue = Math.floor(topValue / i)
    i = gcd(topValue, btmValue)
}
console.log(topValue, btmValue)