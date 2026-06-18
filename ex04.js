// Crie um array com 5 números.
// Utilize um for para percorrê-lo.
// Descubra qual é o maior valor armazenado.
// Mostre o resultado no console.

const numero = [1, 4, 50, 25, 37]
let v = 0

for (let i = 0; i < numero.length; i++){
    v = numero.sort((a, b) => a - b)[i]
  

}
console.log("----- ---- -----")
console.log(`O maior valor é: ${v}`)
console.log("_____ ____ _____")
