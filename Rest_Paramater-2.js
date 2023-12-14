function filterOutOdds(...evens){
    let myArr = []
   myArr.push(evens.filter(number => number%2 === 0))
   return myArr
}

let result = filterOutOdds(1,2,3,4,5,6,7,8,9,11,13,14,16,17)
console.log(result)
