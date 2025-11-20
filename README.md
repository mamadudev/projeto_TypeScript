# Projeto E-commerce TypeScript  
  
## Descrição  
  
Este é um projeto de e-commerce desenvolvido em TypeScript, com o objetivo de demonstrar os conhecimentos adquiridos em programação, incluindo:  
  
*   Entrada e saída de dados  
*   Laços condicionais e de repetição  
*   Métodos e modificadores de acesso  
*   Classes, atributos e objetos  
*   Polimorfismo, herança e sobrecarga  
*   Classes abstratas e interfaces  
*   Collections  
*   Exceptions  
  
## Funcionalidades  
  
*   Listagem de produtos (com cores!)  
*   Adição de produtos ao carrinho  
*   Exibição do carrinho  
*   Finalização da compra (simulada)  
*   Interface de menu colorida no terminal  
  
## Tecnologias Utilizadas  
  
*   TypeScript  
*   Node.js  
*   readline-sync  
*   chalk  
  
## Pré-requisitos  
  
*   Node.js instalado (versão 16 ou superior)  
*   NPM (gerenciador de pacotes do Node.js)  
*   ts-node-dev (opcional, para desenvolvimento)  
  
## Como Executar  
  
1.  Clone o repositório:  
  
    ```bash  
    git clone <URL do seu repositório>  
    ```  
  
2.  Instale as dependências:  
  
    ```bash  
    npm install  
    ```  
  
3.  Execute a aplicação em modo de desenvolvimento:  
  
    ```bash  
    npm run dev  
    ```  
  
    Isso irá compilar o código TypeScript e executar a aplicação, reiniciando automaticamente quando você fizer alterações nos arquivos.  
  
    **Observação:** Para utilizar o comando `npm run dev`, é recomendado ter o `ts-node-dev` instalado globalmente:  
  
    ```bash  
    npm install -g ts-node-dev  
    ```  
  
    Caso não queira instalar globalmente, pode utilizar:  
  
     ```bash  
    npx ts-node-dev src/index.ts  
    ```  
  
## Estrutura do Projeto  
 
  projeto_TypeScript/  
├── src/  
│   ├── models/  
│   │   ├── Carrinho.ts  
│   │   ├── Cliente.ts  
│   │   └── Produto.ts  
│   ├── services/  
│   ├── utils/  
│   │   └── EntradaSaida.ts  
│   └── index.ts  
├── .gitignore  
├── package-lock.json  
├── package.json  
├── README.md  
└── tsconfig.json  