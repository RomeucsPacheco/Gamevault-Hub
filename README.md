# GameVault Hub 🎮

**Trabalho Final: Projeto de Frontend em React**

Este projeto foi desenvolvido como requisito final para a disciplina, com o objetivo de desafiar e demonstrar na prática os conhecimentos adquiridos sobre desenvolvimento Frontend utilizando **React e JavaScript**. O projeto foca em criar uma aplicação prática, funcional e esteticamente agradável (com um tema "gamer" premium).

## 📌 Sobre o Projeto

O **GameVault Hub** é uma aplicação web interativa para entusiastas de videogames. Ele permite que os usuários:
- Explorem uma vasta biblioteca de jogos consumindo a **RAWG Video Games Database API**.
- Façam buscas por títulos específicos e apliquem filtros por gêneros.
- Visualizem detalhes aprofundados dos jogos em um modal customizado, contando com um sistema de **tradução automática assíncrona** da sinopse para o português.
- Gerenciem e mantenham localmente uma lista de **Favoritos** e uma **Wishlist**, utilizando a memória do próprio navegador (Local Storage) sem necessidade de backend.

## 🚀 Competências Técnicas Demonstradas

Este projeto foi cuidadosamente estruturado para demonstrar o uso eficaz de múltiplos conceitos essenciais do ecosistema React:

- **Componentização Limpa**: A interface foi dividida em componentes pequenos, modulares e reutilizáveis (como `Navbar`, `SearchBar`, `FilterGroup`, `GameCard`, `GameGrid` e `GameModal`).
- **Gerenciamento de Estado (`useState`)**: Utilizado de forma abundante para o controle de inputs da barra de busca, abas ativas na navegação, e gerenciamento das listas de favoritos/desejos (Lifting State Up no `App.jsx`).
- **Ciclo de Vida e Efeitos (`useEffect`)**: Aplicado em cenários reais cruciais:
  1. No hook customizado `useFetchGames` para buscar os dados da API apenas quando os filtros mudam.
  2. No `useLocalStorage` para salvar/sincronizar os dados automaticamente na memória do navegador a cada alteração.
  3. No `GameModal` para realizar requisições secundárias da sinopse do jogo assim que ele é renderizado na tela e manipular o *scroll* do `<body>`.
- **Custom Hooks**: Separação de lógicas complexas de UI (ex: `useFetchGames.js` e `useLocalStorage.js`), tornando os componentes da interface muito mais limpos e legíveis.
- **Integração com APIs e Assincronicidade**: Consumo de APIs externas utilizando `fetch` com suporte a `async/await`, lidando com estados de "Carregando" (Loading) e tratamento de erros.

## 🛠️ Tecnologias Utilizadas

- **React (Vite)**: Framework principal para a construção da interface.
- **JavaScript (ES6+)**: Lógica de programação.
- **Tailwind CSS v4**: Estilização moderna e utilitária.
- **Lucide React**: Biblioteca de ícones SVG.
- **RAWG API**: Fonte de dados dos jogos.

## 💻 Como rodar o projeto localmente

Siga os passos abaixo para testar a aplicação na sua máquina:

1. Certifique-se de ter o [Node.js](https://nodejs.org/) instalado.
2. Clone o repositório ou baixe a pasta do projeto.
3. Abra o terminal na pasta raiz do projeto (`gamevault-hub`) e instale as dependências:
   ```bash
   npm install
   ```
4. Crie um arquivo `.env` na raiz do projeto contendo a sua chave da API da RAWG:
   ```env
   VITE_RAWG_API_KEY=sua_chave_aqui
   ```
5. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
6. Acesse `http://localhost:5173` no seu navegador.
