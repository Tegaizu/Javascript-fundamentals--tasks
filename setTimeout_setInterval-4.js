function lanciaDadi(){

let dado1 = Math.floor(Math.random() * (7 - 1) + 1);
let dado2 = Math.floor(Math.random() * (7 - 1) + 1);

  console.log(` 
  Dado 1: ${dado1}
  Dado 2: ${dado2}`)

}

console.log("lancio dei dadi in corso...");

 setTimeout(lanciaDadi, 2000)
