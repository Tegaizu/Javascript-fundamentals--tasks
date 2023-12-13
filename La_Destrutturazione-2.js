const student = {
    info: { name: "Bob", age: 25 },
    grades: { math: 95, science: 89 }
  };

  const {name : nome, age: età} = student.info
  const {math : score1, science : score2} = student.grades

  console.log(nome)
  console.log(età)
  console.log(score1)
  console.log(score2)
