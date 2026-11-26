const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");

console.log(`${(Number(input[0]))*(Number(input[0])-1)/2}\n2`)