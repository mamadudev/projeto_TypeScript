import { Produto } from "./Produto";  
  
export class Carrinho {  
    itens: { produto: Produto; quantidade: number }[] = [];  
  
    adicionarProduto(produto: Produto, quantidade: number): void {  
        const itemExistente = this.itens.find(item => item.produto.id === produto.id);  
  
        if (itemExistente) {  
            itemExistente.quantidade += quantidade;  
        } else {  
            this.itens.push({ produto, quantidade });  
        }  
    }  
  
    removerProduto(produto: Produto): void {  
        this.itens = this.itens.filter(item => item.produto.id !== produto.id);  
    }  
  
    calcularTotal(): number {  
        return this.itens.reduce((total, item) => total + item.produto.preco * item.quantidade, 0);  
    }  
  
    exibirCarrinho(): void {  
        if (this.itens.length === 0) {  
            console.log("Carrinho vazio.");  
            return;  
        }  
  
        console.log("=== Carrinho de Compras ===");  
        this.itens.forEach(item => {  
            console.log(`${item.produto.nome} - Quantidade: ${item.quantidade} - Preço Unitário: R$ ${item.produto.preco.toFixed(2)}`);  
        });  
        console.log(`Total: R$ ${this.calcularTotal().toFixed(2)}`);  
    }  
}  