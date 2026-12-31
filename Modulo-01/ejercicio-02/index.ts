import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";


async function main() : Promise<void>{
  const rl = readline.createInterface({ input, output })
  const notasCantidad: string = await rl.question("Ingrese la cantidad de notas: ")
  let n: number = 0;
  const notasTrans : number = parseInt(notasCantidad)
  for (let c: number = 1; c <= notasTrans; c++){
    const nota: string = await rl.question("Ingrese la nota: ")
    const not: number = parseInt(nota)
    n += not
  }
  const notaFinal: number = n / notasTrans;
  console.log(notaFinal)
  if (notaFinal >= 75) {
    console.log("Aprobado")
  } else {
    console.log("Reprobado")
  }
  rl.close()
}

main()
