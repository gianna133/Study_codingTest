const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
const sortedArr = input.sort((a,b)=> a-b).map(Number)
console.log(`${sortedArr.reduce((acc, cur)=> acc+cur)/sortedArr.length}\n${sortedArr[2]}`)