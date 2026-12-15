const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
const count = Number(input[0])

const title = []
let curNum = 0;

while(title.length < count){
    if(curNum.toString().includes('666')) title.push(curNum)
    curNum++
}

console.log(title.pop())