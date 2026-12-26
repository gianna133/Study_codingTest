const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
const numArr= input[1].split(" ").map(Number)
const sortedNumArr = [... new Set(numArr)].sort((a,b)=>a-b);
const map = new Map(sortedNumArr.map((v,i)=>[v,i]));

console.log(numArr.map(v=>map.get(v)).join(' '))

// const xArr = input[1].split(' ').map(Number)
// const sortedX = [...new Set(xArr)].sort((a,b)=>a-b)
// const abstractX = []

// console.log(sortedX)
// function findX(target){
//     let left = 0;
//     let right = sortedX.length -1;

//     while(left <= right){
//         const mid = Math.floor((left+right) / 2)

//         if(sortedX[mid] === target) return mid
//         if(sortedX[mid] < target){ 
//             left = mid + 1
//         }else {
//             right = mid -1
            
//         }
//     }

//     return -1
// }

// xArr.map(v=>{
//     const idx = findX(v);
//     if(idx === -1) abstractX    .push(0)
//     else abstractX.push(idx)
// })
// console.log(abstractX.join(' '))