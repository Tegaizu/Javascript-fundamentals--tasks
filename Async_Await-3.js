
function caricaModulo(modulo) {
  return new Promise((resolve, reject) => {
    const tempoCaricamento = Math.random() * 3000; // Simula il caricamento con un ritardo casuale fino a 3 secondi.
    setTimeout(() => {
      if (tempoCaricamento < 1500) {
        resolve(`Il modulo ${modulo} è stato caricato.`);
      } else {
        reject(`Errore durante il caricamento del modulo ${modulo}.`);
      }
    }, tempoCaricamento);
  });
}

async function lanciaVeicoloSpaziale(){
  try{
    let data1 = await caricaModulo("A")
    console.log(data1)
   let data2 = await caricaModulo("B")
   console.log(data2)
    let data3 = await caricaModulo("C")
    console.log(data3)
  
    console.log("Veicolo spaziale pronto per il lancio")
  } catch(error){
    console.log(error)
    console.log('Impossibile lanciare il veicolo spaziale a causa di errori nei moduli')
  }
  }
  
  lanciaVeicoloSpaziale()
