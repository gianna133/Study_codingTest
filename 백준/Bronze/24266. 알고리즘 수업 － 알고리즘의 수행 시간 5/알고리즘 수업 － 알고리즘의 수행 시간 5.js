const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");

console.log(`${(BigInt(input[0]))**3n}\n3`)