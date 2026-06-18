// Crie um array com 5 nomes.
// Peça um nome ao usuário.
// Utilize um for para verificar se o nome existe no vetor.
// Caso encontre:
// Nome encontrado!
// Caso contrário:
// Nome não encontrado!

const r = require("readline-sync")

const nomes = ["Lucas", "Felipe", "Matheus", "Miguel", "Alexandre"]

let umNome = r.question("Escolha um nome: ")

let encontrado = false

for(let i = 0; i < nomes.length; i++){
    console.log(nomes[i])
        if (umNome === nomes[i]){
    encontrado = true
        break
}
}

if(encontrado){
    console.log(`O seu nome ${umNome} foi encontrado na lista`)
} else {
    console.log("O seu nome não foi encontrado na lista")
}