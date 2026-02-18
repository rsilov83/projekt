"use strict";
 

function getMathResult(base, countBase) {
    let result = "";
    let symbol = " bocik и курдюк ";
    let symbBase = base;
    if (typeof countBase === "number" && countBase > 0) {
       for (let i = 1; i <= countBase; i++) {
        if (i === countBase) {
            symbol = "";
        }
        result +=symbBase + symbol;
        symbBase += base;
       }
    return result; 
    }else return base;
}

console.log(getMathResult(1, 40));

function returnNeighboringNumbers(num) {
    return [num - 1, num, num + 1];
}

console.log(returnNeighboringNumbers(9));

