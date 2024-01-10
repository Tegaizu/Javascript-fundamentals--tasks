function caricaModulo(modulo) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Il modulo ${modulo} è stato caricato.`);
    }, 2000);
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
}
}

lanciaVeicoloSpaziale()
