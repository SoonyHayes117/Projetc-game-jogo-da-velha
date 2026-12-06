import Board from './components/Board/Board';
import './App.css';

function App() {
  return (
    <main className="app">
      <header className="app__header">
        <h1>Jogo da Velha</h1>
        <p className="app__subtitle">Dois jogadores, um tabuleiro. X começa.</p>
      </header>
      <Board />
    </main>
  );
}

export default App;
