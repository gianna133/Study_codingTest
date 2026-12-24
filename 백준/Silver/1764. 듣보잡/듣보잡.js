const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n"); 
const [notHeardCount, notSeenCount] = input.shift().split(' ').map(Number);
const notHeardSet = new Set(input.slice(0, notHeardCount))
const notSeenSet = new Set(input.slice(notHeardCount, input.length))
const answer = notHeardSet.size > notSeenSet.size ? 
    [...notSeenSet].filter(v=>notHeardSet.has(v)) : 
    [...notHeardSet].filter(v=>notSeenSet.has(v))
    
console.log(`${answer.length}\n${answer.sort().join('\n')}`)