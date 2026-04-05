
//  @param {number} n
//  @return {Function} counter


let createCounter = function(n) {

    return function() {
        return n++
    };
};

const counter = createCounter(10)
console.log(counter()) // 10
console.log(counter()) // 11
console.log(counter()) // 12


const counter2 = createCounter(5)
console.log(counter2())
console.log(counter2())
console.log(counter2())



