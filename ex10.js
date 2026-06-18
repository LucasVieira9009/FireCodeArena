// Crie um array com 8 notas.
// Crie dois vetores:
// aprovados
// reprovados
// Utilize um for.
// Se a nota for maior ou igual a 7:
// Adicione em aprovados
// Caso contrário:
// Adicione em reprovados
// Mostre os dois vetores.

const nota = [4, 6, 2, 5, 7, 10, 9, 8]

const aprovado = []
const reprovado = []

for (let i = 0; i < nota.length; i++){
    if(nota[i] >= 7){
        aprovado.push(nota[i])
    } else {
        reprovado.push(nota[i])
    }
}
console.log(`Aprovadas: ${aprovado}`)
console.log(`Reprovadas: ${reprovado}`)