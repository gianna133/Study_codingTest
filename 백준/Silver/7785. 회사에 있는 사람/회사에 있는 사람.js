const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
const log = input.map(v=>v.split(' '))
const logSet = new Set()

log.map(v=> {
    if(v[1] === 'enter'){ logSet.add(v[0])}
    if(v[1] === 'leave' && logSet.has(v[0])){ logSet.delete(v[0])}
})

console.log([...logSet].sort().reverse().join('\n'))