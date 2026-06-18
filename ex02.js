// Peça ao usuário quantos números deseja cadastrar.
// Crie dois arrays:
// positivos
// negativos
// Utilize um for para solicitar os valores.
// Armazene cada número no vetor correspondente.
// Ao final, mostre os dois vetores.

const r = require("readline-sync")
let n = r.questionInt("Números cadastrados: ")
let positivos = []
let negativos = []

for(let i = 1; i <= n; i++){
    let pn = r.questionInt(`${i}° números positivos ou negativos: `)

    if(pn > 0){
        positivos.push(pn)    
    }else if(pn < 0){
        negativos.push(pn)    
    }else{
        console.log("Erro")
    }

}
console.log("~~~~~~ ~~~~ ~~~~~~")
console.log('')
console.log(`Números positivos: ${positivos}`)
console.log('')
console.log("<<<<<< ++++ >>>>>>")
console.log('')
console.log(`Números negativos: ${negativos}`)
console.log('')
console.log("~~~~~~ ~~~~ ~~~~~~")
