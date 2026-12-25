const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
input.shift();
const setA = new Set(input[0].split(" ").map(Number))
const setB = new Set(input[1].split(" ").map(Number))

const diffA = [...setA].filter(v=>!setB.has(v)).length
const diffB = [...setB].filter(v=>!setA.has(v)).length

console.log(diffA + diffB)