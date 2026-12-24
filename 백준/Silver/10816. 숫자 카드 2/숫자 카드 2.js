const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n"); 
const checkList = input[3].split(' ').map(Number)
const sgCard = input[1].split(' ').map(Number)
const sgCardMap = sgCard.reduce((acc, cur)=>{
    acc.set(cur, acc.has(cur)? acc.get(cur)+1 : 1)
    return acc
}, new Map())

console.log(checkList.map(v=>sgCardMap.has(v) ? sgCardMap.get(v) : 0).join(' '))