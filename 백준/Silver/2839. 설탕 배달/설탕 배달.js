const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
const total = Number(input[0])

const answer = []
for(let i = Math.floor(total/5); i >=0; i--){
    const fiveKg = i
    const threeKg = Math.floor((total-fiveKg*5)/3)
    if(fiveKg * 5 + threeKg * 3 === total) answer.push(fiveKg + threeKg)
}

console.log(answer.sort((a,b)=> a-b)[0] ?? -1)