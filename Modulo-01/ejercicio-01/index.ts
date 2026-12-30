import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

async function main(): Promise<void>{
  const rl = readline.createInterface({input, output})
  const nota1: string = await rl.question("Escriba la nota 1: ")
  const nota2: string = await rl.question("Escriba la nota 2: ")
  const nota3: string = await rl.question("Escriba la nota 3: ")
  const nota4: string = await rl.question("Escriba la nota 4: ")
  const nota5: string = await rl.question("Escriba la nota 5: ")

  const notaFinal:number = (parseInt(nota1) + parseInt(nota2) + parseInt(nota3)+ parseInt(nota4) + parseInt(nota5)) / 5
  console.log(notaFinal)
  if (notaFinal >= 75) {
    console.log("Aprobado")
  } else {
    console.log("Reprobado")
  }
  rl.close()
}

main()
