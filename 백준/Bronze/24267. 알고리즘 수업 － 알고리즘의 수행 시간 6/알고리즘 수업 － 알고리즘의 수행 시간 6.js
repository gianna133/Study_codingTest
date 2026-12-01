const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");

const n = BigInt(input[0])
console.log(`${(n*(n-1n)*(n-2n))/6n}\n3`)