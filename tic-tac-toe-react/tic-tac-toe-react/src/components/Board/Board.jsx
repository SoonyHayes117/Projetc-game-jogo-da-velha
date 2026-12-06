import { useState } from 'react';
import Square from '../Square/Square';
import { calculateWinner, isBoardFull } from '../../utils/gameLogic';
import './Board.css';

const EMPTY_BOARD = Array(9).fill(null);
const INITIAL_SCORE = { X: 0, O: 0, draws: 0 };

/**
 * Controla o tabuleiro e as regras da partida.
 * Mantém o estado compartilhado: casas, jogador da vez e placar.
 */
function Board() {
  const [squares, setSquares] = useState(EMPTY_BOARD);
  const [xIsNext, setXIsNext] = useState(true);
  const [score, setScore] = useState(INITIAL_SCORE);

  // Valores derivados do estado (não precisam de useState próprio).
  const winner = calculateWinner(squares);
  const isDraw = !winner && isBoardFull(squares);
  const isGameOver = Boolean(winner) || isDraw;
  const currentPlayer = xIsNext ? 'X' : 'O';

  function handleSquareClick(index) {
    // Jogada inválida: casa ocupada ou partida encerrada.
    // Nada é alterado — nem o tabuleiro, nem o jogador da vez.
    if (squares[index] || isGameOver) return;

    // Imutabilidade: cria uma cópia do array em vez de modificar o original.
    const nextSquares = squares.slice();
    nextSquares[index] = currentPlayer;

    setSquares(nextSquares);
    setXIsNext(!xIsNext);

    // Atualiza o placar quando a jogada encerra a partida.
    const nextWinner = calculateWinner(nextSquares);
    if (nextWinner) {
      setScore((prev) => ({ ...prev, [nextWinner.player]: prev[nextWinner.player] + 1 }));
    } else if (isBoardFull(nextSquares)) {
      setScore((prev) => ({ ...prev, draws: prev.draws + 1 }));
    }
  }

  function handleNewGame() {
    setSquares(EMPTY_BOARD);
    setXIsNext(true);
  }

  function handleResetScore() {
    handleNewGame();
    setScore(INITIAL_SCORE);
  }

  let status;
  let statusClass = 'status';
  if (winner) {
    status = `Vencedor: ${winner.player}`;
    statusClass += ' status--winner';
  } else if (isDraw) {
    status = 'Empate';
    statusClass += ' status--draw';
  } else {
    status = `Próximo jogador: ${currentPlayer}`;
  }

  return (
    <section className="board-container">
      <p className={statusClass} role="status" aria-live="polite">
        {status}
      </p>

      <div className="board" role="group" aria-label="Tabuleiro do jogo da velha">
        {squares.map((value, index) => (
          <Square
            key={index}
            position={index + 1}
            value={value}
            onSquareClick={() => handleSquareClick(index)}
            isWinning={winner?.line.includes(index) ?? false}
            disabled={isGameOver && !value}
          />
        ))}
      </div>

      <div className="actions">
        <button type="button" className="btn btn--primary" onClick={handleNewGame}>
          Novo Jogo
        </button>
        <button type="button" className="btn btn--ghost" onClick={handleResetScore}>
          Zerar placar
        </button>
      </div>

      <dl className="scoreboard" aria-label="Placar">
        <div className="scoreboard__item scoreboard__item--x">
          <dt>X</dt>
          <dd>{score.X}</dd>
        </div>
        <div className="scoreboard__item">
          <dt>Empates</dt>
          <dd>{score.draws}</dd>
        </div>
        <div className="scoreboard__item scoreboard__item--o">
          <dt>O</dt>
          <dd>{score.O}</dd>
        </div>
      </dl>
    </section>
  );
}

export default Board;
