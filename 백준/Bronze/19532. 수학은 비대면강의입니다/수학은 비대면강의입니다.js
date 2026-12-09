const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");
const [a,b,c,d,e,f] = input[0].split(' ').map(Number);


for(let tempX = -999; tempX<= 999; tempX++){
   for(let tempY = -999; tempY <= 999; tempY++){
        if(a*tempX + b*tempY === c && d*tempX + e*tempY===f){
            console.log(tempX, tempY)
            break
        }
   }
}