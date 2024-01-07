data = { name: "John", age: 30 }
function fetchDataFromAPI() {
    let success = Math.random() * 0.5
    return  new Promise((resolve, reject) => {
      setTimeout(() => { 
        if(success < 0.5){
            resolve("Data retrieved successfully")
        } else{
            reject('Error: Failed to fetch data')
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
