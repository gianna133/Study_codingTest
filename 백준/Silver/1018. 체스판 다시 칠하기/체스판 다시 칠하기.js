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
    let chessBoard = input.map(v=>v.split(''))
    let currentPaintCount = 0;
        
    for(let k = 0; k < LIMIT; k++){    
        for(let l = 0; l < LIMIT; l++){
            const curX = k + i
            const curY = l + j
            const currentHorse = chessBoard[curX][curY]

            if(curX-1 >=i && chessBoard[curX-1][curY] === currentHorse){ 
                currentPaintCount++;
                chessBoard[curX-1][curY] = chessBoard[curX-1][curY] === 'W' ? 'B' : 'W'
            }

            if(curY-1 >= j && chessBoard[curX][curY-1] === currentHorse){ 
                currentPaintCount++;
                chessBoard[curX][curY-1] = chessBoard[curX][curY-1] === 'W' ? 'B' : 'W'
            }

            if(curX+1 < i + LIMIT && chessBoard[curX+1][curY] === currentHorse){ 
                currentPaintCount++;
                chessBoard[curX+1][curY] = chessBoard[curX+1][curY] === 'W' ? 'B' : 'W'
            }
                
            if(curY+1 < j + LIMIT && chessBoard[curX][curY+1] === currentHorse){ 
                currentPaintCount++;
                chessBoard[curX][curY+1] = chessBoard[curX][curY+1] === 'W' ? 'B' : 'W'
            }
        }
    }

    paintCounts.push(Math.min(currentPaintCount, 64 - currentPaintCount))
}