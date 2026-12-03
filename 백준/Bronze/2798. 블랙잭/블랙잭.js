const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");

const [count, target] = input[0].split(' ').map(Number)
const cards = input[1].split(' ').map(Number)
const candidates = [];
for(let i =0; i <= count - 3; i++){
    for(let j = i+1; j<= count - 2; j++){
        for(let k = j+1; k <= count -1; k++){
            const sum = cards[i] + cards[j] + cards[k]
            if(sum <= target) {
                candidates.push(sum)
            }
        }
    }
}

console.log(candidates.sort((a,b)=>b-a)[0])