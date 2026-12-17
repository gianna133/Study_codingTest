const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
const [total, cutline] = input[0].split(' ').map(Number);
const scores = input[1].split(' ').sort((a,b)=> b-a)
console.log(scores[cutline-1])