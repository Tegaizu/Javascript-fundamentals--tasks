let tempoRimanente = 10;

function contoAllaRovescia() {
  console.log(`Tempo rimanente: ${tempoRimanente}`)
  tempoRimanente--
}

console.log("Conto alla rovescia in corso...")

const id = setInterval(contoAllaRovescia, 1000);

setTimeout(()=>{ console.log("Conto alla rovescia terminata!");
  clearInterval(id)}, 12000)
