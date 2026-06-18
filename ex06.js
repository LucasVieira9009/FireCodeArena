// Crie um array com 4 notas.
// Utilize um for para somar todas as notas.
// Calcule a média.
// Se a média for:
// Maior ou igual a 7 → Aprovado
// Menor que 7 → Reprovado
// Mostre a média e a situação.

const nota = [5, 7, 3, 10]

let v = 0

for (let i = 0; i < 4; i++){
    v = nota[i] + v
}
v = v / 4

    if(v >= 7){
        console.log("Aprovado")
    } else{
        console.log("Reprovado")
    }


console.log(v)