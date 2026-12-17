const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
input.shift()
const sortedArr = input.sort((a,b)=> a-b)
sortedArr.map(v=>console.log(Number(v)))