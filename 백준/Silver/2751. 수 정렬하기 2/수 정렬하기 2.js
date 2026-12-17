const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n").map(Number);
input.shift()
input.sort((a,b)=>a-b)
console.log(input.join('\n'))