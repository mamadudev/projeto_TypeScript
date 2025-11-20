import * as readlineSync from 'readline-sync';  
  
export function obterEntrada(mensagem: string): string {  
  return readlineSync.question(mensagem);  
}  
  
export function exibirMensagem(mensagem: string): void {  
  console.log(mensagem);  
}  