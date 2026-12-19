const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
input.shift() 
console.log(input
    .sort((a,b) => parseInt(a, 10) - parseInt(b, 10))
    .join('\n')
)