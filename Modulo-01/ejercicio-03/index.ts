import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

function sumar(a: number, b: number): number {
  return a + b;
}
function restar(a: number, b: number): number {
  return a - b;
}
function multiplicar(a: number, b: number): number {
  return a * b;
}
function dividir(a: number, b: number): number {
  return a / b;
}

async function main():Promise<void> {
  const rl = readline.createInterface({ input, output });
  const val1: string = await rl.question("Ingrese el primer valor: ")
  const val2: string = await rl.question("Ingrese el segundo valor: ")
  const a: number = parseInt(val1);
  const b: number = parseInt(val2);


  const resultadoSum:number = sumar(a, b);
  const resultadoRes: number = restar(a, b);
  const resultadoMult: number = multiplicar(a, b);

  if (b === 0) {
    console.log("No se puede dividir entre cero")
  } else {
    const resultadoDiv: number = dividir(a, b)
    console.log(`${a} / ${b} es ${resultadoDiv}`)
  }
  console.log(`
  ${a} + ${b} = ${resultadoSum}
  ${a} - ${b} = ${resultadoRes}
  ${a} * ${b} = ${resultadoMult}`)

  rl.close()
}

main()
