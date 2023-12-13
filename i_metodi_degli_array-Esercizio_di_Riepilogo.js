const studenti = [
    { nome: "Alice", voto: 95 },
    { nome: "Bob", voto: 88 },
    { nome: "Carol", voto: 76 },
    { nome: "David", voto: 92 },
    { nome: "Eve", voto: 84 },
  ];

  studenti.forEach(nom => console.log(nom.nome))
  console.log(studenti.find(pupil => pupil.voto > 90))
  console.log("average voto: " + studenti.reduce((a , sum)=>a + sum.voto, 0)/(studenti.length))
  console.log(studenti.map(name => name.nome.toUpperCase()))
  console.log(studenti.filter(scores => scores.voto > 85))
