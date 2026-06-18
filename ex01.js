// Peça ao usuário quantos números ele deseja cadastrar.
// Crie dois arrays:
// Pares
// Impares
// Solicite os números ao usuário.
// Utilize um if/else para verificar cada número e armazená-lo no vetor correto.
// Ao final, exiba:
// Lista de números pares
// Lista de números ímpares

const r = require("readline-sync")
let n = r.questionInt("Números cadastrados: ")
let pares = []
let impares = []

console.log("###### #### ######")
for(let i = 1; i <= n; i++){
    let s = r.questionInt(`${i}° digite um número: `)
  
if(s % 2 === 0){
    pares.push(s)
}else{
    impares.push(s)
}

}
console.log("###### #### ######")
console.log('')
console.log(`Números pares: ${pares}`)
console.log("¨¨¨¨¨¨ ¨¨¨¨ ¨¨¨¨¨¨")
console.log('')
console.log(`Números impares: ${impares}`)




