export class Produto {  
    id: number;  
    nome: string;  
    preco: number;  
    descricao: string;  
    estoque: number;  
  
    constructor(id: number, nome: string, preco: number, descricao: string, estoque: number) {  
        this.id = id;  
        this.nome = nome;  
        this.preco = preco;  
        this.descricao = descricao;  
        this.estoque = estoque;  
    }  
  
    exibirDetalhes(): void {  
        console.log(`ID: ${this.id}`);  
        console.log(`Nome: ${this.nome}`);  
        console.log(`Preço: R$ ${this.preco.toFixed(2)}`);  
        console.log(`Descrição: ${this.descricao}`);  
        console.log(`Estoque: ${this.estoque}`);  
    }  
}  