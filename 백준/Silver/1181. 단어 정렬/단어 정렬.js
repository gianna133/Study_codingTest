const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
input.shift() 
const words = new Set(input)
console.log([...words]
    .sort((a,b)=> a.length === b.length? a.localeCompare(b, 'en') : a.length - b.length)
    .join('\n')
)