const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");

const [a1, a0] = input[0].split(' ').map(Number);
const c = Number(input[1])
const n0 = Number(input[2])

if((a1-c)*n0+a0 <=0 && a1 <= c){
    console.log(1)
}else{
    console.log(0)
}