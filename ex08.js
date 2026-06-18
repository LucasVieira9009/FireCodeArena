// Crie um array com 10 números.
// Utilize um for.
// Conte quantos números são positivos.
// Mostre o resultado final.

const n = [-8, 9, -70, 29, 59, -10, 6, 98, -15, 56]
let p = 0


for (let i = 0; i < n.length; i++){
    if(n[i] > 0){
        p++
    }
}
console.log(`Tem ${p} números positivos`)