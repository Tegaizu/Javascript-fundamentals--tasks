const originalArray = [1, 2, 3, 4, 5];

const cloneArray = [...originalArray]

originalArray.push(6,7) //per evidenziare la differenza

console.log(cloneArray)
console.log(originalArray)
