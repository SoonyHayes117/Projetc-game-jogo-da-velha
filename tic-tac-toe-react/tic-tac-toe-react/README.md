# Jogo da Velha (Tic-Tac-Toe) — React

Aplicação React do jogo da velha para dois jogadores, desenvolvida para a disciplina **Frontend Frameworks** (Lista de Exercícios 1).

O componente `Board` controla o tabuleiro e as regras da partida; o componente `Square` representa uma casa e recebe por props o valor a exibir e a função de clique.

## Funcionalidades

- Tabuleiro 3×3 com nove casas, todas vazias no início.
- `X` começa; os jogadores alternam após cada jogada válida.
- Indicação do próximo jogador durante a partida.
- Casas ocupadas não podem ser sobrescritas; jogadas inválidas não alteram o tabuleiro nem o jogador da vez.
- Identificação das oito combinações de vitória (3 linhas, 3 colunas, 2 diagonais), com a mensagem `Vencedor: X` ou `Vencedor: O`.
- Identificação de `Empate` quando as nove casas são preenchidas sem vencedor.
- Bloqueio de novas jogadas depois do fim da partida.
- Botão **Novo Jogo**: limpa o tabuleiro, reinicia com `X` e remove a mensagem anterior.

### Extras

- Destaque visual da linha vencedora.
- Placar de vitórias de X, de O e de empates, com o botão **Zerar placar**.
- Layout responsivo, tema claro e escuro automático e foco visível para navegação por teclado.

## Tecnologias

- React 19
- JavaScript (ES2022+) e JSX
- CSS
- Vite

## Pré-requisitos

- [Node.js](https://nodejs.org/) 20.19 ou superior (inclui o npm)

## Como executar

```bash
# instalar as dependências
npm install

# iniciar o servidor de desenvolvimento
npm run dev
```

Abra no navegador o endereço exibido no terminal (por padrão, `http://localhost:5173`).

Outros comandos:

```bash
npm run build    # gera a versão de produção em dist/
npm run preview  # serve a versão de produção localmente
npm run lint     # verifica o código com o oxlint
```

## Estrutura

```
src/
├── components/
│   ├── Board/
│   │   ├── Board.jsx      # estado da partida e regras
│   │   └── Board.css
│   └── Square/
│       ├── Square.jsx     # uma casa do tabuleiro (props: value, onSquareClick)
│       └── Square.css
├── utils/
│   └── gameLogic.js       # combinações vencedoras, calculateWinner e isBoardFull
├── App.jsx
├── App.css
└── main.jsx
```

## Decisões de implementação

- **Imutabilidade:** cada jogada cria uma cópia do tabuleiro com `squares.slice()` antes de alterar a casa; o array guardado no estado nunca é modificado diretamente.
- **Estado derivado:** vencedor, empate e fim de partida são calculados a partir das casas a cada renderização, sem estados duplicados que possam ficar inconsistentes.
- **Lógica isolada:** as regras de vitória ficam em `utils/gameLogic.js`, separadas da interface.

## Estudante

**Nome completo:** _Davi Henrique - 24009979_
