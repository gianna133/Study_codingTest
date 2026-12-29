    const fs = require("fs");
    const input = fs.readFileSync(0, "utf-8").trim().split("\n").map(Number);
    input.shift()

    const marginList = [...new Set(input.map((v, i)=> i+1 !== input.length ? Number(input[i+1])-v : -1))]
    marginList.pop()

    const gcd = (a,b) => b===0 ? a : gcd(b, a%b)
    const gap = marginList.reduce((acc,cur)=> gcd(acc, cur))

    console.log(Math.ceil((input[input.length-1] - input[0])/gap)- input.length + 1)