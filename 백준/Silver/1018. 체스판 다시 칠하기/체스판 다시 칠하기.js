    const fs = require("fs");
    const input = fs.readFileSync(0, "utf-8").trim().split("\n");
    const [x, y] = input.shift().split(' ').map(Number);
    const LIMIT = 8

    const paintCounts = [];

    for(let i = 0; i + LIMIT <= x; i++){    
        for(let j = 0; j + LIMIT <= y; j++){
        checkWholeBoard(i, j)
        }    
    }


    console.log(paintCounts.sort((a,b)=>a-b)[0])


    function checkWholeBoard(i, j){
        let cnt = 0;
        for(let k = 0; k < LIMIT; k++){    
            for(let l = 0; l < LIMIT; l++){
            const expected = (k + l) % 2 === 0 ? 'B' : 'W'
            if(input[k + i][l + j] !== expected) cnt++;
            }
        }

        paintCounts.push(Math.min(cnt, 64 - cnt))
    }