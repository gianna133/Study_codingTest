const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
const n = Number(input[0])
const answers = [];
for(let i = n-1; i >= 1; i--){
    const numbers = i.toString().split('')
    const sumOfEachNumbers = numbers.reduce((acc,cur)=> Number(acc)+Number(cur), 0)
    if(sumOfEachNumbers + i === n){
        answers.push(i)
    }
}

console.log(answers.length !== 0 ? answers.sort((a,b)=> a-b)[0] : 0)