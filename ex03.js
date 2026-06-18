// Crie um array com 5 idades.
// Utilize um for para percorrer o vetor.
// Utilize um if para verificar quais idades são maiores ou iguais a 18.
// Mostre:
// Quantas pessoas são maiores de idade
// Quantas são menores de idade

const r = require("readline-sync")
const idade = [1, 14, 18, 20, 66]
let qtdMaior = 0
let qtdMenor = 0
for(let i = 0; i < 5; i++){


    if(idade[i] < 18){
        qtdMenor++
        console.log(`Menor de idade ${idade[i]}`)
        console.log('')
    } else {
        qtdMaior++
        console.log(`Maior de idade ${idade[i]}`)
        console.log('')
    } 
}


console.log("@@@@@ @@@@ @@@@@")
console.log(`Quantas pessoas são menores de idade: ${+ qtdMenor}`)
console.log('')
console.log("@@@@@ @@@@ @@@@@")
console.log('')
console.log(`Quantas pessoas são maiores de idade: ${+ qtdMaior}`)

console.log("@@@@@ @@@@ @@@@@")