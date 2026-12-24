const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
const [pokemonCount, problemCount] = input.shift().split(' ').map(Number);
const pokemonArr = input.slice(0, pokemonCount)
const pokemonMap = new Map(pokemonArr.map((v,i)=>[v, i+1]))
const problemsArr = input.slice(pokemonCount, input.length)
const answer = []

problemsArr.map(v=>{
    if(!isNaN(Number(v))){
        answer.push(pokemonArr[Number(v-1)])
    }else{
        answer.push(pokemonMap.get(v.toString()))
    }
})

console.log(answer.join('\n'))