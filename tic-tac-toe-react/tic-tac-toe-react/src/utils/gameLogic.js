// As oito combinações vencedoras: 3 linhas, 3 colunas e 2 diagonais.
export const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

/**
 * Verifica se há um vencedor no tabuleiro.
 * @param {Array<'X' | 'O' | null>} squares
 * @returns {{ player: 'X' | 'O', line: number[] } | null}
 */
export function calculateWinner(squares) {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { player: squares[a], line };
    }
  }
  return null;
}

/** Retorna true quando todas as casas estão preenchidas. */
export function isBoardFull(squares) {
  return squares.every((square) => square !== null);
}
