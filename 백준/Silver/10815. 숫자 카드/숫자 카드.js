const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
const randCardSet = (input[1].split(' ').map(Number)).sort((a,b)=>a-b)
const sanggeunCardArr = input[3].split(' ').map(Number)

//console.log(sanggeunCardArr.map(v=>randCardSet.has(v) ? 1:0).join(' '))



const answer= sanggeunCardArr.map(v=>{
    let left = 0;
    let right = randCardSet.length -1 
    
    while(left <= right){
        let mid = Math.floor((left+right)/2)
        if(randCardSet[mid] === v) return 1
        if(randCardSet[mid] < v){ 
            left = mid + 1
        } else{
            right = mid - 1 
        }
    }
    return 0
})

console.log(answer.join(' '))