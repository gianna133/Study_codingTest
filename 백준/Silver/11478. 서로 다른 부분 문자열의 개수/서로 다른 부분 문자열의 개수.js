const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
const alphabets = input[0].split('')
const numberOfCases = []

for(let i =0; i<alphabets.length; i++){
    for(let j=i+1; j< alphabets.length + 1; j++){
        numberOfCases.push(alphabets.slice(i,j).join(''))
    }
}

const answerSet = new Set(numberOfCases)
console.log(answerSet.size)