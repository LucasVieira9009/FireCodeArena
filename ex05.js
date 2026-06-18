// Atividade 05 - Encontrando o menor número
// Crie um array com 5 números.
// Utilize um for para percorrer o vetor.
// Descubra qual é o menor valor armazenado.
// Mostre o resultado no console.

const n5 = [1, 5, 80, 20, 45]

let v = 0

for (let i = 0; i < 5; i++){
    v = n5.sort((a, b) => b - a)[i]
    
}

console.log(`O menor número é: ${v}`)