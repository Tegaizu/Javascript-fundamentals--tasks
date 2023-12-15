function fetchDataFromAPI(callback) {
 
  return  setTimeout(callback, 1500)
}

function handleData(data) {
 data = { name: "John", age: 30 }
  console.log(`name: ${data.name}; age: ${data.age}`)
}

console.log(`caricamento dati in corso...`)
fetchDataFromAPI(handleData);
