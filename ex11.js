// Crie um array com 5 números.
// Crie um segundo array vazio chamado dobro.
// Utilize um for.
// Armazene no segundo vetor o dobro de cada valor do primeiro.
// Mostre os dois vetores.

const numero = [5, 2, 6, 8, 20]

const dobro = []

for(let i = 0; i < numero.length; i++){
    dobro.push(numero[i] * 2)
}

console.log(dobro)