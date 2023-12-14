function sum(...digits){
    console.log(digits)
   return sum  = digits.reduce((a, num)=> a + num, 0);
}

console.log(sum(1,2,3,10))
