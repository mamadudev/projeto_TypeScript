export class Cliente {  
    id: number;  
    nome: string;  
    email: string;  
  
    constructor(id: number, nome: string, email: string) {  
        this.id = id;  
        this.nome = nome;  
        this.email = email;  
    }  
  
    exibirDetalhes(): void {  
        console.log(`ID: ${this.id}`);  
        console.log(`Nome: ${this.nome}`);  
        console.log(`Email: ${this.email}`);  
    }  
}  