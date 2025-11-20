import chalk from 'chalk';  
import * as readlineSync from 'readline-sync';  
import { obterEntrada, exibirMensagem } from './utils/EntradaSaida';  
import { Produto } from './models/Produto';  
import { Carrinho } from './models/Carrinho';  
  
// Lista de produtos (simulação)  
const produtos: Produto[] = [  
    new Produto(1, 'Camiseta', 29.90, 'Camiseta de algodao', 50),  
    new Produto(2, 'Calca Jeans', 89.90, 'Calca jeans skinny', 30),  
    new Produto(3, 'Tenis', 129.90, 'Tenis de corrida', 20),  
];  
  
// Carrinho do cliente  
const carrinho = new Carrinho();  
  
/**  
 * Exibe o menu principal para o usuário.  
 */  
function exibirMenu(): void {  
    const menu = `  
  ${chalk.yellow.bold('=======================================')}  
  ${chalk.yellow.bold('|')}      ${chalk.white.bold('MENU PRINCIPAL')}                 ${chalk.yellow.bold('|')}  
  ${chalk.yellow.bold('=======================================')}  
  ${chalk.white('|')}   1. ${chalk.white('Listar produtos')}                ${chalk.white('|')}  
  ${chalk.white('|')}   2. ${chalk.white('Adicionar produto ao carrinho')}  ${chalk.white('|')}  
  ${chalk.white('|')}   3. ${chalk.white('Exibir carrinho')}                ${chalk.white('|')}  
  ${chalk.white('|')}   4. ${chalk.white('Finalizar compra')}               ${chalk.white('|')}  
  ${chalk.white('|')}            0. ${chalk.red.bold('Sair')}                  ${chalk.white('|')}  
  ${chalk.yellow.bold('=======================================')}  
  `;  
    console.log(menu);  
}  
  
/**  
 * Exibe uma mensagem para o usuário.  
 * @param mensagem A mensagem a ser exibida.  
 */  
function exibirMensagemCustomizada(mensagem: string): void {  
    console.log(chalk.red(mensagem)); // Vermelho para mensagens gerais  
}  
  
/**  
 * Lista os produtos disponíveis para compra.  
 */  
function listarProdutos(): void {  
    console.log(chalk.blue.bold('\n=== Lista de Produtos ===')); // Título da lista em azul e negrito  
    if (produtos.length === 0) {  
        exibirMensagemCustomizada('Nenhum produto cadastrado.');  
        return;  
    }  
    produtos.forEach(produto => {  
        produto.exibirDetalhes();  
        console.log(chalk.gray('---')); // Linha divisória em cinza  
    });  
}  
  
/**  
 * Adiciona um produto ao carrinho do cliente.  
 */  
function adicionarProdutoAoCarrinho(): void {  
    listarProdutos(); // Exibe a lista de produtos para o usuário escolher  
  
    const idProduto = parseInt(obterEntrada(chalk.blue('Digite o ID do produto que deseja adicionar ao carrinho: ')));  
    if (isNaN(idProduto) || !Number.isInteger(idProduto)) {  
        exibirMensagemCustomizada('ID do produto invalido.');  
        return;  
    }  
  
    const produto = produtos.find(produto => produto.id === idProduto);  
    if (!produto) {  
        exibirMensagemCustomizada('Produto nao encontrado.');  
        return;  
    }  
  
    const quantidade = parseInt(obterEntrada(chalk.blue('Digite a quantidade: ')));  
    if (isNaN(quantidade) || !Number.isInteger(quantidade) || quantidade <= 0) {  
        exibirMensagemCustomizada('Quantidade invalida.');  
        return;  
    }  
  
    carrinho.adicionarProduto(produto, quantidade);  
    exibirMensagemCustomizada(`${quantidade} unidades de ${produto.nome} adicionadas ao carrinho.`);  
}  
  
/**  
 * Exibe o carrinho de compras do cliente.  
 */  
function exibirCarrinho(): void {  
    carrinho.exibirCarrinho();  
}  
  
/**  
 * Finaliza a compra do cliente.  
 */  
function finalizarCompra(): void {  
    if (carrinho.itens.length === 0) {  
        exibirMensagemCustomizada('Carrinho vazio. Adicione produtos para finalizar a compra.');  
        return;  
    }  
  
    exibirCarrinho();  
    exibirMensagemCustomizada('Compra finalizada com sucesso!');  
    // Aqui você pode adicionar a lógica para processar o pagamento e gerar o pedido  
}  
  
/**  
 * Executa a opção selecionada pelo usuário.  
 * @param opcao A opção selecionada pelo usuário.  
 */  
function executarOpcao(opcao: string): void {  
    switch (opcao) {  
        case '1':  
            listarProdutos();  
            break;  
        case '2':  
            adicionarProdutoAoCarrinho();  
            break;  
        case '3':  
            exibirCarrinho();  
            break;  
        case '4':  
            finalizarCompra();  
            break;  
        case '0':  
            exibirMensagemCustomizada('Saindo...');  
            break;  
        default:  
            exibirMensagemCustomizada('Opcao invalida.');  
    }  
}  
  
/**  
 * Função principal da aplicação.  
 */  
function main(): void {  
    let opcao: string;  
    do {  
        exibirMenu();  
        opcao = obterEntrada(chalk.blue('Escolha uma opcao: '));  
        executarOpcao(opcao);  
    } while (opcao !== '0');  
}  
  
main();  