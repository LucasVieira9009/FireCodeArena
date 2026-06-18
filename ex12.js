// Crie um array com 5 números.
// Calcule a média dos valores.
// Depois percorra novamente o vetor.
// Mostre apenas os números que estão acima da média.

let numero = [5, 7, 20, 30, 2]

let t = 0

for(let i = 0; i < numero.length; i++){
    t += numero[i]
}
let m = t / numero.length
let a = []

for (let i = 0; i < numero.length; i++){
    if(numero[i] > m){
        a.push(numero[i])
    }
}
console.log(`Media dos numeros: ${m}`)
console.log(`Numero acima da media: ${a}`)