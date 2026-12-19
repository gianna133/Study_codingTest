const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
input.shift() 
console.log(input
    .map(v=>v.split(' '))
    .sort((a,b) => Number(a[0]) - Number(b[0]))
    .map(v=> v.join(" "))
    .join('\n')
)