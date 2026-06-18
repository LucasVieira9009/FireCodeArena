const r = require('readline-sync')

let cdn = r.questionInt("Quantos números você quer cadastrar: ")

let multiplosDe3 = [];
let outrosNumeros = [];

for(let i = 0; i < cdn; i++ ){
    let numero = r.questionInt("Digite um número: ")

    if (numero % 3 === 0){
        multiplosDe3.push(numero)
    }else{
        outrosNumeros.push(numero)
    }
}

console.log(`Multiplos de 3: ${multiplosDe3}`)
console.log(`Outros números: ${outrosNumeros}`)