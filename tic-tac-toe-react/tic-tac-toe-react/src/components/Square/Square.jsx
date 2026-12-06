import './Square.css';

/**
 * Representa uma casa do tabuleiro.
 * Recebe por props o valor a exibir e a função de clique.
 */
function Square({ value, onSquareClick, isWinning = false, disabled = false, position }) {
  const classes = ['square'];
  if (value) classes.push(`square--${value.toLowerCase()}`);
  if (isWinning) classes.push('square--winning');

  return (
    <button
      type="button"
      className={classes.join(' ')}
      onClick={onSquareClick}
      disabled={disabled}
      aria-label={value ? `Casa ${position}: ${value}` : `Casa ${position}: vazia`}
    >
      {value}
    </button>
  );
}

export default Square;
