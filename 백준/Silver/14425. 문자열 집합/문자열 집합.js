const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
const [nIdx, mIdx] = input.shift().split(' ').map(Number)
const set = new Set(input.slice(0, nIdx));
const checkSet = input.slice(nIdx, input.length)
console.log(checkSet.filter(v=>set.has(v)).length)
