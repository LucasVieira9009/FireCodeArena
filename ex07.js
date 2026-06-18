// Crie um array com 10 números.
// Utilize um for.
// Conte quantos números pares existem no vetor.
// Mostre o total encontrado.

const n10 = [1, 45, 78, 64, 39, 87, 10, 23, 29, 9]
let p = 0

for (let i = 0; i < n10.length; i++){
    if(n10[i] % 2 == 0){
        p++
    }
}
console.log(`Tem ${p} números pares / ${n10}`)