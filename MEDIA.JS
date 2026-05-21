let alunos = ["joão", "juliana", "ana", "caio"];
let media = [10, 8, 7.5, 9];

function procurarAluno(nome) {
  let index = alunos.indexOf(nome.toLowerCase());

  if (index !== -1) {
    return `Média de ${alunos[index]}: ${media[index]}`;
  } else {
    return "Aluno não encontrado.";
  }
}

console.log(procurarAluno("ana"));
console.log(procurarAluno("caio"));
console.log(procurarAluno("marcos"));