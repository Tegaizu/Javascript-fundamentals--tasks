data = { name: "John", age: 30 }
function fetchDataFromAPI() {
    
    return  new Promise((resolve, reject) => {
      setTimeout(() => { 
        if(true === true){
            resolve(data)
        } else{
            reject('unable to fetch data')
        }
    }, 2000)
    })
  }

let check = fetchDataFromAPI().then((message) => {
    console.log(message)
}).catch((error) => {
    console.log(error)
})
console.log("Caricamento dati incorso...")
console.log(check)
