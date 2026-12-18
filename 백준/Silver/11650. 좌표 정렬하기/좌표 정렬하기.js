const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
input.shift()
const coords = input.map(v=>v.split(' '))
const sortedCoords = coords.sort((a,b)=> a[0] === b[0] ? a[1] - b[1] : a[0] - b[0])
console.log(sortedCoords.map(v=>v.join(' ')).join('\n'))           