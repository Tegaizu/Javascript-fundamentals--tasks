let arr = [6, 2, 1]

function divide(arr){
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        let division = arr.reduce((acc, num) => acc/num)
        resolve(division)}, 2000)
    })

}

 divide(arr)
.then(ans => {
    console.log('the division gives: ', ans)
 })
.catch(error => {
    console.log(error)
})
