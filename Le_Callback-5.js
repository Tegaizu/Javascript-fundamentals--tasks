function performOperation(a, b, callback) {
 let result =  (2*a) - (2*b);
 callback(result)
}

function displayResult(result) {
  console.log(`The answer is  ${result}`)
}
performOperation(5, 3, displayResult);
