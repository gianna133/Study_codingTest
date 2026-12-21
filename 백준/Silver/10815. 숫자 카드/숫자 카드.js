const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
const randCardSet = new Set(input[1].split(' ').map(Number))
const sanggeunCardArr = input[3].split(' ').map(Number)

console.log(sanggeunCardArr.map(v=>randCardSet.has(v) ? 1:0).join(' '))